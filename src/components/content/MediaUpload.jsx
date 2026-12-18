import { useEffect } from "react";
import { Upload, X } from "lucide-react";
export function MediaUpload({ media, onChange }) {
  useEffect(
    () => () => {
      if (media?.url) URL.revokeObjectURL(media.url);
    },
    [media?.url],
  );
  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const valid = ["image/png", "image/jpeg", "image/gif", "application/json"];
    if (!valid.includes(file.type)) {
      window.alert("Please choose a PNG, JPG, GIF or Lottie JSON file.");
      return;
    }
    onChange({
      name: file.name,
      url: URL.createObjectURL(file),
      type: file.type,
    });
  };
  return (
    <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-dashed border-slate-300 p-3">
      <div>
        <b className="block text-xs">Completion media</b>
        <small className="mt-1 block text-[11px] text-slate-400">
          PNG, JPG, GIF or Lottie JSON
        </small>
      </div>
      {media ? (
        <div className="flex items-center gap-2 text-[11px] text-slate-500">
          {media.type === "application/json" ? (
            <span className="rounded bg-green-50 px-2 py-1.5 text-brand-dark">
              JSON
            </span>
          ) : (
            <img
              className="size-8 rounded object-cover"
              src={media.url}
              alt="Thank you media"
            />
          )}
          <span className="max-w-24 truncate">{media.name}</span>
          <button
            type="button"
            className="text-slate-400"
            onClick={() => onChange(null)}
            aria-label="Remove media"
          >
            <X size={15} />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center gap-1.5 rounded-md border border-green-200 px-2.5 py-1.5 text-[11px] text-brand-dark">
          <Upload size={16} />
          Upload media
          <input
            type="file"
            className="hidden"
            accept=".png,.jpg,.jpeg,.gif,.json"
            onChange={onFile}
          />
        </label>
      )}
    </div>
  );
}
