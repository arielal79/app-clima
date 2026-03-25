
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "App de Clima",
  description: "App de clima con Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full bg-gradient-to-br from-blue-900 to-blue-600">
        {children}
      </body>
    </html>
  );
}