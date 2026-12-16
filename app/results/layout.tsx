import type { Metadata } from "next";

// The results page is a client component, so its title lives here. Next's
// route announcer reads document.title on client navigation, so without this
// a screen reader user pressing Scan would hear "Radar" again, the same as
// the home page.
export const metadata: Metadata = {
  title: "Scan results | Radar",
};

const ResultsLayout = ({ children }: { children: React.ReactNode }) => children;

export default ResultsLayout;
