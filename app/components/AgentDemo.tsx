"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// A small pretend AI agent for the Radar MCP card. It is a demo, not a real
// chat: a prompt types itself into the box, gets sent, and Radar answers.
// The three buttons each play a different prompt.

type DemoKey = "scan" | "explain" | "fix";

// One demo per thing the card says Radar MCP does: scan, explain, fix.
const demos: Record<
  DemoKey,
  { label: string; prompt: string; tool: string; reply: string[] }
> = {
  scan: {
    label: "Scan my page",
    prompt: "check localhost:3000 for accessibility issues",
    tool: "scanned localhost:3000",
    reply: [
      "Found 3 issues on this page.",
      "Images with no description. 4 places.",
      "Text too faint to read. 2 places.",
      "A button with no name. 1 place.",
    ],
  },
  explain: {
    label: "Explain an issue",
    prompt: "what does the faint text issue mean?",
    tool: "read the finding",
    reply: [
      "The text is too close in colour to its background.",
      "People with low vision may not be able to read it.",
      "It affects 2 places on this page.",
    ],
  },
  fix: {
    label: "Fix it",
    prompt: "fix the images with no description",
    tool: "scanned again after the fix",
    reply: [
      "Added a description to 4 images.",
      "Scanned again. 2 issues left.",
    ],
  },
};

const demoKeys = Object.keys(demos) as DemoKey[];

// Everything the demo shows at one moment.
type View = {
  key: DemoKey;
  typed: string; // what is in the box at the bottom
  ready: boolean; // the send button is lit
  pressed: boolean; // the send button is being pressed
  sent: boolean; // the prompt has moved up into the conversation
  radar: "hidden" | "working" | "done";
  lines: number; // how many lines of the answer are showing
};

const emptyView = (key: DemoKey): View => ({
  key,
  typed: "",
  ready: false,
  pressed: false,
  sent: false,
  radar: "hidden",
  lines: 0,
});

const finishedView = (key: DemoKey): View => ({
  ...emptyView(key),
  sent: true,
  radar: "done",
  lines: demos[key].reply.length,
});

// The pauses below are pacing for a made-up conversation. There is no real
// event to wait for, so these are plain timers.
const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// Adds a full stop unless the text already ends with one, or with ? or !.
const endSentence = (text: string) => (/[.?!]$/.test(text) ? text : `${text}.`);

