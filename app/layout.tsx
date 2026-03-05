import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";
import { AlertComponent } from "@/src/components/UIApp/alerts/AlertComponent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const montserratFont = Montserrat({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: " %s - | Eshop",
    default: 'Home'
  },
  description: "Tienda de productos",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${montserratFont.className}  ${geistSans.variable}  antialiased bg-gray-100`}
      >
        {children}
        <AlertComponent />
      </body>
    </html>
  );
}
