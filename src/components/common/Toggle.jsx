export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={checked}
      onClick={onChange}
      className={`h-5 w-9 rounded-full p-0.5 transition ${checked ? "bg-brand" : "bg-slate-200"}`}
    >
      <span
        className={`block size-4 rounded-full bg-white transition ${checked ? "translate-x-4" : ""}`}
      />
    </button>
  );
}
