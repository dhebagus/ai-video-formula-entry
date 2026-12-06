# Best AI Video Formula for Animation — Lock Character, Sound & Quality

Entry for make.fun competition
`u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804` ($2, deadline
7 Dec 2026 23:30 WIB).

`main.ts` (Node 22) writes a compact, repeatable AI-animation formula to
`/output/entry.txt`: a prompt template, a step-by-step workflow, the tool
chain with exact settings, and how character (character sheet + fixed seed
4177 + reference image), sound (one ElevenLabs voice per character, rain
foley, piano 72 BPM) and quality (9:16 1080x1920, 24fps, Pixar-style 3D,
soft warm light) are locked across every scene — applied scene by scene to
"Milo the Orange Cat and the Rain Lantern".

The output is deterministic (same bytes on every run) and passes the
competition gate (UTF-8 text, 1–1000 characters, not only whitespace).
