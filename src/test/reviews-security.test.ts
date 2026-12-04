import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const migrationSql = readFileSync(
  resolve(process.cwd(), "drizzle/migrations/0003_secure_public_review_reads.sql"),
  "utf8",
);

describe("public review access rules", () => {
  it("restricts direct review reads to each signed-in owner", () => {
    expect(migrationSql).toMatch(
      /CREATE POLICY "Users can view their own review"[\s\S]*?FOR SELECT[\s\S]*?TO authenticated[\s\S]*?USING\s*\(auth\.uid\(\) = user_id\)/i,
    );
    expect(migrationSql).toMatch(/REVOKE SELECT ON TABLE public\.app_reviews FROM PUBLIC, anon/i);
  });

  it("keeps public review details readable without exposing account identifiers", () => {
    const publicViewColumns = migrationSql.match(
      /CREATE VIEW public\.public_app_reviews[\s\S]*?AS\s*SELECT([\s\S]*?)FROM public\.app_reviews/i,
    )?.[1];

    expect(publicViewColumns).toBeDefined();
    expect(publicViewColumns).not.toMatch(/\buser_id\b/i);
    expect(migrationSql).toMatch(
      /GRANT SELECT ON TABLE public\.public_app_reviews TO anon, authenticated/i,
    );
  });
});