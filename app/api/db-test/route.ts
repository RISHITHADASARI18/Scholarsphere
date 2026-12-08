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

    return Response.json({
      success: true,
      database: result[0].database_name,
      message: "Neon database connected successfully",
    });
  } catch {
    return Response.json(
      { success: false, message: "Database connection failed" },
      { status: 500 }
    );
  }
}
