import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:
    "UPT SPF SD Negeri 104215 Sudirejo | Pelayanan Publik",

  description:
    "Portal pelayanan publik UPT SPF SD Negeri 104215 Sudirejo yang cepat, mudah, transparan, dan inovatif.",

  keywords: [
    "UPT SPF SD Negeri 104215 Sudirejo",
    "SD Negeri 104215 Sudirejo",
    "pelayanan publik sekolah",
    "Deli Serdang",
    "pendidikan",
  ],

  authors: [
    {
      name: "UPT SPF SD Negeri 104215 Sudirejo",
    },
  ],

  icons: {
    icon: "/logo-sd.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07358f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}