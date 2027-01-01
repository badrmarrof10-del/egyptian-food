import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "مصر النهارده | لابتوبات استيراد", description: "اختار لابتوبك القادم بثقة — أجهزة استيراد مختارة بعناية." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
