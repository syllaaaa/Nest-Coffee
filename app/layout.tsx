import type { Metadata } from "next";
import "./globals.css";
import "./site.scss";

export const metadata: Metadata = {
  title: "NÉST Coffee | Deja Brew Cafe",
  description: "A familiar little corner for coffee, matcha, pastries, and good pasta.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="min-h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
