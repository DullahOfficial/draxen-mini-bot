// ᴅʀᴀxᴇɴ-ᴍɪɴɪ — Pair Code Frontend Proxy (HTTP only)
// Owner: ᴅᴜʟʟᴀʜ xᴍᴅ (255716945971) · Channels: 120363402252728845@newsletter, 120363418906972955@newsletter

const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ═══════════════════════════════════════════════════════════
//  ALL SERVER LINKS — ONLY HERE
// ═══════════════════════════════════════════════════════════

const serverUrls = {
  server1: 'https://draxenmini-01-7f197e011222.herokuapp.com',
  server2: 'https://draxenmini-02-de7bc9c5aca9.herokuapp.com',
  server3: 'https://draxenmini-03-b43780afaee4.herokuapp.com',
  server4: 'https://draxenmini-04-cbedae9afbee.herokuapp.com',
  server5: 'https://draxenmini-05-dab611d0e5f9.herokuapp.com',
  server6: 'https://draxenmini-06-01644fae830a.herokuapp.com',
  server7: 'https://draxenmini-07-b55f00694be7.herokuapp.com',
  server8: 'https://draxenmini-08-28b0705119f0.herokuapp.com',
  server9: 'https://draxenmini-09-07e8d5dca85c.herokuapp.com',
  server10: 'https://draxenmini-10-be64ed48c6fc.herokuapp.com',
  server11: 'https://draxenmini-11-d87000ae25b8.herokuapp.com',
  server12: 'https://draxenmini-12-04a40da0a592.herokuapp.com',
  server13: 'https://draxenmini-13-5c36de26e5c9.herokuapp.com',
  server14: 'https://draxenmini-14-001cfd63a766.herokuapp.com',
  server15: 'https://draxenmini-15-80405f208308.herokuapp.com',
  server16: 'https://draxenmini-16-e5fd4fe23fc8.herokuapp.com',
  server17: 'https://draxenmini-17-a56b6fb4a67b.herokuapp.com',
  server18: 'https://draxenmini-18-dd2f625e6d95.herokuapp.com',
  server19: 'https://draxenmini-19-1fe0697456be.herokuapp.com',
  server20: 'https://draxenmini-20-8c879fec0875.herokuapp.com',
  server21: 'https://draxenmini-21-22dce98e7a2f.herokuapp.com',
  server22: 'https://draxenmini-22-700d403ae193.herokuapp.com',
  server23: 'https://draxenmini-23-5ccbfc4976aa.herokuapp.com',
  server24: 'https://draxenmini-24-9e525516cd29.herokuapp.com',
  server25: 'https://draxenmini-25-e16fae57e55e.herokuapp.com',
  server26: 'https://draxenmini-26-559c366eb596.herokuapp.com',
  server27: 'https://draxenmini-27-5a2fadbcb199.herokuapp.com',
  server28: 'https://draxenmini-28-0e269d02f307.herokuapp.com',
  server29: 'https://draxenmini-29-df65d0c5cf2b.herokuapp.com',
  server30: 'https://draxenmini-30-afd3c2a95d59.herokuapp.com',
};

const allServers = Object.keys(serverUrls).map((id, i) => ({
  id, name: 'ᴅʀᴀxᴇɴ-ᴍɪɴɪ SERVER ' + String(i + 1).padStart(2, '0')
}));

const serverNames = {};
allServers.forEach(s => { serverNames[s.id] = s.name; });

app.use(express.json());
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  next();
});
// Serve only specific public files (never the whole project folder)
app.get('/favicon.svg', (req, res) => res.sendFile(path.join(__dirname, 'favicon.svg')));
app.get('/robots.txt', (req, res) => res.sendFile(path.join(__dirname, 'robots.txt')));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// ─── Server list ───
app.get('/servers', (req, res) => {
  try {
    const servers = allServers.map(s => ({
      id: s.id,
      name: s.name,
      url: serverUrls[s.id] || ''
    }));
    return res.json({ servers, success: true });
  } catch (e) {
    return res.status(500).json({ servers: [], success: false, error: 'Failed to load servers' });
  }
});

// ─── Live status ───
app.get('/active', async (req, res) => {
  const { server } = req.query;
  if (!server) {
    return res.json({ online: false, count: 0, limit: 50, status: 'offline', error: 'Server required' });
  }
  const base = serverUrls[server];
  if (!base) {
    return res.json({ online: false, count: 0, limit: 50, status: 'offline', error: 'Server not found' });
  }

  try {
    const response = await axios.get(base + '/active', {
      timeout: 8000,
      validateStatus: () => true
    });

    if (response.status >= 200 && response.status < 300 && response.data) {
      const count = typeof response.data.count !== 'undefined' ? Number(response.data.count) : (typeof response.data.activeSessions !== 'undefined' ? Number(response.data.activeSessions) : 0);
      const limit = typeof response.data.limit !== 'undefined' ? Number(response.data.limit) : 50;
      return res.json({ online: true, count, limit, status: 'online' });
    }

    try {
      await axios.get(base, { timeout: 5000, validateStatus: () => true });
      return res.json({ online: true, count: 0, limit: 50, status: 'online' });
    } catch (_) {
      return res.json({ online: false, count: 0, limit: 50, status: 'offline' });
    }
  } catch (err) {
    return res.json({ online: false, count: 0, limit: 50, status: 'offline', error: 'Server unreachable' });
  }
});

// ─── Pair code ───
app.get('/code', async (req, res) => {
  try {
    const { server, number } = req.query;
    if (!server || !number) {
      return res.json({ error: 'Server and number are required' });
    }
    const base = serverUrls[server];
    if (!base) {
      return res.json({ error: 'Server not found' });
    }

    const phoneNumber = String(number).replace(/[^\d]/g, '');
    if (phoneNumber.length < 10 || phoneNumber.length > 15) {
      return res.json({ error: 'Invalid phone number format' });
    }

    const response = await axios.get(base + '/code?number=' + phoneNumber, {
      timeout: 25000,
      validateStatus: () => true
    });

    if (response.status >= 200 && response.status < 300 && response.data && response.data.code) {
      return res.json({ code: response.data.code });
    }
    return res.json({
      error: (response.data && (response.data.error || response.data.message)) || 'No code received'
    });
  } catch (error) {
    res.json({ error: 'Failed to generate code. Server may be busy or offline.' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'mini.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', servers: Object.keys(serverUrls).length });
});

app.listen(PORT, () => {
  console.log('ᴅʀᴀxᴇɴ-ᴍɪɴɪ Pair Server running on port ' + PORT);
});
