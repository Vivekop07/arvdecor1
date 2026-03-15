import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARVDecor – Premium Event Decoration Services | Noida, Delhi NCR",
  description:
    "ARVDecor offers stunning birthday, anniversary, baby shower, proposal, and corporate event decorations in Noida, Greater Noida, Ghaziabad & Delhi NCR. Book your dream decor today.",
  keywords:
    "event decoration, birthday decoration Noida, anniversary decoration, baby shower setup, proposal decoration Delhi NCR, ARVDecor",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${inter.variable} antialiased font-poppins`}>
        {children}
      </body>
    </html>
  );
}
