import type { Metadata } from "next";
import { Inter } from "next/font/google";

import { BackgroundSlideshow } from "@/components/layout/background-slideshow";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { assetFolders } from "@/config/assets";
import { site } from "@/config/site";
import { listImages } from "@/lib/public-files";

import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: site.name,
    description: site.description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang="en" className={inter.variable}>
            <body className="font-sans antialiased">
                <BackgroundSlideshow images={listImages(assetFolders.background)} />
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
