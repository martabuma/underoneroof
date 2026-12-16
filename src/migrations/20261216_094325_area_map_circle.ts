import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "area" ADD COLUMN "map_latitude" numeric;
  ALTER TABLE "area" ADD COLUMN "map_longitude" numeric;
  ALTER TABLE "area" ADD COLUMN "map_radius" numeric DEFAULT 400;
  UPDATE "area" SET "map_latitude" = 16.024, "map_longitude" = 108.2448, "map_radius" = 400;
  ALTER TABLE "area" ALTER COLUMN "map_latitude" SET NOT NULL;
  ALTER TABLE "area" ALTER COLUMN "map_longitude" SET NOT NULL;
  ALTER TABLE "area" DROP COLUMN "map_query";`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "area" ADD COLUMN "map_query" varchar DEFAULT '16.022749,108.243279' NOT NULL;
  ALTER TABLE "area" ALTER COLUMN "map_query" DROP DEFAULT;
  ALTER TABLE "area" DROP COLUMN "map_latitude";
  ALTER TABLE "area" DROP COLUMN "map_longitude";
  ALTER TABLE "area" DROP COLUMN "map_radius";`)
}
