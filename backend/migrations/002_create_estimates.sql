CREATE TABLE IF NOT EXISTS "estimates" (
  "id" SERIAL PRIMARY KEY,
  "user_id" INTEGER NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
  "customer_name" VARCHAR(255) NOT NULL,
  "customer_email" VARCHAR(255),
  "customer_phone" VARCHAR(50),
  "job_description" TEXT NOT NULL,
  "photos_urls" TEXT[],
  "estimate_text" TEXT,
  "before_after_image" VARCHAR(255),
  "status" VARCHAR(20) DEFAULT 'draft',
  "created_at" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  "sent_at" TIMESTAMP WITH TIME ZONE
);
