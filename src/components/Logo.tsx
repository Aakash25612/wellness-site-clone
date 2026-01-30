const Logo = () => {
  return (
    <div className="flex items-center gap-3">
      {/* Shield Logo */}
      <div className="relative w-12 h-14">
        <svg viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Shield outline */}
          <path
            d="M24 2L4 10V26C4 40 24 54 24 54C24 54 44 40 44 26V10L24 2Z"
            fill="hsl(224, 38%, 35%)"
            stroke="hsl(224, 38%, 35%)"
            strokeWidth="2"
          />
          {/* Red cross */}
          <path
            d="M19 18H29V24H35V34H29V40H19V34H13V24H19V18Z"
            fill="#C53030"
          />
        </svg>
      </div>
      {/* Text */}
      <div className="flex flex-col">
        <span className="font-serif text-lg md:text-xl font-bold text-navy leading-tight tracking-wide">
          FIRST
        </span>
        <span className="font-serif text-lg md:text-xl font-bold text-navy leading-tight tracking-wide">
          RESPONDER
        </span>
        <span className="text-[10px] text-navy/70 uppercase tracking-widest">
          Psychological Services
        </span>
      </div>
    </div>
  );
};

export default Logo;
