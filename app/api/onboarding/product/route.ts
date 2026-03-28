import { NextResponse } from "next/server";
import { createServiceClient, getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { name, sku, price } = await request.json();

    if (!name) {
      return NextResponse.json(
        { error: "Product name is required." },
        { status: 400 }
      );
    }

    // Get the current user from the auth token in the cookie
    const cookieHeader = request.headers.get("cookie") || "";
    const sessionMatch = cookieHeader.match(/session=([^;]+)/);
    const token = sessionMatch?.[1];

    if (!token) {
      return NextResponse.json(
        { error: "Not authenticated." },
        { status: 401 }
      );
    }

    // Verify the token to get the user
    const { data: { user }, error: authError } = await getSupabase().auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const serviceClient = createServiceClient();

    // Create the product for this brand
    const { data: product, error: productError } = await serviceClient
      .from("products")
      .insert({
        brand_id: user.id,
        name,
        sku: sku || null,
        price: price || null,
      })
      .select()
      .single();

    if (productError) {
      return NextResponse.json(
        { error: "Failed to create product." },
        { status: 500 }
      );
    }

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("Onboarding product error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
