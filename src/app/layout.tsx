import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "APEX Infrastructure | Building Beyond Limits", description: "Engineering ambitious spaces. APEX Infrastructure delivers construction, infrastructure and architectural excellence." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
