import type { Metadata } from "next";
import "./globals.css";
import Header from "./layout/header";
import { Inter } from 'next/font/google'
import Footer from "./layout/footer";

const inter = Inter({ subsets: ['latin'] });


export const metadata: Metadata = {
  title: "Nexcent",
  description: "Landingpage",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-br"
      className={`h-full antialiased`}
    >
      <body className={`vc-init ${inter.className}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
