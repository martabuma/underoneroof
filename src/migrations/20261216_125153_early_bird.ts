import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "rooms" ADD COLUMN "early_bird_price" numeric;
  ALTER TABLE "villa" ADD COLUMN "early_bird_rooms" numeric DEFAULT 3;
  ALTER TABLE "villa" ADD COLUMN "early_bird_label" varchar DEFAULT 'Early bird';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "rooms" DROP COLUMN "early_bird_price";
  ALTER TABLE "villa" DROP COLUMN "early_bird_rooms";
  ALTER TABLE "villa" DROP COLUMN "early_bird_label";`)
}
