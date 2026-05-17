type IconName = "arrow" | "book" | "chart" | "join" | "users" | "spark" | "globe" | "external";

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className = "h-4 w-4" }: IconProps) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true
  };

  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h13" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    );
  }

  if (name === "book") {
    return (
      <svg {...common}>
        <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H20v16H8.5A3.5 3.5 0 0 0 5 21.5z" />
        <path d="M5 5.5v16" />
        <path d="M9 6h7" />
      </svg>
    );
  }

  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="m7 15 3.2-3.2 2.6 2.4L18 8" />
        <path d="M18 8v4" />
      </svg>
    );
  }

  if (name === "join") {
    return (
      <svg {...common}>
        <path d="M12 5v14" />
        <path d="M5 12h14" />
        <circle cx="12" cy="12" r="8" />
      </svg>
    );
  }

  if (name === "users") {
    return (
      <svg {...common}>
        <path d="M16 19c0-2.2-1.8-4-4-4s-4 1.8-4 4" />
        <circle cx="12" cy="9" r="3" />
        <path d="M4.5 17.5c.5-1.4 1.6-2.5 3-3" />
        <path d="M16.5 14.5c1.4.5 2.5 1.6 3 3" />
      </svg>
    );
  }

  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="M12 3v6" />
        <path d="M12 15v6" />
        <path d="M3 12h6" />
        <path d="M15 12h6" />
        <path d="m7 7 2 2" />
        <path d="m15 15 2 2" />
        <path d="m17 7-2 2" />
        <path d="m9 15-2 2" />
      </svg>
    );
  }

  if (name === "globe") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3c2.2 2.4 3.2 5.4 3.2 9s-1 6.6-3.2 9" />
        <path d="M12 3c-2.2 2.4-3.2 5.4-3.2 9s1 6.6 3.2 9" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 17 17 7" />
      <path d="M9 7h8v8" />
    </svg>
  );
}

