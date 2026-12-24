const BUTTON_BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream";

const BUTTON_VARIANTS = {
  primary: "bg-booth text-cream hover:bg-booth-dark",
  light: "bg-cream text-ink hover:bg-white",
  ghost: "border border-cream/20 text-cream hover:bg-cream/5 hover:border-cream/40",
};

const BUTTON_SIZES = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-4 text-base",
};

// Class string for button-looking elements (also used on <Link> and <label>)
export const buttonClass = (variant = "primary", size = "md", extra = "") =>
  `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${extra}`;
