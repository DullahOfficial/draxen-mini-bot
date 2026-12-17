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
  server1: 'https://draxen-01-c015c20a4252.herokuapp.com',
  server2: 'https://draxen-02-8d62f29d6685.herokuapp.com',
  server3: 'https://draxen-03-2a81873b0ebf.herokuapp.com',
  server4: 'https://draxen-04-fb002a31dfc5.herokuapp.com',
  server5: 'https://draxen-05-c644cd4afb06.herokuapp.com',
  server6: 'https://draxen-06-6873ecca8bf2.herokuapp.com',
  server7: 'https://draxen-07-5fd82deca9f3.herokuapp.com',
  server8: 'https://draxen-08-16304587316b.herokuapp.com',
  server9: 'https://draxen-09-b233246de6bd.herokuapp.com',
  server10: 'https://draxen-10-669c27a42931.herokuapp.com',
  server11: 'https://draxen-11-f0c8e0ae0b28.herokuapp.com',
  server12: 'https://draxen-12-6edc98266773.herokuapp.com',
  server13: 'https://draxen-13-b777885a53b9.herokuapp.com',
  server14: 'https://draxen-14-66bb00d0bfe1.herokuapp.com',
  server15: 'https://draxen-15-b6a7dad12629.herokuapp.com',
  server16: 'https://draxen-16-1af03354a2bf.herokuapp.com',
  server17: 'https://draxen-17-665c5838fa9c.herokuapp.com',
  server18: 'https://draxen-18-bf23c62f6f67.herokuapp.com',
  server19: 'https://draxen-19-e2fa6fbe22e3.herokuapp.com',
  server20: 'https://draxen-20-40084db34970.herokuapp.com',
  server21: 'https://draxen-21-a9d6d4b74877.herokuapp.com',
  server22: 'https://draxen-22-790b0943fa98.herokuapp.com',
  server23: 'https://draxen-23-ed6d19997570.herokuapp.com',
  server24: 'https://draxen-24-fee36d7322df.herokuapp.com',
  server25: 'https://draxen-25-de9bdab20861.herokuapp.com',
  server26: 'https://draxen-26-88118eee07ac.herokuapp.com',
  server27: 'https://draxen-27-d5b3187d6050.herokuapp.com',
  server28: 'https://draxen-28-a7fbac732e93.herokuapp.com',
  server29: 'https://draxen-29-7321f81997fa.herokuapp.com',
  server30: 'https://draxen-30-efea82738e54.herokuapp.com',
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
