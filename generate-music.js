export const config = { maxDuration: 300 };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const code = req.headers["x-studio-code"];
  if (!process.env.STUDIO_ACCESS_CODE || code !== process.env.STUDIO_ACCESS_CODE) {
    return res.status(401).json({ error: "Studio access code is incorrect." });
  }
  if (!process.env.ELEVENLABS_API_KEY) return res.status(503).json({ error: "ELEVENLABS_API_KEY is not configured on Vercel." });

  const { prompt, instrumental } = req.body || {};
  if (typeof prompt !== "string" || prompt.trim().length < 20 || prompt.length > 4000) {
    return res.status(400).json({ error: "Music prompt must be between 20 and 4,000 characters." });
  }

  try {
    const response = await fetch("https://api.elevenlabs.io/v1/music?output_format=mp3_48000_192", {
      method: "POST",
      headers: {
        "xi-api-key": process.env.ELEVENLABS_API_KEY,
        "Content-Type": "application/json",
        "Accept": "audio/mpeg"
      },
      body: JSON.stringify({
        prompt: prompt.trim(),
        model_id: "music_v2_5",
        music_length_ms: 120000,
        force_instrumental: Boolean(instrumental)
      })
    });
    if (!response.ok) {
      const detail = await response.text();
      return res.status(response.status).json({ error: detail.slice(0, 700) || "Music generation failed." });
    }
    const audio = Buffer.from(await response.arrayBuffer());
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Disposition", 'attachment; filename="shavis-ai-gospel-generation.mp3"');
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).send(audio);
  } catch (error) {
    return res.status(500).json({ error: "Could not reach the music generation service. Please try again." });
  }
}
