
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Gunakan metode POST."
    });
  }

  try {
    const { url } = req.body || {};
    const video = new URL(url);

    if (!/(^|\.)tiktok\.com$/i.test(video.hostname)) {
      return res.status(400).json({
        message: "Link TikTok tidak valid."
      });
    }

    return res.status(200).json({
      results: [],
      message: "Link berhasil diperiksa. Sumber data caption dan komentar belum terhubung."
    });

  } catch {
    return res.status(400).json({
      message: "URL tidak valid."
    });
  }
}
