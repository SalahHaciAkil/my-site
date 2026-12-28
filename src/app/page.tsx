import Image from "next/image";
// Workaround: lucide has no TikTok icon, so Music2 stands in for it. Its other
// brand icons are deprecated and removed in lucide-react v1. Replace all five
// with local SVG components before upgrading to v1.
import { Music2, Instagram, Youtube, Linkedin, Github } from "lucide-react";
import SocialLink from "@/components/SocialLink";

export default function Home() {
  const socialLinks = [
    {
      name: "TikTok",
      username: "@salah_haciakil",
      icon: Music2,
      url: "https://tiktok.com/@salah_haciakil",
    },
    {
      name: "Instagram",
      username: "@salah_haciakil",
      icon: Instagram,
      url: "https://instagram.com/salah_haciakil",
    },
    {
      name: "YouTube",
      username: "@Salah_Haciakil",
      icon: Youtube,
      url: "https://youtube.com/@Salah_Haciakil",
    },
    {
      name: "LinkedIn",
      username: "/in/salahhaciakil",
      icon: Linkedin,
      url: "https://linkedin.com/in/salahhaciakil",
    },
    {
      name: "GitHub",
      username: "@SalahHaciAkil",
      icon: Github,
      url: "https://github.com/SalahHaciAkil",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient glow effect */}
      <div className="pointer-events-none absolute inset-0 glow-bg" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <main className="w-full max-w-md">
          {/* Profile Section */}
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="relative mb-4 inline-block">
              <div className="h-28 w-28 rounded-full bg-linear-to-br from-primary to-primary/50 p-1 shadow-glow">
                <Image
                  src="/profile.webp"
                  alt="Salah Haciakil"
                  width={112}
                  height={112}
                  className="h-full w-full rounded-full object-cover"
                  priority
                />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-foreground">Salah Haciakil</h1>
              <p className="mx-auto max-w-xs text-base text-muted-foreground">
                Creator • Developer • Dreamer
              </p>
            </div>
          </div>

          {/* Social Links */}
          <div className="mb-8 space-y-3">
            {socialLinks.map((link) => (
              <SocialLink
                key={link.name}
                href={link.url}
                icon={link.icon}
                label={link.name}
                username={link.username}
              />
            ))}
          </div>

          {/* Footer */}
          <div className="pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              Let&apos;s connect <span className="inline-block">✨</span>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
