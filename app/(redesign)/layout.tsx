import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clara by Claritel.ai",
  description: "Clara Voice — conversational AI agents by Claritel.ai.",
  icons: {
    icon: "/icons/icon_original.svg",
    apple: "/icons/icon_light_bg.svg",
  },
};

/* Root layout for the redesign. It deliberately does not load Tailwind or
   app/(classic)/globals.css: the captured sections bring their own resets,
   scoped to each section wrapper. */
export default function RedesignLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ colorScheme: "light" }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* Roboto is loaded by family name (not next/font) so the section
            stylesheets and canvas code can refer to plain "Roboto". */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300..800&family=Roboto+Mono:wght@400;500&family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..24,400,0..1,0&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
