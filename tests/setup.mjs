// Vercel runs these tests during a deploy, with the live site's settings in the environment.
// Tests must never see them: they would reach the real database, and expect it not to be there.
for (const name of Object.keys(process.env)) if (/^(KV_|REDIS_|UPSTASH_|TURN_|ADMIN_KEY$)/.test(name)) delete process.env[name];
