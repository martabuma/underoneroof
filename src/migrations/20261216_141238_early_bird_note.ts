import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "villa" ADD COLUMN "early_bird_note" varchar DEFAULT 'Early bird prices for the first {rooms} rooms booked, whichever they are.';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "villa" DROP COLUMN "early_bird_note";`)
}
