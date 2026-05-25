import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Voice Productivity Timer",
  description: "Track productive focus time in Discord voice channels for remote teams."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="22b5d1db-9001-4adc-83a9-e1458aac335a"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
