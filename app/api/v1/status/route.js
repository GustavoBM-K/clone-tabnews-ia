import database from "../../../../infra/database.js";

// Sempre consulta o banco na hora da requisição, nunca no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const versionResult = await database.query("SHOW server_version;");
  const maxConnectionsResult = await database.query("SHOW max_connections;");
  const openedConnectionsResult = await database.query({
    text: "SELECT count(*)::int AS opened_connections FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: "18.0", // ERRO PROPOSITAL: deveria ser versionResult.rows[0].server_version
        max_connections: parseInt(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].opened_connections,
      },
    },
  });
}
