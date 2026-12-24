import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { monthSchema } from "@/lib/validations/availability";

export async function GET(request: NextRequest) {
  const month = request.nextUrl.searchParams.get("month");

  const parsed = monthSchema.safeParse(month);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid month." }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    },
  );

  const { data, error } = await supabase.rpc("get_available_slots", {
    p_month: `${parsed.data}-01`,
  });

  if (error) {
    return NextResponse.json(
      { error: "Unable to load appointments." },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { slots: data ?? [] },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
