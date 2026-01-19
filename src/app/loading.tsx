export default function Loading() {
  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center">
      <div className="text-center">
        {/* Animated whisky glass */}
        <div className="relative w-24 h-24 mx-auto mb-6">
          <svg
            className="w-24 h-24 text-whisky-600 animate-pulse"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
          {/* Liquid animation */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-10 h-6 bg-whisky-400 rounded-b-lg opacity-60 animate-pulse" />
        </div>

        <h2 className="font-serif text-2xl font-semibold text-stone-900 mb-2">
          Loading Collection
        </h2>
        <p className="text-stone-500">
          Preparing your whisky experience...
        </p>

        {/* Loading dots */}
        <div className="flex justify-center gap-2 mt-4">
          <div
            className="w-2 h-2 bg-whisky-500 rounded-full animate-bounce"
            style={{ animationDelay: '0ms' }}
          />
          <div
            className="w-2 h-2 bg-whisky-500 rounded-full animate-bounce"
            style={{ animationDelay: '150ms' }}
          />
          <div
            className="w-2 h-2 bg-whisky-500 rounded-full animate-bounce"
            style={{ animationDelay: '300ms' }}
          />
        </div>
      </div>
    </div>
  );
}
