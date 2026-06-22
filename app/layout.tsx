import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SSA Hunter Valley | Tennis Academy",
  description:
    "SSA Hunter Valley — the premier tennis performance centre. Adopt, nurture, deliver. Register now to grow your game with the professionals.",
  robots: "noindex, nofollow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full" style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  );
}
