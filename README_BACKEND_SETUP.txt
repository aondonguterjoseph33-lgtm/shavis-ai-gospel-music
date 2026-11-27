SHAVIS AI GOSPEL MUSIC — V3 AI BACKEND STARTER

WHAT THIS VERSION ADDS
- /api/generate-lyrics: server-side OpenAI Responses API call for original gospel lyrics.
- /api/generate-music: server-side ElevenLabs Music API call (music_v2_5) returning an MP3.
- Composer UI now has buttons for real lyric and audio generation.
- Provider API keys remain on the server, not in the public HTML.

IMPORTANT
1. These functions require Vercel hosting. They will not work by opening index.html directly from your phone.
2. Add OPENAI_API_KEY, ELEVENLABS_API_KEY, OPENAI_MODEL, and STUDIO_ACCESS_CODE under Vercel Project > Settings > Environment Variables.
3. Redeploy after setting/changing environment variables.
4. Open the deployed site, go to AI Composer, enter your private STUDIO_ACCESS_CODE, write a theme, build the brief, then generate lyrics or audio.
5. OpenAI API and ElevenLabs API are separate services and may incur usage charges. Eleven Music API is available to paid subscribers. Check provider pricing before enabling public access.
6. This starter uses a shared studio passphrase, not full user accounts. Do not expose the passphrase to fans. Before public launch, add proper admin authentication, usage limits, abuse protection and billing controls.
7. Generated audio is currently returned to the browser for listening/downloading. It is not automatically stored in the public music library yet. The next backend step is Supabase database + storage + secure admin publishing.

SECURITY
- Never send API keys in chat.
- Never paste API keys into index.html.
- Never commit .env files containing real secrets to a public repository.
