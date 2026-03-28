import { NextResponse } from "next/server";
import { createServiceClient, getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    // Get the current user
    const cookieHeader = request.headers.get("cookie") || "";
    const sessionMatch = cookieHeader.match(/session=([^;]+)/);
    const token = sessionMatch?.[1];

    if (!token) {
      return NextResponse.json(
        { error: "Not authenticated." },
        { status: 401 }
      );
    }

    const { data: { user }, error: authError } = await getSupabase().auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 401 }
      );
    }

    const serviceClient = createServiceClient();

    // Mark brand as active/launched
    const { data: brand, error: updateError } = await serviceClient
      .from("brands")
      .update({
        status: "active",
        launched_at: new Date().toISOString(),
      })
      .eq("id", user.id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to launch." },
        { status: 500 }
      );
    }

    return NextResponse.json(brand);
  } catch (error) {
    console.error("Onboarding launch error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
