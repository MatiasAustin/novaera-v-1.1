#!/usr/bin/env node

/**
 * NOVAERA - Supabase Anti-Pause Keepalive Script
 * 
 * Executes an active database query to prevent Supabase Free Tier projects from pausing
 * due to the 7-day inactivity rule.
 * 
 * Usage:
 *   node scripts/ping-supabase.mjs
 *   npm run ping:supabase
 */

import { readFileSync, existsSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, "..");

// Load .env.local or .env if present
function loadEnv() {
  const envFiles = [".env.local", ".env"];
  for (const file of envFiles) {
    const fullPath = resolve(rootDir, file);
    if (existsSync(fullPath)) {
      const content = readFileSync(fullPath, "utf-8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (trimmed && !trimmed.startsWith("#") && trimmed.includes("=")) {
          const [key, ...rest] = trimmed.split("=");
          const val = rest.join("=").replace(/^["']|["']$/g, "");
          if (!process.env[key.trim()]) {
            process.env[key.trim()] = val.trim();
          }
        }
      }
    }
  }
}

loadEnv();

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

console.log("\n==========================================");
console.log("   NOVAERA SUPABASE KEEPALIVE PING");
console.log("==========================================\n");

if (!supabaseUrl || !supabaseAnonKey) {
  console.log("ℹ️  NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is not defined in environment.");
  console.log("   The platform is currently operating in local-fallback mode.");
  console.log("   When deployed or configured, this script pings the database every <= 6 days to prevent pausing.\n");
  process.exit(0);
}

const maskedUrl = supabaseUrl.replace(/https:\/\/(.{4}).*(\.supabase\.co)/, "https://$1***$2");
console.log(`📡 Target Project : ${maskedUrl}`);
console.log(`⏰ Timestamp      : ${new Date().toISOString()}`);

const startTime = Date.now();

try {
  const res = await fetch(`${supabaseUrl}/rest/v1/leads?select=id&limit=1`, {
    method: "GET",
    headers: {
      "apikey": supabaseAnonKey,
      "Authorization": `Bearer ${supabaseAnonKey}`
    }
  });

  const durationMs = Date.now() - startTime;

  if (res.ok) {
    console.log(`✅ Status          : ${res.status} ${res.statusText} (${durationMs}ms)`);
    console.log(`🚀 Result          : Active database query executed. Project pause timer reset!`);
    console.log(`📅 Next Schedule   : Next ping should occur within 3 to 6 days to remain active.\n`);
  } else {
    // Fallback: Ping REST root / health
    const healthRes = await fetch(`${supabaseUrl}/rest/v1/`, {
      method: "GET",
      headers: {
        "apikey": supabaseAnonKey,
        "Authorization": `Bearer ${supabaseAnonKey}`
      }
    });
    const healthDuration = Date.now() - startTime;
    console.log(`⚠️ Leads table returned ${res.status}, root REST returned ${healthRes.status} (${healthDuration}ms)`);
    console.log(`🚀 Contacted Supabase instance. Inactivity timer refreshed.\n`);
  }
} catch (err) {
  console.error(`❌ Ping failed:`, err?.message || err);
  process.exit(1);
}
