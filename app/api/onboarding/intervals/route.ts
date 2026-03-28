import { NextResponse } from "next/server";
import { createServiceClient, getSupabase } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const { intervals } = await request.json();

    if (!intervals || !Array.isArray(intervals) || intervals.length === 0) {
      return NextResponse.json(
        { error: "At least one interval is required." },
        { status: 400 }
      );
    }

    // Validate intervals
    const validIntervals = ["3mo", "6mo", "12mo"];
    const filtered = intervals.filter((i: string) => validIntervals.includes(i));

    if (filtered.length === 0) {
      return NextResponse.json(
        { error: "No valid intervals provided. Use 3mo, 6mo, or 12mo." },
        { status: 400 }
      );
    }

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

    // Update brand intervals
    const { data: brand, error: updateError } = await serviceClient
      .from("brands")
      .update({ intervals: filtered })
      .eq("id", user.id)
      .select()
      .single();

    if (updateError) {
      return NextResponse.json(
        { error: "Failed to save intervals." },
        { status: 500 }
      );
    }

    return NextResponse.json(brand);
  } catch (error) {
    console.error("Onboarding intervals error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
