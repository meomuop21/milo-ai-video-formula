# Best AI Video Formula for Animation

Entry for make.fun bounty **"Best AI Video Formula for Animation"** ($2):
https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804

A short, repeatable formula for making AI animation videos for the sample story
**"Milo the Orange Cat and the Rain Lantern"** — 962 characters, under the
1,000-character limit. Same character lock, sound lock and look lock every scene,
so the formula works scene after scene without drifting.

## The formula

See `formula.txt`. Structure: `[CHARACTER] + [ACTION] + [PLACE] + [LIGHT] +
[CAMERA] + [STYLE] + [SOUND]` — same order every scene, with locked character
(Milo = small orange tabby, big green eyes, blue knitted scarf, seed 42),
locked sound (one warm voice, rain −18dB, piano 72bpm, same meow clip) and
locked look (9:16, 24fps, Pixar-style 3D, soft warm light).

## Verify

```sh
node main.ts   # checks 1-1000 chars and required locks, writes out/formula.txt
```

## Contents

- `main.ts` — entry program (Node 22+), validates and writes `out/`
- `formula.txt` — the formula (962 characters)
- `transcripts/` — session records of the work that wrote this entry

## License

MIT — see `LICENSE`.
