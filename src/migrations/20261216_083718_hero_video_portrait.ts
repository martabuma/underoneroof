import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "hero" ADD COLUMN "video_portrait_id" integer;
  ALTER TABLE "hero" ADD CONSTRAINT "hero_video_portrait_id_media_id_fk" FOREIGN KEY ("video_portrait_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "hero_video_portrait_idx" ON "hero" USING btree ("video_portrait_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "hero" DROP CONSTRAINT "hero_video_portrait_id_media_id_fk";
  
  DROP INDEX "hero_video_portrait_idx";
  ALTER TABLE "hero" DROP COLUMN "video_portrait_id";`)
}