const AgentDemo = () => {
  const [view, setView] = useState<View>(emptyView("scan"));
  const root = useRef<HTMLDivElement>(null);
  // Goes up on every play or send, so an older one knows it has been replaced.
  const run = useRef(0);
  // The demo whose prompt is in the box, for send() to answer.
  const current = useRef<DemoKey>("scan");

  // 1. The prompt types itself into the box, then waits for the visitor to
  //    press send. People who asked for less motion get it typed at once.
  const play = useCallback(async (key: DemoKey) => {
    const mine = ++run.current;
    const replaced = () => mine !== run.current;
    const demo = demos[key];
    current.current = key;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setView({ ...emptyView(key), typed: demo.prompt, ready: true });
      return;
    }

    setView(emptyView(key));
    await wait(300);

    for (let i = 1; i <= demo.prompt.length; i++) {
      if (replaced()) return;
      setView((v) => ({ ...v, typed: demo.prompt.slice(0, i) }));
      await wait(26);
    }
    if (replaced()) return;
    setView((v) => ({ ...v, ready: true }));
  }, []);

  // 2. The visitor pressed send: the prompt moves up into the conversation
  //    and Radar answers. Less motion: the finished answer shows at once.
  const send = useCallback(async () => {
    const mine = ++run.current;
    const replaced = () => mine !== run.current;
    const key = current.current;
    const demo = demos[key];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setView(finishedView(key));
      return;
    }

    setView((v) => ({ ...v, pressed: true }));
    await wait(130);
    if (replaced()) return;
    setView({ ...emptyView(key), sent: true });
    await wait(420);

    // 3. Radar works, then answers one line at a time.
    if (replaced()) return;
    setView((v) => ({ ...v, radar: "working" }));
    await wait(1250);
    if (replaced()) return;
    setView((v) => ({ ...v, radar: "done" }));
    for (let i = 1; i <= demo.reply.length; i++) {
      if (replaced()) return;
      setView((v) => ({ ...v, lines: i }));
      await wait(300);
    }
  }, []);

  // Stops whatever play is running.
  const stop = useCallback(() => {
    run.current++;
  }, []);

  // Play the first demo once, when the card scrolls into view.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const seen = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          seen.disconnect();
          play("scan");
        }
      },
      { threshold: 0.5 },
    );
    seen.observe(node);
    return () => {
      seen.disconnect();
      // Don't leave a play running after the page changes.
      stop();
    };
  }, [play, stop]);

  const demo = demos[view.key];
  // Send works once the prompt is fully typed, and only once per prompt.
  const canSend = view.ready && !view.pressed;
  const fade = "transition-opacity duration-300 motion-reduce:transition-none";
  // A small pop: grows past full size and settles back. The curve overshoots
  // (its second number, 1.56, is above 1), which is what makes it springy.
  const pop =
    "transition-[opacity,scale,translate] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none";

  return (
    <div
      ref={root}
      className="flex min-w-0 flex-col rounded-lg border border-(--color-line) bg-(--color-panel)"
    >
      {/* The moving parts are hidden from screen readers, which would read a
          typing animation one letter at a time. They get this sentence. */}
      <p className="sr-only">
        Demo. You ask your agent: {endSentence(demo.prompt)} Radar answers:{" "}
        {demo.reply.join(" ")}
      </p>

      <div
        aria-hidden="true"
        className="flex items-center gap-2 border-b border-(--color-line) px-4 py-2.5 text-sm font-semibold"
      >
        <span className="h-2 w-2 rounded-full bg-(--color-bg)" />
        Your AI agent
      </div>

      {/* A set height, so the card doesn't grow and shrink as lines appear. */}
      <div
        aria-hidden="true"
        className="flex min-h-[18.5rem] flex-col gap-3 p-4 md:min-h-[13.5rem]"
      >
        <p
          className={`max-w-[92%] origin-bottom-right self-end rounded-lg bg-(--color-bg) px-3 py-2 text-(--color-fg) ${pop} ${
            view.sent ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          {demo.prompt}
        </p>
        <div
          className={`flex flex-col gap-1 ${fade} ${
            view.radar === "hidden" ? "opacity-0" : "opacity-100"
          }`}
        >
          <p className="flex items-center gap-2 text-sm text-muted-light">
            <span className="font-semibold text-on-dark">Radar</span>
            {view.radar === "done" ? demo.tool : "working"}
            {view.radar === "working" && (
              <span className="flex gap-1">
                {[0, 150, 300].map((delay) => (
                  <span
                    key={delay}
                    style={{ animationDelay: `${delay}ms` }}
                    className="h-1 w-1 animate-pulse rounded-full bg-(--color-muted-light) motion-reduce:animate-none"
                  />
                ))}
              </span>
            )}
          </p>
          {demo.reply.map((line, index) => (
            <p
              key={line}
              className={`${pop} ${index === 0 ? "font-semibold" : ""} ${
                index < view.lines
                  ? "translate-y-0 opacity-100"
                  : "translate-y-1.5 opacity-0"
              }`}
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      <div
        role="group"
        aria-label="Play a demo prompt"
        className="flex flex-wrap gap-2 px-4 pb-3"
      >
        {demoKeys.map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view.key === key}
            onClick={() => play(key)}
            className={`cursor-pointer rounded-full border px-3.5 py-1 text-sm font-medium hover:border-(--color-bg) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-bg) ${
              view.key === key
                ? "border-(--color-bg)"
                : "border-(--color-muted-light)"
            }`}
          >
            {demos[key].label}
          </button>
        ))}
        {/* Pops in once a prompt is typed, pointing down at the send button.
            Screen readers skip it: the button's own name says what it does. */}
        <span
          aria-hidden="true"
          className={`ml-auto origin-right self-center text-sm font-medium text-muted-light ${pop} ${
            canSend ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          Press send ↓
        </span>
      </div>

      {/* Not aria-hidden as a whole any more: the send button inside is a
          real control. The typed text stays hidden, since the sr-only
          sentence above already says what the prompt is. */}
      <div className="mx-4 mb-4 flex min-h-12 items-center gap-2.5 rounded-lg border border-(--color-line) bg-footer py-2 pr-2 pl-3.5">
        <p
          aria-hidden="true"
          className="min-w-0 flex-1 overflow-hidden whitespace-nowrap"
        >
          {view.typed ? (
            <>
              {view.typed}
              {/* Pulses only while typing (under 5 seconds). Once the prompt
                  waits for send it holds still, so nothing blinks for longer
                  than 5 seconds (WCAG 2.2.2). */}
              <span
                className={`ml-px inline-block h-[1.1em] w-0.5 bg-(--color-bg) align-[-0.2em] motion-reduce:animate-none ${
                  view.ready ? "" : "animate-pulse"
                }`}
              />
            </>
          ) : (
            <span className="text-muted-light">Ask your agent</span>
          )}
        </p>
        {/* aria-disabled, not disabled: a disabled button drops keyboard
            focus to the page, and a keyboard user would lose their place
            right after sending. Clicks while it is off do nothing. */}
        <button
          type="button"
          aria-label="Send prompt"
          aria-disabled={!canSend}
          onClick={() => {
            if (canSend) send();
          }}
          className={`grid h-7 w-7 flex-none place-items-center rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-bg) motion-reduce:transition-none ${
            view.ready
              ? "cursor-pointer bg-(--color-bg) hover:scale-110"
              : "cursor-default bg-(--color-line)"
          } ${view.pressed ? "scale-90" : ""}`}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 fill-none stroke-(--color-fg) stroke-[2.4]"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default AgentDemo;
