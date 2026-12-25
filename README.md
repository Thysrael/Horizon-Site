# Horizon Site

> After building [Horizon](https://github.com/Thysrael/Horizon), I found myself reflecting on a key question: What sets Horizon apart from the sea of **AI-powered** news aggregators?
>
> The answer lies in being **human-driven**.
>
> I believe the soul of a great news experience is the human touch. We all have our own unique tastes and go-to sources that define how we see the world.
>
> While Horizon already allows users to customize their feeds and engage with community discussions, I realized there was still a missing link: there was no simple way for people to actually share their curated news sources with others.
>
> That’s why I built this site to bridge that gap and celebrate personal curation.

## Getting Started

Clone the repository and initialize the Horizon submodule before running the site:

```bash
git clone https://github.com/Thysrael/Horizon-Site.git
cd Horizon-Site
git submodule update --init --recursive
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Documentation Sources

Edit product guides in [Horizon](https://github.com/Thysrael/Horizon/tree/main/docs). The site renders Markdown from the pinned `external/horizon/docs` submodule at `/docs/<slug>`. Keep only site-specific instructions, the directory API, and the About page in `content/`. The site's Quick Start links to the [installation instructions](https://github.com/Thysrael/Horizon#quick-start) instead of copying them.

[Sync Horizon docs](https://github.com/Thysrael/Horizon-Site/actions/workflows/sync-horizon-docs.yml) checks Horizon's `main` branch daily at 01:37 UTC and can also run manually. Changes to `docs/*.md` (except the Pages homepage `index.md`) trigger a production build. If it passes, the workflow opens or updates one pull request for the tested revision. Review and merge it to publish the guides. No product files are copied into this repository.

To preview the latest product guides locally:

```bash
git submodule update --init --remote external/horizon
yarn build
```

Run `git submodule update --init external/horizon` to return to the revision pinned by the site.

## Commands

Use the following command to start the server after dependencies are installed:

```bash
yarn dev
```

Use the following command to migrate scheme when it changes:

```bash
npx prisma migrate dev --name <migrate_name>
```

Use the following command to edit database manually:

```bash
npx prisma studio
```
