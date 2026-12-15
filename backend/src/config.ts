// src/config.ts
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.PORT) process.env.PORT = '4000';
if (!process.env.JWT_SECRET) {
  console.error('Missing JWT_SECRET in environment');
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  console.error('Missing DATABASE_URL in environment');
  process.exit(1);
}

export const config = {
  port: Number(process.env.PORT),
  jwtSecret: process.env.JWT_SECRET as string,
  databaseUrl: process.env.DATABASE_URL as string,
  emailFrom: process.env.EMAIL_FROM || 'no-reply@aiesimator.com',
  // Optional Supabase settings (set these if using Supabase for auth or storage)
  supabaseUrl: process.env.SUPABASE_URL || null,
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || null,
};

