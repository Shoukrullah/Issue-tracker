import localFont from "next/font/local";
import Navbar from "./_components/Navbar";
import ReactQueryProvider from "./_components/ReactQueryProvider";
import AuthProvider from "./auth/Provider";
import "./globals.css";
import { Metadata } from "next";
import { notFound } from "next/navigation";

const Inter = localFont({
  src: "../public/fonts/Inter-Regular.woff2",
  variable: "--inter",
});
interface Props {
  children: React.ReactNode;
}
export const metadata:Metadata = {
  icons: '/favicon.png'
}


function RootLayout({ children }: Props) {
  return (
    <html lang="en">
      <body className={Inter.className}>
        <ReactQueryProvider>
          <AuthProvider>
            <Navbar />
            {children}
          </AuthProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}

export default RootLayout;
