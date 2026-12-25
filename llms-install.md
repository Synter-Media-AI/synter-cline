# Installing Synter in Cline (Agent Instructions)

1. Install the plugin (registers the remote Streamable HTTP MCP server + 33 skills):
   ```bash
   cline plugin install https://github.com/Synter-Media-AI/synter-cline
   ```
   Or install the MCP server alone:
   ```bash
   cline mcp install synter --transport http https://mcp.synterai.com
   ```
   For strictly read-only analytics:
   ```bash
   cline mcp install synter-analytics --transport http https://mcp.synterai.com/mcp/directory
   ```
2. Complete browser OAuth sign-in when Cline opens Synter's authorization page.
3. Connect ad accounts, GA4, Search Console, PostHog, Mixpanel, or CRMs at https://synterai.com/settings/credentials.
4. Optionally copy `rules/synter.md` into `.clinerules/synter.md`.
