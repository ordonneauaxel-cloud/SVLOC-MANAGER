import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SV LOC Manager",
  description: "Gestion de parc matériel BTP — Sud Vienne Location",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-surface text-ink antialiased">{children}</body>
    </html>
  );
}
