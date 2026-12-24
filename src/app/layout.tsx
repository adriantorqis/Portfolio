import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { getProfile } from "@/lib/content";
import "./globals.css";

// Headings use Plus Jakarta Sans. Body copy uses SF Pro, which Apple only
// licenses for Apple platforms and so can't be self-hosted; it's reached
// through the system font stack in globals.css.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { headline, tagline } = await getProfile();
  return {
    title: headline ? `${headline} | Portfolio` : "Portfolio",
    description: tagline || "Selected work and case studies.",
  };
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        {/* Entrances start offset or hidden and are switched on by JS, so
            both kinds are hard-reset when scripting is unavailable. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html: ".reveal,.fx{opacity:1 !important;transform:none !important;clip-path:none !important}",
            }}
          />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
