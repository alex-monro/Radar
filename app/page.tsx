import { Suspense } from "react";
import Image from "next/image";
import ScanForm from "./components/ScanForm";
import McpTeaser from "./components/McpTeaser";

const Page = () => {
  return (
    <>
      <div className="min-h-[calc(100svh-5.5rem)] flex flex-col items-center">
        <div className="flex-1 w-full flex flex-col items-center justify-center">
          <div className="w-full max-w-4xl flex flex-col gap-6 -mt-8 md:-mt-16">
            <div className="flex items-center justify-center gap-3 md:gap-4">
              <h1 className="font-bold tracking-tight text-5xl md:text-6xl">
                RADAR
              </h1>
              <Image
                src="/FP_Satellite_icon.webp"
                alt=""
                aria-hidden="true"
                width={48}
                height={48}
                className="h-10 w-10 md:h-12 md:w-12 -rotate-[90deg] -scale-x-100"
              />
            </div>
            <p className="text-xl md:text-2xl text-center">
              Find accessibility issues. Understand them. Fix them
            </p>
            <Suspense fallback={null}>
              <ScanForm />
            </Suspense>
  
            <ul className="hidden md:flex items-center justify-center gap-8 text-muted">
              <li>Plain-English explanations</li>
              <li>Visual highlights</li>
              <li>An AI-ready fix prompt</li>
            </ul>
          </div>
        </div>

        {/* The pointer to the Radar MCP section below the fold. The star
            twinkles three times on load, under 5 seconds, so it needs no
            pause button (WCAG 2.2.2). Reduced motion: it stays still. */}
        <div className="fade-on-scroll mb-6 flex flex-col items-center gap-4">
          <p className="inline-flex animate-[pop_550ms_cubic-bezier(0.34,1.56,0.64,1)_both] items-center gap-2 rounded-full bg-footer px-4 py-1.5 text-sm font-semibold text-on-dark motion-reduce:animate-none">
            <span
              aria-hidden="true"
              className="inline-block animate-[twinkle_1.6s_ease-in-out_3] motion-reduce:animate-none"
            >
              ✦
            </span>
            Radar MCP is coming soon!
          </p>
          {/* The arrow nudges down three times on load (under 5 seconds,
              so no pause button is needed) and again on hover. */}
          <a
            href="#radar-mcp"
            className="group flex flex-col items-center gap-1.5 rounded-md px-3 py-1 text-lg font-bold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-fg)"
          >
            Learn more<span className="sr-only"> about Radar MCP</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8 animate-[nudge_1.6s_ease-in-out_3] transition-transform group-hover:translate-y-1.5 motion-reduce:animate-none motion-reduce:transition-none"
            >
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </div>
      </div>
      {/* Radar MCP gets a screen of its own. The nav is sticky and about
          5.5rem tall: scroll-mt keeps it from covering the card after the
          hero link jumps here, and the min height fills the rest. */}
      <div
        id="radar-mcp"
        className="scroll-mt-[5.5rem] min-h-[calc(100svh-5.5rem)] flex items-center py-12"
      >
        <div className="reveal-on-scroll mx-auto w-full max-w-6xl">
          <McpTeaser />
        </div>
      </div>
    </>
  );
};

export default Page;
