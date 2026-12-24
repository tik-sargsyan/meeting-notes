import { Schibsted_Grotesk } from "next/font/google";
import "../styles/tokens.css";
import "../styles/core.css";
import "./globals.css";

const font = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-page" });

export const metadata = {
  title: "meeting-notes: action items by owner",
  description: "Paste meeting notes and see the action items sorted by owner. Teaching demo with fake data.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.variable}>
      <body className="ui">{children}</body>
    </html>
  );
}
