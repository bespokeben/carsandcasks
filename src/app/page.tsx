import { fetchWhiskyData } from '@/lib/sheets';
import Header from '@/components/Header';
import WhiskyMenu from '@/components/WhiskyMenu';

// Use dynamic rendering to fetch fresh data from Google Sheets
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const whiskies = await fetchWhiskyData();

  return (
    <main className="min-h-screen">
      <Header />
      <WhiskyMenu whiskies={whiskies} />

      {/* Footer */}
      <footer className="bg-oak-950 text-oak-400 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm">
              &copy; {new Date().getFullYear()} Cars & Casks. All rights reserved.
            </p>
            <p className="text-sm flex items-center gap-2">
              <span>Data powered by</span>
              <a
                href="https://www.whiskybase.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-whisky-400 hover:text-whisky-300 transition-colors"
              >
                WhiskyBase
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
