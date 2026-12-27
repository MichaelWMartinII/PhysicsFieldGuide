import type { Metadata } from 'next';
import 'katex/dist/katex.min.css';
import '@fontsource-variable/national-park';
import '@fontsource-variable/source-serif-4';
import '@fontsource-variable/source-serif-4/wght-italic.css';
import './globals.css';
import CurriculumNav from '@/components/CurriculumNav';
import AISidebar from '@/components/AISidebar';
import ChapterFrame from '@/components/ChapterFrame';
import { themeScript } from '@/lib/theme';
import SearchShortcut from '@/components/SearchShortcut';
import Signature from '@/components/Signature';
import { ChapterFieldNote, ChapterNavigation } from '@/components/textbook';

export const metadata: Metadata = {
  title: 'Physics: A Field Guide',
  description: 'An interactive physics textbook with simulations, worked examples, and field notes from the history of discovery.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="h-full flex overflow-hidden" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <CurriculumNav />
        <main className="flex-1 overflow-y-auto min-w-0">
          <ChapterFrame>{children}</ChapterFrame>
          <ChapterFieldNote />
          <ChapterNavigation />
          <Signature />
        </main>
        <AISidebar />
        <SearchShortcut />
      </body>
    </html>
  );
}
