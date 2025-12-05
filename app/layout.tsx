import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./navbar/nav";

export const metadata: Metadata = {
  title: "Seell",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        
      </head>
      <body>  
        <Navbar />
        
        {children}
      </body>
    </html>
  );
}
