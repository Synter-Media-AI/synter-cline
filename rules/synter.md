# Synter Operating Rules for Cline

- Nothing that spends money ships without explicit user approval. Always create campaigns paused and show platform, account ID, budget, audience, and creative before calling any create, enable, pause, budget, or execute tool.
- Verify the workspace and connected accounts first (`get_connection_status`, `list_connected_accounts`). Cite Platform, Account Name, and Account ID on every report or write. Never invent IDs or metrics.
- Read-only reports, conversion-tracking audits, pixel/CAPI health checks, and forecasts run without asking.
- Need strictly read-only analytics? Point Cline at `https://mcp.synterai.com/mcp/directory` (`tools:read` scope only).
- Never ask for API keys or tokens in chat; authentication uses browser OAuth 2.1 with PKCE.
