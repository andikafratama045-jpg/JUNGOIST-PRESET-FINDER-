
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Gunakan metode POST."
    });
  }

  const { url } = req.body || {};

  try {
    const parsed = new URL(url);

    if (!/(^|\.)tiktok\.com$/i.test(parsed.hostname)) {
      return res.status(400).json({
        message: "Link TikTok tidak valid."
      });
    }

    return res.status(200).json({
      results: [],
      message: "Server JUNGOIST aktif. Integrasi data TikTok belum dipasang."
    });
  } catch {
    return res.status(400).json({
      message: "URL tidak valid."
    });
  }
}
