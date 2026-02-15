import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

const zenMaruGothic = Zen_Maru_Gothic({
    weight: ['400', '500', '700'],
    subsets: ['latin'],
    variable: '--font-zen-maru',
});

export const metadata: Metadata = {
    title: "かわいいけいさんき",
    description: "Simple and cute calculator for kids",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ja">
            <body
                className={`${zenMaruGothic.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
