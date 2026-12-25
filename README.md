# Synter for Cline

Run, audit, and report on paid media across **30+ ad platforms** (Google Ads, Meta, LinkedIn, Microsoft Ads, Reddit, TikTok, X, Pinterest, Snap, Amazon Ads & DSP, Apple Ads, Walmart Connect, StackAdapt, Vibe CTV, SA360, DV360, Taboola, Demandbase, Impact, OpenAI Ads), plus **GA4, Search Console, PostHog, Mixpanel, HubSpot, Attio, Salesforce, and Shopify** directly from [Cline](https://cline.bot).

New campaigns start paused and every spend-affecting change waits for your explicit approval. Need strictly read-only analytics? Point Cline at `https://mcp.synterai.com/mcp/directory` (`tools:read` scope only).

## Install

**One step (plugin = MCP server + 33 skills):**

```bash
cline plugin install https://github.com/Synter-Media-AI/synter-cline
```

**Or install pieces separately:**

```bash
# Full approval-gated MCP server (browser OAuth 2.1 + PKCE, no API key)
cline mcp install synter --transport http https://mcp.synterai.com

# Strictly read-only marketing analytics MCP server
cline mcp install synter-analytics --transport http https://mcp.synterai.com/mcp/directory

# Install all 33 Synter skills
cline skill install Synter-Media-AI/synter-cline
```

Then sign in when Cline opens Synter in your browser, and connect your ad/analytics accounts at [synterai.com/settings/credentials](https://synterai.com/settings/credentials). Optionally copy [rules/synter.md](rules/synter.md) into `.clinerules/`.

AI agents installing this package can read [llms-install.md](llms-install.md).

## Links

[Website](https://synterai.com) · [Docs](https://synterai.com/docs/mcp) · [Privacy](https://synterai.com/privacy) · [Terms](https://synterai.com/terms) · [Security](SECURITY.md)
