import type { Metadata } from "next";
import "./globals.css";
import localFont from 'next/font/local'
import Navbar from "./_components/Navbar";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

const Inter = localFont({
  src:'../public/fonts/Inter-Regular.woff2',
  variable:'--inter'
})
interface Props {
  children: React.ReactNode
}
export const metadata: Metadata = {
  title: "Issue Tracker",
  description: "Issue tracker for best user experience",
};


function RootLayout({children}:Props) {
    return (
    <html lang="en">
      <body
        className={Inter.className}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}

export default RootLayout




