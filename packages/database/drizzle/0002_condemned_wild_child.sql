ALTER TABLE "stores" ALTER COLUMN "rating" SET DATA TYPE numeric(4, 2);--> statement-breakpoint
ALTER TABLE "stores" ALTER COLUMN "rating" SET DEFAULT '0';