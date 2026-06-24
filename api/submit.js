export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { nombre, mail, telefono } = req.body;

  if (!nombre || !mail || !telefono) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  try {
    const response = await fetch(
      'https://n8n.cuchraln8n.xyz/webhook/formulario%20%20g4',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.N8N_API_KEY,
        },
        body: JSON.stringify({ nombre, mail, telefono }),
      }
    );

    const data = await response.json();
    return res.status(200).json(data);

  } catch (error) {
    return res.status(500).json({ error: 'Error al conectar con n8n' });
  }
}
