export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metode tidak diizinkan" });
  }

  const { username, paket } = req.body;

  // Konfigurasi server rahasia
  const config = {
    egg: "15",
    nestid: "5",
    loc: "1",
    domain: "https://dthostingg.uchiha.tech",
    capikey: "ptlc_vAUFzB2a5oUbJuSjdqwXkVeCTiTuWcfayGg2A65RZh3"
  };

  const resources = {
    '1gb': { ram: 1125, disk: 1125, cpu: 40 },
    '2gb': { ram: 2125, disk: 2125, cpu: 60 },
    '3gb': { ram: 3125, disk: 3125, cpu: 80 },
    '4gb': { ram: 4125, disk: 4125, cpu: 100 },
    '5gb': { ram: 5125, disk: 5125, cpu: 120 },
    '10gb': { ram: 10125, disk: 10125, cpu: 220 },
    'unli': { ram: 0, disk: 0, cpu: 0 }
  };

  const { ram, disk, cpu } = resources[paket] || resources["1gb"];

  const data = {
    name: username,
    user: 1,
    egg: config.egg,
    docker_image: "ghcr.io/parkervcp/yolks:nodejs_18",
    startup: "npm start",
    environment: {},
    limits: { memory: ram, swap: 0, disk: disk, io: 500, cpu: cpu },
    feature_limits: { databases: 2, allocations: 1, backups: 2 },
    allocation: { default: config.loc }
  };

  try {
    const response = await fetch(`${config.domain}/api/application/servers`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${config.capikey}`,
        "Accept": "application/json"
      },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    if (!response.ok) throw result;

    return res.status(200).json(result);
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ error: err });
  }
            }
