# THE WORLD — Sunday 29 November 2026 in one image

[![make.fun](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/phothan26/makefun-news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/phothan26/makefun-news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129)

One image that sums up the world's news of Sunday 29 November 2026, built
for [make.fun's news-image-20261129 bounty](https://make.fun/bounty/news-image-20261129)
($100 in USDC, 50 places paid).

## The six stories

1. **Kamchatka, Russia — The earth shook at 1:15 a.m.** A magnitude 6.7
   earthquake strikes 62 km from Yelizovo on the Kamchatka peninsula,
   188 km down on the Pacific Ring of Fire. No casualties are reported;
   the alert level stays green.
2. **London, UK — Pensions under attack.** Britain's pensions department
   confirms a deliberate cyberattack. State pension, Universal Credit and
   disability portals stay offline for a second day — but payments go out
   as normal.
3. **Balkh, Afghanistan — Her name, erased.** Taliban officials in Balkh
   order women's first names struck from official and medical records.
   Women are recorded as “Bibi” — and some as “goat” or “cow”.
4. **Tirana, Albania — Tear gas on Independence Day.** Thousands march in
   Tirana demanding PM Edi Rama resign. Police fire tear gas and water
   cannon; 19 people are hurt and three are detained.
5. **Gulf of Aden — Pirates seize a cargo ship.** Six gunmen board the
   Panama-flagged Marsa Virgo off Yemen. Her 19 crew hide in the ship's
   citadel — then take her back when the gunmen leave.
6. **Blue Nile, Sudan — Sudanese army retakes Samsour village** after
   clashes with the RSF — another front in a war now in its fourth year.

Footer (also in the image): Los Angeles shaken by a 5.0 quake off
Manhattan Beach; WWE wrestler Bronson Reed dies at 38; US growth revised
up to 4.3%; Kyrgyzstan's glaciers are vanishing.

The stories were chosen to avoid the day's most-covered headlines
(Spain's snap election, the Kunar school blast, Houthi missiles over
Riyadh, the Myanmar wedding strike, Trump/Putin, Taiwan,
Netanyahu/Eisenkot, the Sea Lion tribunal, France's recession, Black
Friday, Ukraine drones) and none of them were used by our own 21–28
November entries. Sources: USGS, Reuters, AP, El País, UKMTO — all
reported or confirmed live on 29 November 2026.

## How it works

The image is a broadsheet front page drawn flat with Pillow
(`draw.py`, DejaVu fonts only): a masthead, a full-width lead panel for
the Kamchatka quake, four illustrated cards, a Sudan strip and a footer
band. The AI judge has no news feed, so every story is stated on the
image itself.

It ships as `entry.png.b64` (the PNG base64-encoded so it travels as
plain text); `main.ts` decodes it, checks the PNG signature and IHDR
dimensions (1024×1024), writes `/output/entry.png`, then reads it back
and verifies the copy byte for byte.

Run it locally: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
