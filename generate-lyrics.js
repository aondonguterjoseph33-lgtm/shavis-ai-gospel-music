export const config = { maxDuration: 60 };

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const code = req.headers["x-studio-code"];
  if (!process.env.STUDIO_ACCESS_CODE || code !== process.env.STUDIO_ACCESS_CODE) {
    return res.status(401).json({ error: "Studio access code is incorrect." });
  }
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: "OPENAI_API_KEY is not configured on Vercel." });

  const { theme, language, style, voice, mood, tempo, scripture } = req.body || {};
  if (typeof theme !== "string" || theme.trim().length < 8 || theme.length > 1200) {
    return res.status(400).json({ error: "Please provide a song idea between 8 and 1,200 characters." });
  }

  const instructions = `You are the songwriting assistant for SHAVIS AI GOSPEL MUSIC.
Write original Christian gospel lyrics based on the user's theme. Be biblically respectful, emotionally sincere, memorable, and suitable for singing.
Use clear section labels: [INTRO], [VERSE 1], [PRE-CHORUS], [CHORUS], [VERSE 2], [BRIDGE], [FINAL CHORUS], [OUTRO].
Create a strong hook and avoid filler, repetitive clichés, invented Bible quotations, or copying existing songs.
Do not claim the lyrics are guaranteed unique. If a scripture reference is supplied, use its general theme accurately and do not invent a quotation.`;

  const input = [
    `Song theme: ${theme.trim()}`,
    `Language: ${String(language || "English").slice(0, 80)}`,
    `Style: ${String(style || "Contemporary Nigerian Christian Gospel").slice(0, 120)}`,
    `Vocal direction: ${String(voice || "Emotional lead with gospel choir").slice(0, 120)}`,
    `Mood: ${String(mood || "Spiritual, emotional and hopeful").slice(0, 160)}`,
    `Tempo: ${String(tempo || "76 BPM").slice(0, 80)}`,
    `Scripture inspiration: ${String(scripture || "None supplied").slice(0, 120)}`,
    "Return a suitable song title first, then complete lyrics. Do not include analysis."
  ].join("\n");

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6.2-sol",
        instructions,
        input,
        max_output_tokens: 2600
      })
    });
    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data.error?.message || "Lyrics generation failed." });
    const text = data.output_text || "";
    if (!text) return res.status(502).json({ error: "The AI returned no lyrics. Please try again." });
    return res.status(200).json({ lyrics: text });
  } catch (error) {
    return res.status(500).json({ error: "Could not reach the lyrics service. Please try again." });
  }
}
