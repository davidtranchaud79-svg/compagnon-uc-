export default function Toast({ message, type = "default" }) {
  const styles = {
    default: "bg-marine text-ivoire",
    success: "bg-green-700 text-white",
    error: "bg-red-700 text-white",
    warning: "bg-yellow-600 text-black"
  };
  return <div className={`fixed bottom-6 right-6 px-4 py-3 rounded-xl shadow-lg text-sm ${styles[type]} animate-pulse`}>{message}</div>;
}