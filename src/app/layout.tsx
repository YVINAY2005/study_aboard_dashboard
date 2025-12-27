import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import ThemeRegistry from "@/lib/ThemeRegistry";
import NextAuthProvider from "@/lib/NextAuthProvider";

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-roboto',
});

export const metadata: Metadata = {
  title: "Study Abroad Dashboard",
  description: "A dashboard for managing study abroad programs",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={roboto.variable}>
        <NextAuthProvider>
          <ThemeRegistry>
            {children}
          </ThemeRegistry>
        </NextAuthProvider>
      </body>
    </html>
  );
}
