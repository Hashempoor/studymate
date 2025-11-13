import "./globals.css";
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "StudyMate",
  description: "نرم‌افزار مدیریت دروس کنکوری",
};

const vazirmatn = Vazirmatn({
  weight: ["400", "700"],
  subsets: ["arabic"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`bg-gray-50`}>
        <Header />
        <Sidebar />
        <main className="mr-[220px] mt-20 px-6">{children}</main>
      </body>
    </html>
  );
}
