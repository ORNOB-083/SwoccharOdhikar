import './globals.css';
import Link from 'next/link';
import { Inter, Hind_Siliguri } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind-siliguri',
  display: 'swap',
});

export const metadata = {
  title: '404 — Page Not Found | SwoccharOdhikar',
  description: 'The page you are looking for does not exist.',
};

export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">404</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Page not found / পেজ পাওয়া যায়নি
          </h1>
          <p className="mt-4 max-w-md text-muted-foreground">
            The page you are looking for does not exist or may have been moved. /
            আপনি যে পেজটি খুঁজছেন সেটি নেই বা সরানো হয়েছে হতে পারে।
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/en"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:scale-105"
            >
              English Home
            </Link>
            <Link
              href="/bn"
              className="inline-flex items-center rounded-full border-2 border-primary px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:scale-105 hover:bg-primary/10"
            >
              বাংলা হোম
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
