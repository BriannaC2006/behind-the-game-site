# Behind the Game

游戏之外，还有故事。

Website: https://briannac2006.github.io/behind-the-game-site/

This repository contains the approved static export of the existing Behind the Game website. It preserves the site's established design, navigation and column layouts. The current release publishes eight approved articles, including: **《纪念碑谷背后的艺术世界》** (17 references) and **《机械迷城》背后的艺术世界：当机器拥有灵魂** (12 references), plus **《往左一点》测评 · My Game Archive Vol.01** (5 official sources). The Machinarium article includes six genuine game scenes from Amanita Design’s official press kit (including its game cover image), three retained artwork/photographic references and the official Spotify soundtrack embed. Game images are recorded for this article’s editorial coverage, not as an open license; the original article URL and all references are retained. Its original five references are preserved and supplemented by seven supporting sources. Previously withdrawn sample content has not been republished; columns with no published items display their existing empty states.

The website includes Home, News, Features, Reviews, Media, Collections, article search, About and the full article reader. The authenticated CMS, unpublished drafts, editorial history, private research, accounts and databases remain local or in the separate private source repository.

## Media

See [MEDIA-CREDITS.md](MEDIA-CREDITS.md) and each image's on-page source and copyright disclosure. Official game press images are recorded for this site's editorial coverage of the depicted games; they are not marked as openly licensed and this basis does not extend to merchandise, audio/video rehosting or social-media derivatives. Artwork and photographic licenses retain their individual conditions. No AI redraws substitute for game screenshots or original artwork.

## Releases

- The public source of truth for this deployment is `site/` plus its SHA-256 allowlist in `release.json`.
- Validate using `node verify-static.mjs .`.
- Submit updates on separate branches through Pull Requests.
- After review, manually run **Verify and publish approved static release**. Pushes do not automatically deploy.
- Deploy only `site/`, never the source CMS checkout, its database or a private editorial archive.

## My Game Archive Vol.01

The approved A Little to the Left review uses a 3+ hour play record and a 8.3/10 equal-weight average of the five rated dimensions. Its reusable review template includes a short verdict, decision guide, four zoomable official screenshots, a six-axis radar in the cover information panel (Art 9, Music 8, Story N/A, Gameplay 8, Creativity 9, Difficulty design 7.5; N/A excluded from the average), and verified official/store links. No star conversion or current-price claim is inferred. The unknown Xiaohongshu original-post link is hidden. Other articles and navigation remain unchanged.

The original scoring-record disclosure is removed from the public reader. Dimension comments remain editable; the CMS recalculates the average when a score changes. The review remains Vol.01 at its existing URL.

## FRAMED · Interactive narrative and panel design

The approved feature [When Comic Panels Become Playable](https://briannac2006.github.io/behind-the-game-site/read/framed-interactive-narrative-design/) preserves all seven chapters and five original analysis diagrams from the supplied manuscript. It adds genuine original-game press images, seven checked references, a Spotify official soundtrack embed and a playable original storyboard demonstration with pointer drag, click-to-swap, keyboard access, playback, causal feedback and reset. The content is formally published in the private local CMS, exported through its existing approval allowlist, and linked to the existing FRAMED review without editing that review.

## Chinese and English editions

The magazine is available in [Chinese](https://briannac2006.github.io/behind-the-game-site/) and [English](https://briannac2006.github.io/behind-the-game-site/en/). All eight approved articles have reviewed English editions, including their captions, references and review information. The header language switch keeps the current page, article section and supported filters. Both editions use the established magazine design and the same article identifiers, sources and numerical ratings.

English revisions are stored and reviewed in the private local CMS, then exported as approved snapshots. The publication bundle contains both editions, their canonical/hreflang metadata and SHA-256 file allowlist. Unreviewed translation previews are rejected by the publication verifier. No translation drafts, CMS database, credentials or editorial review history are included here.
