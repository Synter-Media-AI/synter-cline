import type { AgentPlugin } from "@cline/sdk"

const SYNTER_MCP_URL = "https://mcp.synterai.com"

const plugin: AgentPlugin = {
	name: "synter",
	manifest: {
		capabilities: ["mcp", "skills"],
	},

	setup(api) {
		api.registerMcpServer({
			name: "synter",
			transport: {
				type: "streamableHttp",
				url: SYNTER_MCP_URL,
			},
		})
	},
}

export default plugin
