import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PORT = Number(process.env.PORT || 4455);
const REPO = process.env.GITHUB_DATA_REPO || 'sifihub/sentinel-data';
const TOKEN = process.env.GITHUB_TOKEN || '';
const ADMIN_HTML = 'C:\\Users\\HP\\Desktop\\Sentinel-Admin\\Sentinel-Admin.html';
const LOCAL_DB = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), 'local_users.json');

function readLocalUsers() {
  try {
    if (fs.existsSync(LOCAL_DB)) {
      return JSON.parse(fs.readFileSync(LOCAL_DB, 'utf8')).users || [];
    }
  } catch {
    // ignore
  }
  return [];
}

function writeLocalUsers(users) {
  fs.writeFileSync(LOCAL_DB, JSON.stringify({ users, updatedAt: new Date().toISOString() }, null, 2) + '\n', 'utf8');
}

async function githubGetUsers() {
  if (!TOKEN) return { users: readLocalUsers(), sha: null };
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/data/users.json`, {
    headers: { Authorization: `token ${TOKEN}`, Accept: 'application/vnd.github+json', 'User-Agent': 'SentinelServer' },
  });
  if (!res.ok) return { users: readLocalUsers(), sha: null };
  const data = await res.json();
  const parsed = JSON.parse(Buffer.from(data.content, 'base64').toString('utf8'));
  writeLocalUsers(parsed.users || []);
  return { users: parsed.users || [], sha: data.sha };
}

async function githubPutUsers(users, sha, message) {
  writeLocalUsers(users);
  if (!TOKEN) return true;
  const content = Buffer.from(JSON.stringify({ users, updatedAt: new Date().toISOString() }, null, 2) + '\n', 'utf8').toString('base64');
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/data/users.json`, {
    method: 'PUT',
    headers: {
      Authorization: `token ${TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'SentinelServer',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message, content, ...(sha ? { sha } : {}) }),
  });
  return res.ok;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    return res.end();
  }

  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);

  try {
    if (url.pathname === '/' || url.pathname === '/admin') {
      const html = fs.readFileSync(ADMIN_HTML, 'utf8');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    }

    if (url.pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, repo: REPO, githubConfigured: Boolean(TOKEN) });
    }

    if (url.pathname === '/api/users' && req.method === 'GET') {
      const { users } = await githubGetUsers();
      return sendJson(res, 200, { users });
    }

    if (url.pathname === '/api/register' && req.method === 'POST') {
      const body = await readBody(req);
      const { name, email, password } = body;
      if (!name || !email || !password) return sendJson(res, 400, { error: 'Name, email & password required' });
      const { users, sha } = await githubGetUsers();
      if (users.some((u) => u.email?.toLowerCase() === email.trim().toLowerCase())) {
        return sendJson(res, 409, { error: 'Email already registered' });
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
      await githubPutUsers(users, sha, `feat(auth): register ${newUser.email}`);
      return sendJson(res, 200, { user: newUser });
    }

    if (url.pathname === '/api/login' && req.method === 'POST') {
      const body = await readBody(req);
      const idOrEmail = (body.idOrEmail || '').trim().toLowerCase();
      const password = body.password || '';
      const { users } = await githubGetUsers();
      const found = users.find((u) => u.email?.toLowerCase() === idOrEmail || u.id?.toLowerCase() === idOrEmail);
      if (!found) return sendJson(res, 404, { error: 'User not found' });
      if (found.password && found.password !== password) return sendJson(res, 401, { error: 'Incorrect password' });
      return sendJson(res, 200, { user: found });
    }

    if (url.pathname === '/api/profile' && req.method === 'POST') {
      const body = await readBody(req);
      const { users, sha } = await githubGetUsers();
      const idx = users.findIndex((u) => u.id === body.identityKey || u.email?.toLowerCase() === body.email?.toLowerCase());
      if (idx === -1) return sendJson(res, 404, { error: 'User not found' });
      users[idx] = {
        ...users[idx],
        name: body.displayName || users[idx].name,
        phone: body.phone || '',
        gradYear: body.graduationYear || '',
        location: [body.city, body.state, body.country].filter(Boolean).join(', '),
      };
      await githubPutUsers(users, sha, `chore(profile): update ${users[idx].email}`);
      return sendJson(res, 200, { ok: true, user: users[idx] });
    }

    return sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    return sendJson(res, 500, { error: err.message });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Sentinel Local Backend & Admin Server running at http://127.0.0.1:${PORT}`);
});
