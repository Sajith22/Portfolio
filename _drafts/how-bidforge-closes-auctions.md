---
# ── How to publish this post ──
# 1. Edit the text below so it's in your own words. The code sample is a
#    sketch, not copied from your repo: swap in your real cron job code.
# 2. Move this file to _posts/ and rename it to YYYY-MM-DD-slug.md,
#    e.g. _posts/2026-12-10-how-bidforge-closes-auctions.md
# 3. Commit and push. GitHub Pages rebuilds the site in about a minute.
title: "How BidForge closes auctions on the server's clock"
description: "Why BidForge's NestJS API, not the Flutter app, decides when an auction ends, and how a cron job picks the winner and sends a push notification."
tags: [NestJS, Firebase, Architecture]
# Optional: a 1200×630 image for link previews on LinkedIn and X
# image: /assets/blog/bidforge-cover.png
---

BidForge is a real-time auction platform made of three apps: a Flutter app where customers bid, a React dashboard where admins manage products, and a NestJS API between them. This post explains one design decision: **the server, not the client, decides when an auction ends.**

## The problem

If the app on a phone decided when an auction closed, the result would depend on that phone's clock and on the client being honest. Neither is safe.

## The approach

A scheduled job in the NestJS API runs every minute, finds auctions whose end time has passed, picks the highest bid, and notifies the winner:

```ts
@Cron(CronExpression.EVERY_MINUTE)
async closeExpiredAuctions() {
  const expired = await this.auctions.findExpired(new Date());
  for (const auction of expired) {
    const winner = await this.bids.highestFor(auction.id);
    await this.auctions.close(auction.id, winner);
    if (winner) await this.notifications.sendWinMessage(winner);
  }
}
```

## What I learned

- Keep anything that decides money or a winner on the server.
- ...

---

*The code is on GitHub: [bidforge-admin-api](https://github.com/Sajith22/bidforge-admin-api).*
