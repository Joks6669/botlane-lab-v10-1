import "./globals.css";

export const metadata = {
  title: "Botlane Lab V10",
  description: "Coach botlane français pour duo League of Legends",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
