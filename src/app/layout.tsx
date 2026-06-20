import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CaféAroma – Premium Coffee & Delivery",
  description:
    "Experience premium coffee, fresh pastries, and fast delivery. CaféAroma – Where every cup tells a story.",
  keywords: ["café", "coffee", "delivery", "pastries", "CaféAroma"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthProvider>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                borderRadius: "12px",
                background: "#1c1917",
                color: "#fef3c7",
                border: "1px solid #92400e",
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
