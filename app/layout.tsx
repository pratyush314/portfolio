import type { Metadata } from "next";
import { profile } from "@/constants/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: profile.name + " — " + profile.role,
  description: [
    profile.name,
    profile.role,
    profile.location,
    profile.description,
  ].join(" · "),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {["400Regular", "700Bold"].map((weight) => (
          <link
            key={weight}
            rel="preload"
            as="font"
            href={"/space-" + weight + ".woff2"}
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
