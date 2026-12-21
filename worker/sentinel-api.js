/**
 * Sentinel Cloudflare Worker API Bridge
 * Connects the public GitHub Pages frontend (NexusPrime1112/sentinel)
 * to the private GitHub data repository (sifihub/sentinel-data).
 *
 * Secret required (set via `npx wrangler secret put GITHUB_TOKEN`):
 *   GITHUB_TOKEN = <sifihub token with repo scope>
 */

const REPO = 'sifihub/sentinel-data';
const USERS_PATH = 'data/users.json';

function corsHeaders(origin) {
  return {
    'Access-Control-Allow-Origin': origin || '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };
}

async function getUsersFile(token) {
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/contents/${USERS_PATH}`,
    {
      headers: {
        Authorization: `token ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Sentinel-CF-Worker',
      },
    }
  );
  if (!res.ok) throw new Error(`GitHub GET failed (${res.status})`);
  const data = await res.json();
  const parsed = JSON.parse(atob(data.content.replace(/\n/g, '')));
  return { sha: data.sha, users: parsed.users || [] };
}

async function putUsersFile(token, users, sha, message) {
  const payload = JSON.stringify({ users, updatedAt: new Date().toISOString() }, null, 2) + '\n';
  const encoded = btoa(unescape(encodeURIComponent(payload)));
  const res = await fetch(
    `https://api.github.com/repos/${REPO}/contents/${USERS_PATH}`,
    {
      method: 'PUT',
      headers: {
        Authorization: `token ${token}`,
        Accept: 'application/vnd.github+json',
        'User-Agent': 'Sentinel-CF-Worker',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message, content: encoded, sha }),
    }
  );
  if (!res.ok) throw new Error(`GitHub PUT failed (${res.status})`);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '*';
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    const token = env.GITHUB_TOKEN;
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
        const body = await request.json();
        const { name, email, password } = body;
        if (!name || !email || !password) {
          return new Response(JSON.stringify({ error: 'Name, email & password required' }), {
            status: 400,
            headers: corsHeaders(origin),
          });
        }
        const { sha, users } = await getUsersFile(token);
        const exists = users.find((u) => u.email?.toLowerCase() === email.toLowerCase());
        if (exists) {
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
        await putUsersFile(token, users, sha, `feat(auth): register ${newUser.email}`);
        const { password: _, ...safeUser } = newUser;
        return new Response(JSON.stringify({ user: safeUser }), {
          headers: corsHeaders(origin),
        });
      }

      if (request.method === 'POST' && url.pathname === '/api/login') {
        const body = await request.json();
        const idOrEmail = (body.idOrEmail || '').trim().toLowerCase();
        const password = body.password || '';
        const { users } = await getUsersFile(token);
        const found = users.find(
          (u) => u.email?.toLowerCase() === idOrEmail || u.id?.toLowerCase() === idOrEmail
        );
        if (!found) {
          return new Response(JSON.stringify({ error: 'User not found' }), {
            status: 404,
            headers: corsHeaders(origin),
          });
        }
        if (found.password && found.password !== password) {
          return new Response(JSON.stringify({ error: 'Incorrect password' }), {
            status: 401,
            headers: corsHeaders(origin),
          });
        }
        const { password: _, ...safeUser } = found;
        return new Response(JSON.stringify({ user: safeUser }), {
          headers: corsHeaders(origin),
        });
      }

      if (request.method === 'POST' && url.pathname === '/api/profile') {
        const body = await request.json();
        const { sha, users } = await getUsersFile(token);
        const idx = users.findIndex(
          (u) => u.id === body.identityKey || u.email?.toLowerCase() === body.email?.toLowerCase()
        );
        if (idx === -1) {
          return new Response(JSON.stringify({ error: 'User not found' }), {
            status: 404,
            headers: corsHeaders(origin),
          });
        }
        users[idx] = {
          ...users[idx],
          name: body.displayName || users[idx].name,
          phone: body.phone || '',
          gradYear: body.graduationYear || '',
          location: [body.city, body.state, body.country].filter(Boolean).join(', '),
        };
        await putUsersFile(token, users, sha, `chore(profile): update ${users[idx].email}`);
        return new Response(JSON.stringify({ ok: true }), {
          headers: corsHeaders(origin),
        });
      }

      return new Response(JSON.stringify({ error: 'Not found' }), {
        status: 404,
        headers: corsHeaders(origin),
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: corsHeaders(origin),
      });
    }
  },
};
