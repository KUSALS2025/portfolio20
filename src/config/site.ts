import type { Metadata } from 'next';

const siteConfig = {
    name: "Future.OS",
    description: "Futuristic Portfolio for Kusal - Electronics Engineer & Full Stack Developer.",
    url: "https://kusal-portfolio.vercel.app",
    ogImage: "https://kusal-portfolio.vercel.app/og.png",
    links: {
        twitter: "https://twitter.com/kusal",
        github: "https://github.com/kusal",
    },
};

export const metadata: Metadata = {
    title: {
        default: siteConfig.name,
        template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    keywords: [
        "Electronics Engineer",
        "Full Stack Developer",
        "Next.js",
        "React",
        "Three.js",
        "Portfolio",
        "Futuristic UI",
    ],
    authors: [{ name: "Kusal", url: siteConfig.url }],
    creator: "Kusal",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: siteConfig.url,
        title: siteConfig.name,
        description: siteConfig.description,
        siteName: siteConfig.name,
        images: [
            {
                url: siteConfig.ogImage,
                width: 1200,
                height: 630,
                alt: siteConfig.name,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: siteConfig.name,
        description: siteConfig.description,
        images: [siteConfig.ogImage],
        creator: "@kusal",
    },
    icons: {
        icon: "/favicon.ico",
    },
};
