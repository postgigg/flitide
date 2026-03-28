import { NextResponse } from "next/server";
import { getSupabase, createServiceClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { company_name, email, password } = await request.json();

    if (!company_name || !email || !password) {
      return NextResponse.json(
        { error: "Company name, email, and password are required." },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters." },
        { status: 400 }
      );
    }

    // Create auth user with the public client (auth methods need it)
    const { data: authData, error: authError } = await getSupabase().auth.signUp({
      email,
      password,
    });

    if (authError) {
      return NextResponse.json(
        { error: authError.message },
        { status: 400 }
      );
    }

    if (!authData.user) {
      return NextResponse.json(
        { error: "Failed to create user." },
        { status: 500 }
      );
    }

    // Create brand record using service client
    const serviceClient = createServiceClient();
    const { data: brand, error: brandError } = await serviceClient
      .from("brands")
      .insert({
        id: authData.user.id,
        name: company_name,
        email,
        plan: "starter",
        status: "onboarding",
        intervals: ["3mo", "6mo"],
      })
      .select()
      .single();

    if (brandError) {
      return NextResponse.json(
        { error: "Failed to create brand record." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      user: authData.user,
      brand,
      token: authData.session?.access_token || null,
    });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
