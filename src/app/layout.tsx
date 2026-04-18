import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Course Time Calculator | YouTube Playlist Duration",
  description: "Calculate YouTube playlist durations and plan your study or viewing schedule dynamically. Sleek and efficient tool for learners and students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-surface text-on-surface selection:bg-primary/20">{children}</body>
    </html>
  );
}
