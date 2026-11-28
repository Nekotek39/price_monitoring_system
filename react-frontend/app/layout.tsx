//Global imports
import type { Metadata } from "next";
import "./globals.css";
//Local imports
import Home from "./page"; 
//Metadata for the application
export const metadata: Metadata = {
  title: "Price Monitoring System",
  description: "This is a front end for and engineering thesis project",
};
//Main body of app
export default function RootLayout({}: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      >
      <meta charset="utf-8" />
      <body className="min-h-full flex flex-col">
        <Home />
      </body>
    </html>
  );
}
