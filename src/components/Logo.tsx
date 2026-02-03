interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ className = "", size = "md" }: LogoProps) => {
  const sizes = {
    sm: "h-8 w-8",
    md: "h-10 w-10",
    lg: "h-14 w-14",
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={`${sizes[size]} ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Human figure in motion - teal/primary color */}
      <circle cx="45" cy="18" r="10" className="fill-primary" />
      
      {/* Body curve - dynamic movement */}
      <path
        d="M25 35 Q35 45 42 60 Q45 70 40 85"
        className="stroke-primary"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Extended arm - reaching motion */}
      <path
        d="M35 42 Q50 35 65 28"
        className="stroke-primary"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      
      {/* Medical cross - green/accent */}
      <g className="fill-accent">
        <rect x="70" y="55" width="8" height="28" rx="2" />
        <rect x="60" y="65" width="28" height="8" rx="2" />
      </g>
      
      {/* Leaf/growth element - representing natural healing */}
      <path
        d="M72 30 Q85 20 78 45 Q72 38 72 30"
        className="fill-accent"
      />
      <path
        d="M75 32 Q78 40 76 48"
        className="stroke-primary/60"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

export default Logo;
