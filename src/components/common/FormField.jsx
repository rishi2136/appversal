export function FormField({ label, hint, children, className = "" }) {
  return (
    <label className={`mt-3 block ${className}`}>
      <span className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-700">
        {label}
        {hint && <small className="font-normal text-slate-400">{hint}</small>}
      </span>
      {children}
    </label>
  );
}
export const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-700 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";
export function TextInput({ className = "", ...props }) {
  return <input className={`${inputClass} ${className}`} {...props} />;
}
export function TextArea({ className = "", ...props }) {
  return (
    <textarea
      className={`${inputClass} min-h-16 resize-y ${className}`}
      {...props}
    />
  );
}
export function SelectInput({ className = "", ...props }) {
  return <select className={`${inputClass} text-xs ${className}`} {...props} />;
}
