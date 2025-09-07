import type { Metadata } from "next";
//import { Geist, Geist_Mono } from "next/font/google";
import { FooterPage } from "../../../Components/FooterPage";
import {HeaderPage} from  '../../../Components/HeaderPage';
import "../../../src/app/globals.css";


// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Grocery ",
  description: "Grocery Items",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <html lang="en">
    <>
       {/* <body
    //     className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    //   > */}
    
        <HeaderPage/>
       



        {children}
        <FooterPage/>

      
        </>
    //   </body>
    // </html>
  );
}
