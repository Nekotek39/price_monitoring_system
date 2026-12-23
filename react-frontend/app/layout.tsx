//Global imports
import type { Metadata } from "next";
import "./globals.css";
import { Open_Sans } from "next/font/google";
//Local imports
import Header from "../components/header";
import Footer from "../components/footer";
import { Suspense } from "react";
//Metadata for the application
export const metadata: Metadata = {
  title: "Price Monitoring System",
  description: "This is a front end for and engineering thesis project",
};
//Font import
const openSans = Open_Sans({
  subsets: ["latin"],
});

//Main body of app
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode } >) {
  return (
    <html lang="pl" className={`${openSans.className} antialiased`}>
      <body className="min-h-full flex flex-col m-8" >
        <Header />
        <Suspense fallback={<div>Loading...</div>}>
        {children}
        </Suspense>
        <Footer />
      </body>
    </html>
  );
}
