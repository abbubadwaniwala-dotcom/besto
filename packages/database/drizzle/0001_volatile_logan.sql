DROP INDEX "stores_code_idx";--> statement-breakpoint
ALTER TABLE "stores" ADD COLUMN "open_now" boolean DEFAULT false NOT NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "store_hours_store_day_idx" ON "store_hours" USING btree ("store_id","day_of_week");