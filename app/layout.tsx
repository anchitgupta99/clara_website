import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clara by Claritel.ai",
  description: "Clara Voice — conversational AI agents by Claritel.ai.",
  icons: {
    icon: "/icons/icon_original.svg",
    apple: "/icons/icon_light_bg.svg",
  },
};

/* The marketing site is light only: nothing ever sets `.dark` on <html>.
   Font variables go on <html> because the theme tokens that reference them
   (--font-sans, --font-mono) are declared on :root. */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      style={{ colorScheme: "light" }}
      className={`${roboto.variable} ${robotoMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20,400,0,0&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
