
import { supabase } from "@/lib/supabase";

export async function GET() {
  const { data, error } = await supabase
    .from("scenarios")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }

  return Response.json({
    success: true,
    scenarios: data
  });
}

export async function POST(request) {
  try {
    const body = await request.json();

    if (!body.name || !body.workload || !body.result) {
      return Response.json(
        { success: false, error: "Missing scenario data" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("scenarios")
      .insert([{
        name: body.name,
        workload: body.workload,
        result: body.result
      }])
      .select()
      .single();

    if (error) throw error;

    return Response.json({
      success: true,
      scenario: data
    });
  } catch (error) {
    return Response.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
