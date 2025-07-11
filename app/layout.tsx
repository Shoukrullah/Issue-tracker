import { QueryClient } from "@tanstack/react-query";
import localFont from "next/font/local";
import Navbar from "./_components/Navbar";
import ReactQueryProvider from "./_components/ReactQueryProvider";
import AuthProvider from "./auth/Provider";
import "./globals.css";

const Inter = localFont({
  src: "../public/fonts/Inter-Regular.woff2",
  variable: "--inter",
});
interface Props {
  children: React.ReactNode;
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
