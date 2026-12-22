import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_rooms_status" ADD VALUE 'one_bed_left';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "rooms" ALTER COLUMN "status" SET DATA TYPE text;
  ALTER TABLE "rooms" ALTER COLUMN "status" SET DEFAULT 'available'::text;
  DROP TYPE "public"."enum_rooms_status";
  CREATE TYPE "public"."enum_rooms_status" AS ENUM('available', 'reserved');
  ALTER TABLE "rooms" ALTER COLUMN "status" SET DEFAULT 'available'::"public"."enum_rooms_status";
  ALTER TABLE "rooms" ALTER COLUMN "status" SET DATA TYPE "public"."enum_rooms_status" USING "status"::"public"."enum_rooms_status";`)
}
