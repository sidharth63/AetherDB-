import { motion } from "framer-motion";

export default function Button({
  children,
  icon,
  variant = "primary",
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_10px_35px_rgba(37,99,235,0.35)] hover:shadow-[0_18px_45px_rgba(37,99,235,0.45)]",

    secondary:
      "border border-white/10 bg-white/[0.05] text-white hover:bg-white/[0.08] hover:border-white/20",

    ghost:
      "text-slate-300 hover:bg-white/[0.05]",

    danger:
      "bg-gradient-to-r from-red-600 to-red-500 text-white shadow-[0_10px_30px_rgba(220,38,38,0.35)] hover:shadow-[0_16px_40px_rgba(220,38,38,0.45)]",
  };

  return (
    <motion.button
      type={type}
      whileHover={
        disabled
          ? {}
          : {
              y: -2,
              scale: 1.02,
            }
      }
      whileTap={
        disabled
          ? {}
          : {
              scale: 0.98,
            }
      }
      disabled={disabled}
      className={`
        group
        relative
        inline-flex
        items-center
        justify-center
        gap-2
        overflow-hidden
        rounded-2xl
        px-5
        py-3
        font-semibold
        transition-all
        duration-300
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500/40
        disabled:cursor-not-allowed
        disabled:opacity-50
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {/* Shine */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

      {icon && (
        <span className="relative z-10 flex items-center">
          {icon}
        </span>
      )}

      <span className="relative z-10">
        {children}
      </span>
    </motion.button>
  );
}