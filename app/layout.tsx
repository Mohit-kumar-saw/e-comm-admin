import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./../globals.css";
import { AuthProvider } from "@/hooks/useAuth";
import AdminLayout from "@/components/layout/AdminLayout";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rangeela | Admin Dashboard",
  description: "Premium Admin Dashboard for Rangeela Artisanal Footwear",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} bg-bg-deep text-text-main h-full antialiased`}>
        <AuthProvider>
          <AdminLayout>
            {children}
          </AdminLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
