import '@/app/globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Baliddawa Allan | Full-Stack Developer',
  description:
    'Full-Stack Software Engineer — Java/Spring Boot, React/Next.js. Based in Kampala, Uganda. Available for freelance and full-time work worldwide.',
  keywords: [
    'Full-Stack Developer',
    'React',
    'Next.js',
    'Java',
    'Spring Boot',
    'Kampala',
    'Uganda',
    'Web Developer',
  ],
  authors: [{ name: 'Baliddawa Allan' }],
  openGraph: {
    title: 'Baliddawa Allan | Full-Stack Developer',
    description:
      'Full-Stack Software Engineer — Java/Spring Boot, React/Next.js. Based in Kampala, Uganda.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');document.documentElement.classList.add(t==='light'?'light':'dark');}catch(e){document.documentElement.classList.add('dark')}})();`,
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <main style={{ flex: '1 1 0%' }}>{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
