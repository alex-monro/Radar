import AgentDemo from "./AgentDemo";
import StarField from "./StarField";

// The "coming soon" card for Radar MCP, shown under the scan form on the
// home page. The text is on the left. On the right, AgentDemo plays a short
// pretend conversation that shows what Radar MCP will do.
const McpTeaser = () => {
  return (
    <section
      aria-labelledby="mcp-teaser-heading"
      className="relative overflow-hidden rounded-lg bg-footer text-on-dark px-5 py-7 md:p-9"
    >
      <StarField id="mcp-teaser-stars" />
      <div className="relative z-10 flex flex-col gap-7 md:flex-row md:items-center md:gap-10">
        <div className="flex flex-col gap-3.5 md:flex-[0.85]">
          <h2
            id="mcp-teaser-heading"
            className="flex flex-wrap items-center gap-3 text-[1.625rem] leading-tight font-bold tracking-tight md:text-3xl"
          >
            Radar MCP
            <span className="rounded-full bg-(--color-bg) px-2.5 py-0.5 text-sm font-semibold tracking-normal text-(--color-fg)">
              Coming soon
            </span>
          </h2>
          <p className="text-lg">
            An accessibility assistant inside your AI agent. Custom tools from
            the Gravity team that scan your page, explain what is wrong and help
            you fix it.
          </p>
        </div>
        <div className="min-w-0 md:flex-[1.15]">
          <AgentDemo />
        </div>
      </div>
    </section>
  );
};

export default McpTeaser;
