'use client';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-oak-950 via-oak-900 to-oak-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center">
          {/* Logo / Title */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-3">
            <span className="text-whisky-400">Cars</span>
            <span className="text-whisky-200 mx-2">&</span>
            <span className="text-whisky-400">Casks</span>
          </h1>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 my-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-whisky-500" />
            <svg
              className="w-6 h-6 text-whisky-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-whisky-500" />
          </div>

          {/* Tagline */}
          <p className="text-oak-300 text-lg sm:text-xl font-light tracking-wide">
            Curated Whisky Collection
          </p>

          {/* Subtitle */}
          <p className="mt-4 text-oak-400 text-sm max-w-2xl mx-auto">
            Explore our carefully curated selection of rare and exceptional whiskies
            from Japan, Scotland, Ireland, and beyond.
          </p>
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="h-1 bg-gradient-to-r from-whisky-800 via-whisky-500 to-whisky-800" />
    </header>
  );
}
