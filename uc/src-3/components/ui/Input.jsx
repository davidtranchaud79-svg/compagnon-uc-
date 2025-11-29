export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col gap-1 text-sm">
      {label && <label className="font-medium text-marine/80">{label}</label>}
      <input {...props} className="px-3 py-2 border border-ivoire/70 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-or" />
    </div>
  );
}