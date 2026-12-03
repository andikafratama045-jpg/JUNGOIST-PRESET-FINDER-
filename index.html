
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Gunakan metode POST."
    });
  }

  try {
    const { text = "" } = req.body || {};

    const urls = text.match(/https?:\/\/[^\s"'<>]+/gi) || [];

    const uniqueLinks = [...new Set(urls)]
      .map(url => url.replace(/[.,!?)]*$/, ""))
      .filter(url =>
        /capcut\.com|vt\.tiktok\.com|tiktok\.com/i.test(url)
      );

    const results = uniqueLinks.map(url => ({
      url,
      source: "Preset link"
    }));

    return res.status(200).json({
      results,
      count: results.length,
      message: results.length
        ? "Link berhasil ditemukan."
        : "Belum ada link preset yang ditemukan."
    });

  } catch {
    return res.status(500).json({
      message: "Terjadi kesalahan server."
    });
  }
}
