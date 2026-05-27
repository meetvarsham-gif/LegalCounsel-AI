export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const { session_id = '', user_id = '' } = req.query;
    const response = await fetch(
      `https://pushkar201.app.n8n.cloud/webhook/legal-session-messages?session_id=${encodeURIComponent(session_id)}&user_id=${encodeURIComponent(user_id)}`
    );
    const data = await response.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
