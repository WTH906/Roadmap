import { put, list } from '@vercel/blob';

const BLOB_PATH = 'roadmap-data.json';

export default async function handler(req, res) {
  // Simple token auth
  const token = process.env.ROADMAP_TOKEN;
  if (token) {
    const sent = req.headers['x-token'] || '';
    if (sent !== token) {
      return res.status(401).json({ error: 'Invalid token' });
    }
  }

  if (req.method === 'GET') {
    try {
      // List blobs to find our data file
      const { blobs } = await list({ prefix: BLOB_PATH });
      if (!blobs.length) {
        return res.status(200).json({ projects: [], activeTab: 0 });
      }
      // Fetch the blob content
      const response = await fetch(blobs[0].url);
      const data = await response.json();
      return res.status(200).json(data);
    } catch (e) {
      console.error('Read error:', e);
      return res.status(500).json({ error: 'Failed to read data' });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      await put(BLOB_PATH, JSON.stringify(body), {
        access: 'public',
        addRandomSuffix: false,
        contentType: 'application/json',
      });
      return res.status(200).json({ ok: true });
    } catch (e) {
      console.error('Write error:', e);
      return res.status(500).json({ error: 'Failed to save data' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
