import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";
import { generateToken, intervalToMonths, addMonths } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { brand_id, product_id, rows } = body;

    if (!brand_id || !rows || !Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json(
        { error: "brand_id and a non-empty rows array are required." },
        { status: 400 }
      );
    }

    const supabase = createServiceClient();

    // Fetch brand intervals
    const { data: brand } = await supabase
      .from("brands")
      .select("intervals")
      .eq("id", brand_id)
      .single();

    const intervals: string[] = brand?.intervals || ["3mo", "6mo"];

    // If product_id not provided, we may need to look up or create products
    // based on the product name in each row
    const productCache: Record<string, string> = {};

    if (product_id) {
      // All rows use the same product
      productCache["__default__"] = product_id;
    }

    const customerRecords = [];
    const errors: string[] = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const { name, email, phone, product, purchase_date } = row;

      if (!name || !email || !purchase_date) {
        errors.push(`Row ${i + 1}: name, email, and purchase_date are required.`);
        continue;
      }

      // Resolve product_id
      let resolvedProductId = product_id;

      if (!resolvedProductId && product) {
        if (productCache[product]) {
          resolvedProductId = productCache[product];
        } else {
          // Look up existing product by name
          const { data: existingProduct } = await supabase
            .from("products")
            .select("id")
            .eq("brand_id", brand_id)
            .eq("name", product)
            .single();

          if (existingProduct) {
            resolvedProductId = existingProduct.id;
          } else {
            // Create the product
            const { data: newProduct } = await supabase
              .from("products")
              .insert({ brand_id, name: product })
              .select("id")
              .single();

            if (newProduct) {
              resolvedProductId = newProduct.id;
            }
          }

          if (resolvedProductId) {
            productCache[product] = resolvedProductId;
          }
        }
      }

      if (!resolvedProductId) {
        errors.push(`Row ${i + 1}: could not resolve product.`);
        continue;
      }

      customerRecords.push({
        brand_id,
        product_id: resolvedProductId,
        name,
        email,
        phone: phone || null,
        purchase_date,
        status: "active",
      });
    }

    if (customerRecords.length === 0) {
      return NextResponse.json(
        { error: "No valid customer records to import.", details: errors },
        { status: 400 }
      );
    }

    // Batch insert customers
    const { data: customers, error: insertError } = await supabase
      .from("customers")
      .insert(customerRecords)
      .select();

    if (insertError || !customers) {
      return NextResponse.json(
        { error: "Failed to import customers." },
        { status: 500 }
      );
    }

    // Create followup records for each customer and interval
    const followupRecords = [];

    for (const customer of customers) {
      const purchaseDate = new Date(customer.purchase_date);

      for (const interval of intervals) {
        const months = intervalToMonths(interval);
        const scheduledFor = addMonths(purchaseDate, months);

        followupRecords.push({
          brand_id,
          customer_id: customer.id,
          product_id: customer.product_id,
          interval,
          token: generateToken(),
          status: "scheduled",
          scheduled_for: scheduledFor.toISOString(),
        });
      }
    }

    if (followupRecords.length > 0) {
      const { error: followupError } = await supabase
        .from("followups")
        .insert(followupRecords);

      if (followupError) {
        console.error("Failed to create followups:", followupError);
      }
    }

    return NextResponse.json(
      {
        imported: customers.length,
        followups_created: followupRecords.length,
        errors: errors.length > 0 ? errors : undefined,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Customer import error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
