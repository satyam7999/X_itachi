import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "ITACHI UCHIHA — THE SHADOW OF THE LEAF",
  description:
    "A cinematic interactive experience inspired by Itachi Uchiha. Explore the Sharingan, Mangekyō, Amaterasu, Akatsuki, and Susanoo.",
  keywords: [
    "Itachi Uchiha",
    "Sharingan",
    "Mangekyo Sharingan",
    "Amaterasu",
    "Susanoo",
    "Akatsuki",
    "Uchiha Clan",
  ],
  openGraph: {
    title: "ITACHI UCHIHA — THE SHADOW OF THE LEAF",
    description: "A cinematic interactive experience into the world of Itachi Uchiha.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#030303] text-[#E8E5E1] overflow-x-hidden">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
