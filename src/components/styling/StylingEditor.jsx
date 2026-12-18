import {
  FileText,
  Layers3,
  Palette,
  MessageSquare,
  Rocket,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSurvey } from "../../context/SurveyContext";
import { FormField, TextInput } from "../common/FormField";
import { Section } from "../common/Section";
import { Toggle } from "../common/Toggle";

const colors = (items, s, set) => (
  <div className="grid gap-3 sm:grid-cols-2">
    {items.map(([label, key]) => (
      <FormField key={key} label={label}>
        <TextInput
          type="color"
          value={s[key]}
          onChange={(e) => set({ [key]: e.target.value })}
        />
      </FormField>
    ))}
  </div>
);
const numbers = (items, s, set) => (
  <div className="grid gap-3 sm:grid-cols-2">
    {items.map(([label, key]) => (
      <FormField key={key} label={label}>
        <TextInput
          type="number"
          min="0"
          value={s[key]}
          onChange={(e) => set({ [key]: e.target.value })}
        />
      </FormField>
    ))}
  </div>
);
function Alignment({ value, onChange }) {
  return (
    <div className="mt-3 flex rounded-lg border border-slate-200 p-1">
      {["left", "center", "right"].map((a) => (
        <button
          type="button"
          key={a}
          className={`flex-1 rounded-md py-1.5 text-xs capitalize ${value === a ? "bg-green-50 font-semibold text-brand-dark" : "text-slate-500"}`}
          onClick={() => onChange(a)}
        >
          {a}
        </button>
      ))}
    </div>
  );
}
function Typography({ prefix, s, set, includeDecoration = false }) {
  const sizeKey = ["selected", "unselected", "comments", "cta"].includes(prefix)
    ? `${prefix}FontSize`
    : `${prefix}Size`;
  const weightKey = ["selected", "unselected", "comments", "cta"].includes(
    prefix,
  )
    ? `${prefix}FontWeight`
    : `${prefix}Weight`;
  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2">
        <FormField label="Font family">
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm"
            value={s[`${prefix}Font`]}
            onChange={(e) => set({ [`${prefix}Font`]: e.target.value })}
          >
            <option>DM Sans</option>
            <option>Space Grotesk</option>
            <option>Arial</option>
            <option>Georgia</option>
          </select>
        </FormField>
        <FormField label="Font size">
          <TextInput
            type="number"
            min="8"
            value={s[sizeKey]}
            onChange={(e) => set({ [sizeKey]: e.target.value })}
          />
        </FormField>
        <FormField label="Font weight">
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm"
            value={s[weightKey]}
            onChange={(e) => set({ [weightKey]: e.target.value })}
          >
            <option value="400">Regular</option>
            <option value="500">Medium</option>
            <option value="600">Semibold</option>
            <option value="700">Bold</option>
          </select>
        </FormField>
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-600">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={Boolean(s[`${prefix}Italic`])}
            onChange={(e) => set({ [`${prefix}Italic`]: e.target.checked })}
          />
          Italic
        </label>
        {includeDecoration && (
          <>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(s[`${prefix}Bold`])}
                onChange={(e) => set({ [`${prefix}Bold`]: e.target.checked })}
              />
              Bold
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(s[`${prefix}Underline`])}
                onChange={(e) =>
                  set({ [`${prefix}Underline`]: e.target.checked })
                }
              />
              Underline
            </label>
          </>
        )}
      </div>
    </>
  );
}
function MarginFields({ prefix, s, set }) {
  return numbers(
    [
      ["Margin top", `${prefix}MarginTop`],
      ["Margin bottom", `${prefix}MarginBottom`],
      ["Margin left", `${prefix}MarginLeft`],
      ["Margin right", `${prefix}MarginRight`],
    ],
    s,
    set,
  );
}
function StylePair({ title, prefix, colors: colorKeys, s, set, align = true }) {
  const optionBox = prefix === "selected" || prefix === "unselected";
  return (
    <Section title={title} icon={FileText}>
      <>
        {colors(colorKeys, s, set)}
        {optionBox &&
          numbers(
            [
              ["Border width", `${prefix}BorderWidth`],
              ["Corner radius", `${prefix}Radius`],
            ],
            s,
            set,
          )}
        <Typography prefix={prefix} s={s} set={set} />
        {align && (
          <Alignment
            value={s[`${prefix}Align`]}
            onChange={(value) => set({ [`${prefix}Align`]: value })}
          />
        )}{" "}
        {!optionBox && <MarginFields prefix={prefix} s={s} set={set} />}
      </>
    </Section>
  );
}
function CrossIconUpload({ s, set }) {
  useEffect(
    () => () => {
      if (s.customCrossIcon?.url) URL.revokeObjectURL(s.customCrossIcon.url);
    },
    [s.customCrossIcon?.url],
  );
  return (
    <FormField label="Custom cross icon">
      <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-xs text-brand-dark">
        Upload icon
        <input
          className="hidden"
          type="file"
          accept=".png,.jpg,.jpeg,.svg"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f)
              set({
                customCrossIcon: { name: f.name, url: URL.createObjectURL(f) },
              });
          }}
        />
        {s.customCrossIcon && (
          <>
            <span className="truncate text-slate-400">
              {s.customCrossIcon.name}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                set({ customCrossIcon: null });
              }}
            >
              <X size={14} />
            </button>
          </>
        )}
      </label>
    </FormField>
  );
}

