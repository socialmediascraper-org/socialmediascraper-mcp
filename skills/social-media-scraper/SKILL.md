---
name: social-media-scraper
description: Extract real-time structured JSON data from 25+ social media platforms (TikTok, Instagram Reels, YouTube transcripts, X/Twitter, Meta Ad Library, LinkedIn, Reddit, Facebook) using 197+ endpoints via Social Media Scraper API & MCP.
---

# Social Media Scraper Skill

Use this skill whenever an AI agent needs live, structured public social media data without headless browsers or proxies.

## Supported Platforms (197+ Endpoints)
- **TikTok**: profiles, videos, comments, hashtags, trending feeds (`/api/v1/tiktok/profile`, `/api/v1/tiktok/videos`)
- **Instagram**: Reels, posts, profiles, follower counts, hashtags (`/api/v1/instagram/profile`, `/api/v1/instagram/reels`)
- **YouTube**: full transcripts, channels, video metadata, search (`/api/v1/youtube/transcript`, `/api/v1/youtube/channel`)
- **Meta Ad Library**: active competitor Facebook/Instagram ads & creatives (`/api/v1/facebook/ad-library/search`)
- **X / Twitter, LinkedIn, Reddit, Facebook, Pinterest, Threads** and 15+ more platforms.

## Setup
1. Get a pay-as-you-go API key at https://socialmediascraper.org
2. Connect via remote MCP (`https://socialmediascraper.org/mcp`) or local stdio (`npx -y socialmediascraper-mcp`).
3. Full OpenAPI 3.1 spec: https://socialmediascraper.org/openapi.json
