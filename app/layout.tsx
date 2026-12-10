import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bhavya Sharma | Portfolio",
  description:
    "Hi, I'm Bhavya Sharma, a CSE (AI & ML) student and the founder of PhoneBridge. I build full-stack web apps and Android apps.",
  keywords: ["full-stack developer", "portfolio", "React", "Next.js", "Kotlin", "Node.js", "Bhavya Sharma"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