export function StylingEditor() {
  const [state, dispatch] = useSurvey();
  const s = state.styling;
  const set = (value) => dispatch({ type: "STYLE", value });
  const [open, setOpen] = useState({
    appearance: true,
    title: true,
    subtitle: true,
    options: true,
    selected: false,
    unselected: false,
    comments: false,
    cta: true,
    cross: false,
    thank: true,
  });
  const flip = (key) => setOpen((x) => ({ ...x, [key]: !x[key] }));
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="mb-1.5 text-[10px] font-bold tracking-[1.3px] text-green-600">
            STYLING EDITOR
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Make it feel yours
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tune every detail of the respondent experience.
          </p>
        </div>
        <button
          className="rounded-lg border border-green-200 px-3 py-2 text-xs text-brand-dark"
          onClick={() =>
            set({
              background: "#ffffff",
              radiusTL: 18,
              radiusTR: 18,
              radiusBR: 18,
              radiusBL: 18,
            })
          }
        >
          Reset defaults
        </button>
      </div>
      <Section
        title="Appearance"
        icon={Palette}
        open={open.appearance}
        onToggle={() => flip("appearance")}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          {colors(
            [
              ["Background color", "background"],
              ["Backdrop color", "backdrop"],
            ],
            s,
            set,
          )}
        </div>
        <FormField label={`Backdrop opacity (${s.backdropOpacity}%)`}>
          <input
            className="w-full accent-brand"
            type="range"
            min="0"
            max="100"
            value={s.backdropOpacity}
            onChange={(e) => set({ backdropOpacity: e.target.value })}
          />
        </FormField>
        <FormField label="Display delay (seconds)">
          <TextInput
            type="number"
            min="0"
            value={s.displayDelay}
            onChange={(e) => set({ displayDelay: e.target.value })}
          />
        </FormField>
        <p className="mt-4 text-xs font-semibold text-slate-700">
          Corner radii
        </p>
        {numbers(
          [
            ["Top left", "radiusTL"],
            ["Top right", "radiusTR"],
            ["Bottom right", "radiusBR"],
            ["Bottom left", "radiusBL"],
          ],
          s,
          set,
        )}
      </Section>
      <Section
        title="Question title"
        icon={FileText}
        open={open.title}
        onToggle={() => flip("title")}
      >
        <Typography prefix="title" s={s} set={set} includeDecoration />
        {
          <Alignment
            value={s.titleAlign}
            onChange={(value) => set({ titleAlign: value })}
          />
        }
        <MarginFields prefix="title" s={s} set={set} />
        {colors([["Title color", "titleColor"]], s, set)}
      </Section>
      <StylePair
        title="Subtitle"
        prefix="subtitle"
        colors={[["Subtitle color", "subtitleColor"]]}
        s={s}
        set={set}
      />
      <Section
        title="Option list"
        icon={Layers3}
        open={open.options}
        onToggle={() => flip("options")}
      >
        <FormField label="Option layout">
          <div className="grid grid-cols-3 gap-2">
            {[
              ["radio", "◉", "Radio"],
              ["checkbox", "☑", "Checkbox"],
              ["filled", "●", "Filled"],
            ].map(([value, icon, label]) => (
              <button
                type="button"
                key={value}
                className={`rounded-lg border p-2 text-[10px] ${s.optionLayout === value ? "border-brand bg-green-50 text-brand-dark" : "border-slate-200 text-slate-500"}`}
                onClick={() => set({ optionLayout: value })}
              >
                <span className="mb-1 block text-lg">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </FormField>
        {numbers(
          [
            ["Option height", "optionHeight"],
            ["Bullet spacing", "bulletSpacing"],
            ["Option spacing", "optionSpacing"],
            ["Corner radius", "optionRadius"],
          ],
          s,
          set,
        )}
      </Section>
      <StylePair
        title="Selected options"
        prefix="selected"
        colors={[
          ["Border color", "selectedBorder"],
          ["Text color", "selectedText"],
          ["Background color", "selectedBackground"],
        ]}
        s={s}
        set={set}
      />
      <StylePair
        title="Unselected options"
        prefix="unselected"
        colors={[
          ["Border color", "unselectedBorder"],
          ["Text color", "unselectedText"],
          ["Background color", "unselectedBackground"],
        ]}
        s={s}
        set={set}
      />
      <Section
        title="Additional comments"
        icon={MessageSquare}
        open={open.comments}
        onToggle={() => flip("comments")}
      >
        <>
          {colors(
            [
              ["Border color", "commentsBorder"],
              ["Text color", "commentsText"],
              ["Background color", "commentsBackground"],
            ],
            s,
            set,
          )}
          {numbers([["Border width", "commentsBorderWidth"]], s, set)}
          <Typography prefix="comments" s={s} set={set} />
          <Alignment
            value={s.commentsAlign}
            onChange={(value) => set({ commentsAlign: value })}
          />
        </>
      </Section>
      <Section
        title="Conitue button"
        icon={Rocket}
        open={open.cta}
        onToggle={() => flip("cta")}
      >
        <div className="flex items-center justify-between pt-3">
          <span>
            <b className="block text-xs">Occupy full width</b>
            <small className="mt-1 block text-[11px] text-slate-400">
              Stretch the button to the widget edges
            </small>
          </span>
          <Toggle
            checked={s.ctaFull}
            onChange={() => set({ ctaFull: !s.ctaFull })}
            label="Toggle full-width CTA"
          />
        </div>
        {colors(
          [
            ["Border color", "ctaBorder"],
            ["Text color", "ctaText"],
            ["Background color", "ctaBackground"],
          ],
          s,
          set,
        )}
        <Typography prefix="cta" s={s} set={set} />
        {numbers(
          [
            ["Height", "ctaHeight"],
            ["Width", "ctaWidth"],
            ["Border width", "ctaBorderWidth"],
            ["Radius top left", "ctaRadiusTL"],
            ["Radius top right", "ctaRadiusTR"],
            ["Radius bottom right", "ctaRadiusBR"],
            ["Radius bottom left", "ctaRadiusBL"],
            ["Margin top", "ctaMarginTop"],
            ["Margin bottom", "ctaMarginBottom"],
            ["Margin left", "ctaMarginLeft"],
            ["Margin right", "ctaMarginRight"],
          ],
          s,
          set,
        )}
        <Alignment
          value={s.ctaAlign}
          onChange={(value) => set({ ctaAlign: value })}
        />
      </Section>
      <Section
        title="Cross button"
        icon={X}
        open={open.cross}
        onToggle={() => flip("cross")}
      >
        <div className="flex items-center justify-between pt-3">
          <span>
            <b className="block text-xs">Enable cross button</b>
            <small className="mt-1 block text-[11px] text-slate-400">
              Let respondents dismiss the survey
            </small>
          </span>
          <Toggle
            checked={s.showCross}
            onChange={() => set({ showCross: !s.showCross })}
            label="Toggle close button"
          />
        </div>
        <FormField label="Predefined style">
          <select
            className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm"
            value={s.crossStyle}
            onChange={(e) => set({ crossStyle: e.target.value })}
          >
            <option value="minimal">Minimal</option>
            <option value="circle">Circle</option>
            <option value="filled">Filled</option>
          </select>
        </FormField>
        {colors(
          [
            ["Cross color", "crossColor"],
            ["Fill color", "crossFill"],
            ["Stroke color", "crossStroke"],
          ],
          s,
          set,
        )}
        <CrossIconUpload s={s} set={set} />
        {numbers(
          [
            ["Size", "crossSize"],
            ["Margin top", "crossMarginTop"],
            ["Margin bottom", "crossMarginBottom"],
            ["Margin left", "crossMarginLeft"],
            ["Margin right", "crossMarginRight"],
          ],
          s,
          set,
        )}
      </Section>
      <Section
        title="Thank you page styling"
        icon={Sparkles}
        open={open.thank}
        onToggle={() => flip("thank")}
      >
        <StylePair
          title="Title"
          prefix="thankTitle"
          colors={[["Title color", "thankTitleColor"]]}
          s={s}
          set={set}
        />
        <StylePair
          title="Subtitle"
          prefix="thankSubtitle"
          colors={[["Subtitle color", "thankSubtitleColor"]]}
          s={s}
          set={set}
        />
        <p className="mt-4 text-xs font-semibold text-slate-700">
          Image dimensions
        </p>
        {numbers(
          [
            ["Width", "thankImageWidth"],
            ["Height", "thankImageHeight"],
            ["Margin", "thankImageMargin"],
          ],
          s,
          set,
        )}
        <div className="mt-3 flex items-center justify-between">
          <b className="text-xs">Full-width thank-you button</b>
          <Toggle
            checked={s.thankButtonFull}
            onChange={() => set({ thankButtonFull: !s.thankButtonFull })}
            label="Toggle thank-you button width"
          />
        </div>
        {colors(
          [
            ["Border color", "thankButtonBorder"],
            ["Text color", "thankButtonText"],
            ["Background color", "thankButtonBackground"],
          ],
          s,
          set,
        )}
        <Typography prefix="thankButton" s={s} set={set} />
        {numbers(
          [
            ["Height", "thankButtonHeight"],
            ["Width", "thankButtonWidth"],
            ["Border width", "thankButtonBorderWidth"],
            ["Corner radius", "thankButtonRadius"],
            ["Margin top", "thankButtonMarginTop"],
            ["Margin bottom", "thankButtonMarginBottom"],
          ],
          s,
          set,
        )}
        <Alignment
          value={s.thankButtonAlign}
          onChange={(value) => set({ thankButtonAlign: value })}
        />
      </Section>
    </div>
  );
}
