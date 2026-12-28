import { ComponentType } from "react";

interface SocialLinkProps {
  href: string;
  icon: ComponentType<{ className?: string }>;
  label: string;
  username?: string;
}

const SocialLink = ({ href, icon: Icon, label, username }: SocialLinkProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 w-full p-3 rounded-lg bg-card border border-border
                 transition-all duration-300 ease-out
                 hover:border-primary hover:shadow-glow-card
                 focus-visible:border-primary focus-visible:shadow-glow-card
                 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary
                 motion-safe:hover:scale-[1.02] motion-safe:hover:-translate-y-0.5
                 motion-safe:focus-visible:scale-[1.02] motion-safe:focus-visible:-translate-y-0.5"
    >
      <div
        className="flex shrink-0 items-center justify-center w-12 h-12 rounded-lg bg-secondary
                   transition-colors duration-300 group-hover:bg-primary/20 group-focus-visible:bg-primary/20"
      >
        <Icon className="w-6 h-6 text-foreground transition-colors duration-300 group-hover:text-primary group-focus-visible:text-primary" />
      </div>
      {/* Handles have no spaces, so on very narrow screens they must break mid-word. */}
      <div className="flex min-w-0 flex-1 flex-col wrap-anywhere">
        <span className="font-semibold text-foreground">{label}</span>
        {username && (
          <span className="text-sm text-muted-foreground">{username}</span>
        )}
      </div>
      <div className="shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-primary group-focus-visible:text-primary">
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 8l4 4m0 0l-4 4m4-4H3"
          />
        </svg>
      </div>
    </a>
  );
};

export default SocialLink;
