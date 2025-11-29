export default function Button({ children, variant = "primary", className = "", ...props }) {
  const base = "px-4 py-2 rounded-xl text-sm font-medium transition shadow-soft active:scale-[0.98]";
  const variants = {
    primary: "bg-bordeaux text-ivoire hover:bg-bordeaux/90",
    outline: "border border-bordeaux text-bordeaux hover:bg-bordeaux hover:text-ivoire",
    ghost: "text-marine hover:bg-ivoire/60",
    success: "bg-green-600 text-white hover:bg-green-700"
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}