import type { Config } from "drizzle-kit";
import * as dotenv from "dotenv";
import { keys } from "@opencut/db/keys";

if (process.env.NODE_ENV === "production") {
	dotenv.config({ path: ".env.production" });
} else {
	dotenv.config({ path: ".env.local" });
}

export default {
	schema: "../../packages/db/src/schema.ts",
	dialect: "postgresql",
	migrations: {
		table: "drizzle_migrations",
	},
	dbCredentials: {
		url: keys().DATABASE_URL,
	},
	out: "./migrations",
	strict: process.env.NODE_ENV === "production",
} satisfies Config;
