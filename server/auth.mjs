import { betterAuth } from "better-auth";
import { getMigrations } from "better-auth/db/migration";

export function isAuthConfigured(env = process.env) {
  return Boolean(
    env.BETTER_AUTH_SECRET && env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET && env.ADMIN_EMAIL,
  );
}

function authOptions(db, env) {
  const baseURL = env.BETTER_AUTH_URL || "http://localhost:4321";
  return {
    baseURL,
    secret: env.BETTER_AUTH_SECRET,
    database: db,
    trustedOrigins: [new URL(baseURL).origin],
    socialProviders: {
      google: {
        clientId: env.GOOGLE_CLIENT_ID,
        clientSecret: env.GOOGLE_CLIENT_SECRET,
      },
    },
    databaseHooks: {
      user: {
        create: {
          // Only the allowlisted admin email can ever create a user row.
          before: async (user) =>
            String(user.email).toLowerCase() === env.ADMIN_EMAIL.toLowerCase(),
        },
      },
    },
  };
}

export async function createAuth(db, env = process.env) {
  if (!isAuthConfigured(env)) return null;
  const options = authOptions(db, env);
  const auth = betterAuth(options);
  const migrations = await getMigrations(options);
  await migrations.runMigrations();
  return auth;
}
