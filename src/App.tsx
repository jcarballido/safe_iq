function App() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-neutral-950 text-neutral-100 antialiased">
      <header className="flex shrink-0 items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-2.5">
          {/* <span className="grid h-7 w-7 place-items-center rounded-md bg-lime-300 text-neutral-950">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </span> */}
          <div className={`aspect-square bg-[rgb(251,44,54)] min-w-12 sm:visible  `} />
          <span className="text-md sm:text-2xl font-semibold ">
            Safe_IQ
          </span>
        </a>

        {/* <div className="flex items-center gap-4 text-xs text-white/60 sm:text-sm">
          <span className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" />
            System online
          </span>
          <a
            href="#video"
            className="transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-300 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
          >
            Watch the feed
          </a>
        </div> */}
      </header>

      <section className="flex shrink-0 flex-col justify-center px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-10 font-display">
        <p className="grow flex flex-col sm:flex-row text-center justify-center pb-4 text-xs">
          FOR CUSTOMER SERVICE TEAMS AT A SAFE MANUFACTURER.
        </p>
        <h1 className="text-balance text-[clamp(1.6rem,3.4vw,3.25rem)] font-semibold leading-[1.05] tracking-tight text-white text-center ">
          Fragmented documentation, now{" "}
          <span className="underline decoration-red-500 underline-offset-4"> centralized </span>  
          {" "}and{" "}
          <span className="underline decoration-red-500 underline-offset-4">{" "}searchable.</span>
        </h1>
        <div className="mt-4 space-y-1 text-pretty text-[clamp(0.8rem,1.35vw,1.15rem)] leading-snug text-white/65 sm:mt-5 flex flex-col justify-center text-center sm:flex-row">
          <p>Reps spend less time searching and more time helping. </p>
          <p>Safe_IQ finds specs and answers technical questions mid-call.</p>
        </div>
      </section>

      <section
        id="video"
        className="min-h-0 flex-1 justify-center items-center  pb-8 px-4 sm:px-0"
      >
        <video
          className="h-full rounded-4xl mx-auto border border-gray-600 "
          src="/media/Safe_IQ_Demo.mp4"
          autoPlay
          muted
          loop
          controls
          playsInline
          preload="metadata"
          aria-label="A video demonstration of Safe_IQ's functionality."
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4 text-[10px] uppercase tracking-[0.22em] text-white/70 sm:px-8 sm:pb-5 lg:px-12">
          {/* <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" />
            Live feed
          </span> */}
          {/* <span className="hidden sm:inline">Edge inference · 24 fps</span> */}
        </div>
      </section>
    </div>
  )
}

export default App
