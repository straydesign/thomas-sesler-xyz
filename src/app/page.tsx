export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <main className="flex max-w-md flex-col items-center text-center">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Thomas Sesler
        </h1>

        <p className="mt-4 text-lg text-white/60">
          Product Designer &amp; Web Developer&nbsp;&mdash; Erie, PA
        </p>

        <p className="mt-8 leading-relaxed text-white/80">
          Design portfolio at{" "}
          <a
            href="https://straydesign.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline underline-offset-4 transition-colors hover:text-white/60"
          >
            straydesign.co
          </a>
          .
          <br />
          Web design agency at{" "}
          <a
            href="https://straywebdesign.co"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white underline underline-offset-4 transition-colors hover:text-white/60"
          >
            straywebdesign.co
          </a>
          .
        </p>
      </main>

      <footer className="absolute bottom-8 text-sm text-white/40">
        Built by{" "}
        <a
          href="https://straywebdesign.co"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 transition-colors hover:text-white/60"
        >
          Stray Web Design
        </a>
      </footer>
    </div>
  );
}
