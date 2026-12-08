import { getDb } from "../../../lib/db";

export async function GET() {
  try {
    const sql = getDb();

    if (!sql) {
      return Response.json(
        { success: false, message: "DATABASE_URL is missing" },
        { status: 500 }
      );
    }

    const result = await sql`
      SELECT current_database() AS database_name
    `;
    const rows = result as Array<{ database_name: string }>;

    return Response.json({
      success: true,
      database: rows[0]?.database_name ?? null,
      message: "Neon database connected successfully",
    });
  } catch {
    return Response.json(
      { success: false, message: "Database connection failed" },
      { status: 500 }
    );
  }
}
