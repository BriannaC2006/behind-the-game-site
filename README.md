# Behind the Game

游戏之外，还有故事。

Website: https://briannac2006.github.io/behind-the-game-site/

This repository contains the approved static export of the existing Behind the Game website. It preserves the site's established design, navigation and column layouts. The current release publishes two approved research articles: **《纪念碑谷背后的艺术世界》** (17 references) and **《机械迷城》背后的艺术世界：当机器拥有灵魂** (12 references). The Machinarium article includes six genuine game scenes from Amanita Design’s official press kit (including its game cover image), three retained artwork/photographic references and the official Spotify soundtrack embed. Game images are recorded for this article’s editorial coverage, not as an open license; the original article URL and all references are retained. Its original five references are preserved and supplemented by seven supporting sources. Previously withdrawn sample content has not been republished; columns with no published items display their existing empty states.

The website includes Home, News, Features, Reviews, Media, Collections, article search, About and the full article reader. The authenticated CMS, unpublished drafts, editorial history, private research, accounts and databases remain local or in the separate private source repository.

## Media

See [MEDIA-CREDITS.md](MEDIA-CREDITS.md) and each image's on-page source and copyright disclosure. Official game press images are recorded for this site's editorial coverage of the depicted games; they are not marked as openly licensed and this basis does not extend to merchandise, audio/video rehosting or social-media derivatives. Artwork and photographic licenses retain their individual conditions. No AI redraws substitute for game screenshots or original artwork.

## Releases

- The public source of truth for this deployment is `site/` plus its SHA-256 allowlist in `release.json`.
- Validate using `node verify-static.mjs .`.
- Submit updates on separate branches through Pull Requests.
- After review, manually run **Verify and publish approved static release**. Pushes do not automatically deploy.
- Deploy only `site/`, never the source CMS checkout, its database or a private editorial archive.
