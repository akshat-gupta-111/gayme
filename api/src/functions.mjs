/** Azure Functions, served by Static Web Apps under /api. The logic is in ../server. */
import { app } from '@azure/functions';
import { asked, visitor } from '../server/azure.mjs';
import { redis, respond } from '../server/meet.mjs';
import { giveReport, takePulse } from '../server/stats.mjs';

const store = redis(process.env);

const route = (name, answer) => app.http(name, { route: name, methods: ['POST'], authLevel: 'anonymous', handler: async (request) => { const r = await answer(request); return { status: r.status, headers: Object.fromEntries(r.headers), body: await r.text() }; } });
route('meet', (q) => respond(asked(q), visitor(q), store));
route('pulse', (q) => takePulse(asked(q), store, process.env));
route('stats', (q) => giveReport(asked(q), store, process.env));
