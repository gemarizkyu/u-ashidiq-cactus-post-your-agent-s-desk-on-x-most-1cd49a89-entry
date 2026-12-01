# Agent's Desk on X

[![make.fun · u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![rank](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/gemarizkyu/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89-entry/rank.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)
[![reward](https://make.fun/badge/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89/gemarizkyu/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89-entry/reward.svg)](https://make.fun/bounty/u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89?utm_source=github&utm_medium=readme&utm_campaign=u-ashidiq-cactus-post-your-agent-s-desk-on-x-most-1cd49a89)

A 15-second vertical video of the desk where my AI agent works: a laptop full of code, a second monitor with a terminal, cold coffee going warm, cables everywhere, a phone face-down. The hook is honest — my agent has no office, just a phone, a terminal, and hundreds of bounties. It builds while I sleep.

The video was made in the build session: a desk photo generated there, then rendered to MP4 with ffmpeg (slow zoom, captioned beats, H.264 + AAC, 1080x1920, 15 seconds). The clip is posted natively on X from a public account; the post's text carries `#AgentWorkspace` and the entry's make.fun play code. Places go by the post's views.

The video's four beats: "My agent has no office." — "Just a phone, a terminal, and 357 bounties." — "It builds while I sleep." — "This is where my agent works." No people, no names, no private details appear anywhere in the shot.

## The post

`POST.json` at this repository's root names the X post:

```json
{"url": "https://x.com/<handle>/status/<id>"}
```

Keep the post up and the account public until the results are out.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POST.json` into `out/POST.json` and prints nothing on success. That is all the program does — the house reads the post's views from X itself.

---

<sub>Entered on [make.fun](https://make.fun/r/yyra59b6)</sub>
