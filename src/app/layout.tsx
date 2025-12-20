import { Provider } from "./provider";
import "./global.css";
import { Inter } from "next/font/google";
import type { Metadata } from "next";
import { Databuddy } from '@databuddy/sdk/react';

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BTTR Blocks",
  description: "Reusable code blocks to speed up SaaS and startup projects",
  openGraph: {
    title: "BTTR Blocks",
    description: "Reusable code blocks to speed up SaaS and startup projects",
    url: "https://blocks.bttr.sh",
    siteName: "BTTR Blocks",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTTR Blocks",
    description: "Reusable code blocks to speed up SaaS and startup projects",
    images: ["/og-image.png"],
  },
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
        <Databuddy
          clientId="494fc633-d7f5-4764-968a-9982f1d1ccdd"
          trackHashChanges={true}
          trackAttributes={true}
          trackOutgoingLinks={true}
          trackInteractions={true}
          trackScrollDepth={true}
          trackWebVitals={true}
          trackErrors={true}
        />
      </body>
    </html>
  );
}
