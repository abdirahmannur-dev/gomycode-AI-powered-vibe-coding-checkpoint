import { createFileRoute } from "@tanstack/react-router";

const TITLE = "Abdirahman Nur Ibrahim — Aspiring Frontend Developer";
const DESCRIPTION =
  "Portfolio of Abdirahman Nur Ibrahim, an aspiring frontend developer and future software engineer.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main
      className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground"
      style={{ backgroundImage: "var(--gradient-hero)" }}
    >
      <section className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 items-center justify-items-center gap-10 px-6 py-16 md:grid-cols-[auto_minmax(0,36rem)] md:justify-center md:justify-items-start md:gap-20 md:px-10">
        {/* Profile picture — initials stand in until the real photo is provided */}
        <div
          role="img"
          aria-label="Abdirahman Nur Ibrahim"
          className="flex aspect-square w-48 shrink-0 items-center justify-center rounded-full border-4 border-primary bg-card shadow-glow sm:w-56 md:w-[280px]"
        >
          <span className="font-display text-6xl font-semibold tracking-tight text-highlight md:text-7xl">
            AN
          </span>
        </div>

        <div className="min-w-0 max-w-xl text-center md:text-left">
          <p className="text-sm font-semibold tracking-[0.3em] text-highlight">HELLO, I'M</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Abdirahman Nur Ibrahim
          </h1>
          <p className="mt-5 font-display text-lg font-medium text-highlight sm:text-xl">
            Aspiring Frontend Developer <span className="text-primary">|</span> Future Software
            Engineer
          </p>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
            I'm passionate about technology and software development. I'm continuously learning how
            to build modern, responsive and user-friendly websites. My goal is to become a skilled
            software engineer and create digital solutions that make a difference.
          </p>
          <button
            type="button"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-cta transition duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring active:translate-y-0"
          >
            View My Projects
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>

      <p className="px-6 pb-8 text-center text-xs font-medium tracking-[0.4em] text-muted-foreground/70">
        DREAM. LEARN. BUILD. ACHIEVE.
      </p>
    </main>
  );
}
