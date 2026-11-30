# Behind the Game · Public static site

游戏之外，还有故事。

This public repository is reserved for approved static website releases. The source application, local CMS, private drafts, revision archive, research notes, credentials and databases remain in a separate private repository.

## Current state

GitHub Pages uses GitHub Actions. The first release is a brand introduction page. It includes no articles, game screenshots or third-party artwork. Article publication remains subject to editorial approval and verified media rights.

## Release process

1. Review and publish the intended article revision in the local CMS. Verify sources and record the right to use every image.
2. Export for exactly `https://briannac2006.github.io/behind-the-game-site/`.
3. Transfer only the validated `site/` and `release.json` from the release package. Keep private CMS data and content archives out of this repository.
4. Submit release updates on a separate branch through a Pull Request. Validate with `node verify-static.mjs .` before review.
5. After approval, manually run **Verify and publish approved static release**. A push does not automatically deploy. Missing or invalid release files fail before upload.

The public website is distinct from the repository. Enabling Pages does not mean an article has been published or a website release deployed.
