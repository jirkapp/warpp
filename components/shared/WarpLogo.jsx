const WarpLogo = ({ className = "", variant = "nav" }) => {
  const isHero = variant === "hero";

  return (
    <div className={`warp-logo warp-logo--${variant} ${className}`} aria-label="WARP TECHNO">
      <svg
        className="warp-logo__portal"
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        <circle className="warp-logo__outer" cx="90" cy="90" r="70" />
        <circle className="warp-logo__inner" cx="90" cy="90" r="46" />
        <path
          className="warp-logo__arc warp-logo__arc--cyan"
          d="M37 72C46 35 91 17 125 39C139 48 149 61 154 76"
        />
        <path
          className="warp-logo__arc warp-logo__arc--magenta"
          d="M143 111C128 148 80 162 47 136C35 126 27 113 24 98"
        />
        <path className="warp-logo__slash" d="M58 119L122 55" />
        <circle className="warp-logo__core" cx="90" cy="90" r="8" />
      </svg>

      <div className="warp-logo__text">
        <span>WARP</span>
        <small>{isHero ? "TECHNO" : "Techno"}</small>
      </div>
    </div>
  );
};

export default WarpLogo;
