import '@/blocks/blocks.css';
import { Inter } from 'next/font/google';
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({
  subsets: ['latin'],
});

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <main>{children}</main>
        <Toaster />
      </body>
    </html>
  );
}
