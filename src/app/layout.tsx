import type { Metadata } from "next";
import "./globals.css";

import Providers from "@/lib/Providers/Providers";
import { kumbh, roboto } from "./fonts";
import { Toaster } from "sonner";
import NextJsTopLoader from "@/components/nextTopLoader";

export const metadata: Metadata = {
  title: {
    default: "Discount Me Admin",
    template: "%s | Discount Me Admin",
  },
  description: "Official admin dashboard of Discount Me",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${kumbh.className} ${roboto.variable}  antialiased bg-[#232323]`}
      >
        <NextJsTopLoader />
        <Providers>
          <Toaster richColors position="top-center" />
          {children}
        </Providers>
      </body>
    </html>
  );
}
