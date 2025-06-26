import type { Metadata } from "next";
import "./globals.css";
import localFont from "next/font/local";
import Navbar from "./_components/Navbar";
import AuthProvider from "./auth/Provider";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

const Inter = localFont({
  src: "../public/fonts/Inter-Regular.woff2",
  variable: "--inter",
});
export const metadata: Metadata = {
  title: "Issue Tracker",
  description: "Issue tracker for best user experience",
};
interface Props {
  children: React.ReactNode;
}

function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body className={Inter.className}>
        <AuthProvider>
          <Navbar />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}

export default RootLayout;
