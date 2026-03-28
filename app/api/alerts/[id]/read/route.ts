import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = createServiceClient();

    const { data: alert, error } = await supabase
      .from("alerts")
      .update({ read: true })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: "Failed to mark alert as read." },
        { status: 400 }
      );
    }

    return NextResponse.json(alert);
  } catch (error) {
    console.error("Mark alert read error:", error);
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  }
}
