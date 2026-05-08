"use server"

import { checkRateLimit } from "@/lib/ratelimit"
import { headers } from "next/headers"

export async function checkLoginRateLimit() {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown";
  
  // 5 requests per 10 minutes per IP
  const rateLimit = checkRateLimit(ip, 5, 10 * 60 * 1000);
  if (!rateLimit.success) {
    throw new Error("Too many login attempts. Please wait 10 minutes.");
  }
  
  return { success: true };
}
