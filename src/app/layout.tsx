import type { Metadata } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Projeto Social Sylvio Silva | Brazilian Jiu-Jitsu",
  description:
    "UM TIME. UMA FAMÍLIA. Para muitos, o chão é o fim. Para nós, é só o começo. Projeto Social Sylvio Silva Brazilian Jiu-Jitsu.",
  icons: {
    icon: "/images/logo-sylvio-silva.png",
    apple: "/images/logo-sylvio-silva.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${barlowCondensed.variable} ${plusJakartaSans.variable} h-full scroll-smooth scroll-pt-20 antialiased`}
    >
      <body className="min-h-full bg-zinc-950 font-sans text-zinc-100 selection:bg-yellow-400 selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
