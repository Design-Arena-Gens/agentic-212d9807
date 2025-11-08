import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ceku Logo",
  description: "A crisp brandmark for Ceku rendered on a modern canvas."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-base font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
