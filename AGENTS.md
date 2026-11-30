# Public release repository

This repository contains public static release files only. Do not copy the source CMS checkout, content-archive, draft or historical editorial documents, accounts, tokens, private research, SQLite/WAL files or backups here.

Use a separate `codex/` branch and Pull Request for changes after initial setup. Do not change the private source repository visibility. Preserve the manual deploy trigger and artifact validation; never add automatic publishing on push.

Only transfer releases exported from human-reviewed and formally published CMS snapshots. Image authenticity is not a reuse license. Pending rights must block release, not be relabelled as granted.

Validate `node verify-static.mjs .` before publishing. Only the `site/` directory may be uploaded to Pages. A missing release must fail. Do not fabricate placeholder articles or claim an undeployed site is online.
