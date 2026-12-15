import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_rooms_status" AS ENUM('available', 'reserved');
  CREATE TYPE "public"."enum_week_events_start_day" AS ENUM('mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun');
  CREATE TYPE "public"."enum_week_events_tone" AS ENUM('navy', 'terracotta', 'gold', 'navy-soft', 'arena');
  CREATE TYPE "public"."enum_site_settings_currency" AS ENUM('USD', 'EUR', 'VND');
  CREATE TABLE "rooms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"name" varchar NOT NULL,
  	"tagline" varchar,
  	"bed" varchar,
  	"bathroom" varchar,
  	"guests" numeric,
  	"size_sqm" numeric,
  	"price" numeric,
  	"status" "enum_rooms_status" DEFAULT 'available' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "rooms_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"question" varchar NOT NULL,
  	"answer" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"rooms_id" integer,
  	"faqs_id" integer,
  	"media_id" integer,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "hero" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"title_second_line" varchar,
  	"subtitle" varchar,
  	"video_id" integer,
  	"poster_id" integer NOT NULL,
  	"primary_cta" varchar DEFAULT 'Save your spot',
  	"secondary_cta" varchar DEFAULT 'See the villa',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_chapters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"text" varchar NOT NULL
  );
  
  CREATE TABLE "about_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"benefits_title" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "included_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "included" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"heading_intro" varchar,
  	"photo_id" integer,
  	"footnote" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "villa_spaces" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"photo_id" integer NOT NULL
  );
  
  CREATE TABLE "villa_join_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "villa" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"heading_intro" varchar,
  	"rooms_title" varchar DEFAULT 'Pick your room',
  	"price_note" varchar,
  	"join_title" varchar DEFAULT 'How to join',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "week_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"when" varchar,
  	"text" varchar,
  	"start_day" "enum_week_events_start_day" DEFAULT 'mon' NOT NULL,
  	"span" numeric DEFAULT 1,
  	"tone" "enum_week_events_tone" DEFAULT 'terracotta' NOT NULL
  );
  
  CREATE TABLE "week_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"photo_id" integer NOT NULL,
  	"time" varchar,
  	"caption" varchar
  );
  
  CREATE TABLE "week" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"heading_intro" varchar,
  	"after_title" varchar,
  	"after_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "community_manager" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"name" varchar NOT NULL,
  	"role" varchar DEFAULT 'Community manager',
  	"photo_id" integer NOT NULL,
  	"bio" varchar NOT NULL,
  	"sign_off" varchar,
  	"cta" varchar DEFAULT 'Say hi on WhatsApp',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "why_da_nang_reasons" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"text" varchar,
  	"photo_id" integer
  );
  
  CREATE TABLE "why_da_nang" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"heading_intro" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "area_places" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"distance" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "area" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"heading_intro" varchar,
  	"map_query" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "closing" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"faq_title" varchar DEFAULT 'Good to know',
  	"heading_eyebrow" varchar,
  	"heading_title" varchar NOT NULL,
  	"heading_lead" varchar,
  	"heading_intro" varchar,
  	"photo_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"whatsapp_number" varchar,
  	"instagram_handle" varchar,
  	"whatsapp_message" varchar DEFAULT 'Hi Marta! I would love to join Under One Roof.',
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"places" numeric DEFAULT 7,
  	"currency" "enum_site_settings_currency" DEFAULT 'USD' NOT NULL,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "rooms_rels" ADD CONSTRAINT "rooms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."rooms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rooms_rels" ADD CONSTRAINT "rooms_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_rooms_fk" FOREIGN KEY ("rooms_id") REFERENCES "public"."rooms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hero" ADD CONSTRAINT "hero_video_id_media_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hero" ADD CONSTRAINT "hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_chapters" ADD CONSTRAINT "about_chapters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_benefits" ADD CONSTRAINT "about_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_rels" ADD CONSTRAINT "about_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_rels" ADD CONSTRAINT "about_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "included_items" ADD CONSTRAINT "included_items_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "included_items" ADD CONSTRAINT "included_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."included"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "included" ADD CONSTRAINT "included_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "villa_spaces" ADD CONSTRAINT "villa_spaces_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "villa_spaces" ADD CONSTRAINT "villa_spaces_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."villa"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "villa_join_steps" ADD CONSTRAINT "villa_join_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."villa"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "week_events" ADD CONSTRAINT "week_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "week_photos" ADD CONSTRAINT "week_photos_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "week_photos" ADD CONSTRAINT "week_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "community_manager" ADD CONSTRAINT "community_manager_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "why_da_nang_reasons" ADD CONSTRAINT "why_da_nang_reasons_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "why_da_nang_reasons" ADD CONSTRAINT "why_da_nang_reasons_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."why_da_nang"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "area_places" ADD CONSTRAINT "area_places_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."area"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "closing" ADD CONSTRAINT "closing_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "rooms__order_idx" ON "rooms" USING btree ("_order");
  CREATE INDEX "rooms_updated_at_idx" ON "rooms" USING btree ("updated_at");
  CREATE INDEX "rooms_created_at_idx" ON "rooms" USING btree ("created_at");
  CREATE INDEX "rooms_rels_order_idx" ON "rooms_rels" USING btree ("order");
  CREATE INDEX "rooms_rels_parent_idx" ON "rooms_rels" USING btree ("parent_id");
  CREATE INDEX "rooms_rels_path_idx" ON "rooms_rels" USING btree ("path");
  CREATE INDEX "rooms_rels_media_id_idx" ON "rooms_rels" USING btree ("media_id");
  CREATE INDEX "faqs__order_idx" ON "faqs" USING btree ("_order");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_rooms_id_idx" ON "payload_locked_documents_rels" USING btree ("rooms_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "hero_video_idx" ON "hero" USING btree ("video_id");
  CREATE INDEX "hero_poster_idx" ON "hero" USING btree ("poster_id");
  CREATE INDEX "about_chapters_order_idx" ON "about_chapters" USING btree ("_order");
  CREATE INDEX "about_chapters_parent_id_idx" ON "about_chapters" USING btree ("_parent_id");
  CREATE INDEX "about_benefits_order_idx" ON "about_benefits" USING btree ("_order");
  CREATE INDEX "about_benefits_parent_id_idx" ON "about_benefits" USING btree ("_parent_id");
  CREATE INDEX "about_rels_order_idx" ON "about_rels" USING btree ("order");
  CREATE INDEX "about_rels_parent_idx" ON "about_rels" USING btree ("parent_id");
  CREATE INDEX "about_rels_path_idx" ON "about_rels" USING btree ("path");
  CREATE INDEX "about_rels_media_id_idx" ON "about_rels" USING btree ("media_id");
  CREATE INDEX "included_items_order_idx" ON "included_items" USING btree ("_order");
  CREATE INDEX "included_items_parent_id_idx" ON "included_items" USING btree ("_parent_id");
  CREATE INDEX "included_items_photo_idx" ON "included_items" USING btree ("photo_id");
  CREATE INDEX "included_photo_idx" ON "included" USING btree ("photo_id");
  CREATE INDEX "villa_spaces_order_idx" ON "villa_spaces" USING btree ("_order");
  CREATE INDEX "villa_spaces_parent_id_idx" ON "villa_spaces" USING btree ("_parent_id");
  CREATE INDEX "villa_spaces_photo_idx" ON "villa_spaces" USING btree ("photo_id");
  CREATE INDEX "villa_join_steps_order_idx" ON "villa_join_steps" USING btree ("_order");
  CREATE INDEX "villa_join_steps_parent_id_idx" ON "villa_join_steps" USING btree ("_parent_id");
  CREATE INDEX "week_events_order_idx" ON "week_events" USING btree ("_order");
  CREATE INDEX "week_events_parent_id_idx" ON "week_events" USING btree ("_parent_id");
  CREATE INDEX "week_photos_order_idx" ON "week_photos" USING btree ("_order");
  CREATE INDEX "week_photos_parent_id_idx" ON "week_photos" USING btree ("_parent_id");
  CREATE INDEX "week_photos_photo_idx" ON "week_photos" USING btree ("photo_id");
  CREATE INDEX "community_manager_photo_idx" ON "community_manager" USING btree ("photo_id");
  CREATE INDEX "why_da_nang_reasons_order_idx" ON "why_da_nang_reasons" USING btree ("_order");
  CREATE INDEX "why_da_nang_reasons_parent_id_idx" ON "why_da_nang_reasons" USING btree ("_parent_id");
  CREATE INDEX "why_da_nang_reasons_photo_idx" ON "why_da_nang_reasons" USING btree ("photo_id");
  CREATE INDEX "area_places_order_idx" ON "area_places" USING btree ("_order");
  CREATE INDEX "area_places_parent_id_idx" ON "area_places" USING btree ("_parent_id");
  CREATE INDEX "closing_photo_idx" ON "closing" USING btree ("photo_id");
  CREATE INDEX "site_settings_seo_seo_image_idx" ON "site_settings" USING btree ("seo_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "rooms" CASCADE;
  DROP TABLE "rooms_rels" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "hero" CASCADE;
  DROP TABLE "about_chapters" CASCADE;
  DROP TABLE "about_benefits" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "about_rels" CASCADE;
  DROP TABLE "included_items" CASCADE;
  DROP TABLE "included" CASCADE;
  DROP TABLE "villa_spaces" CASCADE;
  DROP TABLE "villa_join_steps" CASCADE;
  DROP TABLE "villa" CASCADE;
  DROP TABLE "week_events" CASCADE;
  DROP TABLE "week_photos" CASCADE;
  DROP TABLE "week" CASCADE;
  DROP TABLE "community_manager" CASCADE;
  DROP TABLE "why_da_nang_reasons" CASCADE;
  DROP TABLE "why_da_nang" CASCADE;
  DROP TABLE "area_places" CASCADE;
  DROP TABLE "area" CASCADE;
  DROP TABLE "closing" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_rooms_status";
  DROP TYPE "public"."enum_week_events_start_day";
  DROP TYPE "public"."enum_week_events_tone";
  DROP TYPE "public"."enum_site_settings_currency";`)
}
