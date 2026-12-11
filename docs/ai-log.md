# AI log

I used an AI coding assistant (Claude Code, in VS Code) during the capstone. This log records what I asked for, what I kept or changed, and how I checked its work.

## 1. Exploring the API 

- **What I asked:** to explore the Toolshop API documentation and try the search, filter and sort parameters.
- **What it gave me:** a list of behaviours, such as search ignoring case, the price range including both edges, and `/products/search` ignoring sort and price range.
- **What I kept:** the surprising findings, which became risks in my plan: search combined with filters, and parent categories.
- **How I checked it:** I ran the same calls myself. Hand Tools returned 1 product while its sub-category Pliers alone returned 5.

## 2. Reviewing my test plan for gaps 

- **What I asked:** to review my draft plan for missing scenarios, weak sources, missing negative or boundary cases, and vague release criteria.
- **What I kept:**
  - Changing "the API response" to real sources.
  - New scenarios for an empty search (S14), a price just outside the range (S15) and more than one category (S16).
- **What I rejected, and why:**
  - Testing on other browsers: there wasn't enough time, so I named it as a risk instead.
  - Security tests such as SQL injection: they're not in the brief, and not appropriate against a shared live site.
- **How I checked it:** I went through every scenario's source column myself, against the brief and my assumptions.

## What I learned about using AI

- AI is fast at exploring and reviewing, but its suggestions still need checking. In my plan review, I rejected two of them because they didn't fit the brief or the time I had.
- I always ran its code myself, checked its claims against the real site or API, and made the decisions on what counts as a defect and what to recommend.
