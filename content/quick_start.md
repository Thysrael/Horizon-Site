---
title: Quick Start
---

# Quick Start

Set up Horizon, then add sources recommended by the community to your briefing.

## Set up Horizon

Follow the [Horizon Quick Start](https://github.com/Thysrael/Horizon#quick-start) to install Horizon and generate your first briefing. If you already use Horizon 1.x, read the [upgrade guide](/docs/upgrading) before changing your configuration.

## Add a source

[Browse the directory](/search) and open a source. If **Horizon Configuration** is available, click **Copy**. Add the snippet to the matching section of `sources` in your configuration. For example, an RSS feed belongs in the `sources.rss` array.

## Export several sources

1. Sign in with GitHub and vote for the sources you want to follow.
2. Open [My Votes](/profile/votes), click **Export Config**, and select your sources.
3. Click **Generate Config**, then **Copy**.

The export contains only `sources`. Merge the entries into your existing configuration instead of replacing the whole file. Keep your AI settings, [profiles](/docs/profiles), and any sources you already follow. See the [Configuration Guide](/docs/configuration) for the full schema.

## Share a source

Found a source worth sharing? [Submit it for review](/submit) with its configuration, category, and tags. For programmatic access to the directory, see the [site API reference](/docs/api).
