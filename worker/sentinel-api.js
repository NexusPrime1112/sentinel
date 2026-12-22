/**
 * Sentinel Cloudflare Worker API Bridge
 * Connects the public GitHub Pages frontend (NexusPrime1112/sentinel)
 * to the single private GitHub data repository (sifihub/sentinel-data).
 *
 * Supports:
 *   - Single token: env.GITHUB_TOKEN (use one now)
 *   - Multi-token pool: env.GITHUB_TOKENS ("tok1,tok2,...") for traffic distribution later
 */

const REPO = 'sifihub/sentinel-data';
const USERS_PATH = 'data/users.json';
const APPS_PATH = 'data/applications.json';

let rrIndex = 0;

function pickToken(env) {
  if (env.GITHUB_TOKENS) {
    const pool = env.GITHUB_TOKENS.split(',').map((s) => s.trim()).filter(Boolean);
    if (pool.length > 0) {
      const tok = pool[rrIndex % pool.length];
      rrIndex++;
      return tok;
    }
  }
  return env.GITHUB_TOKEN || '';
}

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };
}

async function getJsonFile(token, path) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    headers: {
      Authorization: `token ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Sentinel-CF-Worker',
    },
  });
  if (!res.ok) throw new Error(`GitHub GET ${path} failed (${res.status})`);
  const data = await res.json();
  const parsed = JSON.parse(atob(data.content.replace(/\n/g, '')));
  return { sha: data.sha, data: parsed };
}

async function putJsonFile(token, path, payloadObj, sha, message) {
  const payload = JSON.stringify(payloadObj, null, 2) + '\n';
  const encoded = btoa(unescape(encodeURIComponent(payload)));
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    method: 'PUT',
    headers: {
      Authorization: `token ${token}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Sentinel-CF-Worker',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, content: encoded, sha }),
  });
  if (!res.ok) throw new Error(`GitHub PUT ${path} failed (${res.status})`);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '*';
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    const token = pickToken(env);
    if (!token) {
      return new Response(JSON.stringify({ error: 'GITHUB_TOKEN secret not configured' }), {
        status: 500,
        headers: corsHeaders(origin),
      });
    }

    try {
      if (url.pathname === '/api/health') {
        return new Response(JSON.stringify({ ok: true, repo: REPO }), {
          headers: corsHeaders(origin),
        });
      }

      if (request.method === 'POST' && url.pathname === '/api/register') {
        const { name, email, password } = await request.json();
        if (!name || !email || !password) {
          return new Response(JSON.stringify({ error: 'Name, email & password required' }), {
            status: 400,
            headers: corsHeaders(origin),
          });
        }
        const { sha, data } = await getJsonFile(token, USERS_PATH);
        const users = data.users || [];
        if (users.some((u) => u.email?.toLowerCase() === email.trim().toLowerCase())) {
          return new Response(JSON.stringify({ error: 'Email already registered' }), {
            status: 409,
            headers: corsHeaders(origin),
          });
        }
        const newUser = {
          id: `SNT-${Math.random().toString(16).slice(2, 6).toUpperCase()}-${Math.random().toString(16).slice(2, 6).toUpperCase()}`,
          name: name.trim(),
          email: email.trim(),
          password,
          role: 'Member',
          points: 0,
          phone: '',
          gradYear: '',
          location: '',
          status: 'active',
        };
        users.unshift(newUser);
        await putJsonFile(token, USERS_PATH, { users, updatedAt: new Date().toISOString() }, sha, `feat(auth): register ${newUser.email}`);
        const { password: _, ...safeUser } = newUser;
        return new Response(JSON.stringify({ user: safeUser }), { headers: corsHeaders(origin) });
      }

      if (request.method === 'POST' && url.pathname === '/api/login') {
        const { idOrEmail, password } = await request.json();
        const key = (idOrEmail || '').trim().toLowerCase();
        const { data } = await getJsonFile(token, USERS_PATH);
        const users = data.users || [];
        const found = users.find((u) => u.email?.toLowerCase() === key || u.id?.toLowerCase() === key);
        if (!found) {
          return new Response(JSON.stringify({ error: 'User not found' }), { status: 404, headers: corsHeaders(origin) });
        }
        if (found.password && found.password !== password) {
          return new Response(JSON.stringify({ error: 'Incorrect password' }), { status: 401, headers: corsHeaders(origin) });
        }
        const { password: _, ...safeUser } = found;
        return new Response(JSON.stringify({ user: safeUser }), { headers: corsHeaders(origin) });
      }

      if (request.method === 'POST' && url.pathname === '/api/profile') {
        const body = await request.json();
        const { sha, data } = await getJsonFile(token, USERS_PATH);
        const users = data.users || [];
        const idx = users.findIndex((u) => u.id === body.identityKey || u.email?.toLowerCase() === body.email?.toLowerCase());
        if (idx === -1) {
          return new Response(JSON.stringify({ error: 'User not found' }), { status: 404, headers: corsHeaders(origin) });
        }
        users[idx] = {
          ...users[idx],
          name: body.displayName || users[idx].name,
          phone: body.phone || '',
          gradYear: body.graduationYear || '',
          location: [body.city, body.state, body.country].filter(Boolean).join(', '),
        };
        await putJsonFile(token, USERS_PATH, { users, updatedAt: new Date().toISOString() }, sha, `chore(profile): update ${users[idx].email}`);
        return new Response(JSON.stringify({ ok: true }), { headers: corsHeaders(origin) });
      }

      if (request.method === 'POST' && url.pathname === '/api/apply') {
        const app = await request.json();
        const { sha, data } = await getJsonFile(token, APPS_PATH);
        const applications = data.applications || [];
        applications.unshift(app);
        await putJsonFile(token, APPS_PATH, { applications, updatedAt: new Date().toISOString() }, sha, `feat(hackathon): application ${app.id || ''}`);
        return new Response(JSON.stringify({ ok: true }), { headers: corsHeaders(origin) });
      }

      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers: corsHeaders(origin) });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { status: 500, headers: corsHeaders(origin) });
    }
  },
};
