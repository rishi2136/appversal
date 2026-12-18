import { ChevronDown, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSurvey } from "../../context/SurveyContext";
import { LottiePreview } from "./LottiePreview";

const rgba = (hex, opacity) => {
  const value = hex.replace("#", "");
  if (value.length !== 6) return hex;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${opacity / 100})`;
};

export function LivePreview() {
  const [state] = useSurvey();
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState({});
  const [comment, setComment] = useState("");
  const [done, setDone] = useState(false);
  const [closed, setClosed] = useState(false);
  const [delayed, setDelayed] = useState(false);
  const s = state.styling;
  useEffect(() => {
    const delay = Number(s.displayDelay) || 0;
    if (!delay) { setDelayed(false); return undefined; }
    setDelayed(true);
    const timer = window.setTimeout(() => setDelayed(false), delay * 1000);
    return () => window.clearTimeout(timer);
  }, [s.displayDelay]);
  const safeStep = Math.min(step, state.questions.length - 1);
  const q = state.questions[safeStep];
  const currentSelection = selected[safeStep];
  const hasSelection = Array.isArray(currentSelection)
    ? currentSelection.length > 0
    : Boolean(currentSelection);

  const choose = (id) =>
    setSelected((values) =>
      s.optionLayout === "checkbox"
        ? {
            ...values,
            [safeStep]: values[safeStep]?.includes(id)
              ? values[safeStep].filter((value) => value !== id)
              : [...(values[safeStep] || []), id],
          }
        : { ...values, [safeStep]: id },
    );

  const next = () => {
    if (!hasSelection) return;
    const logic = q.logic;
    const followsLogic = Array.isArray(currentSelection)
      ? currentSelection.includes(logic.optionId)
      : currentSelection === logic.optionId;
    const target =
      logic.enabled && logic.optionId && logic.destinationId && followsLogic
        ? state.questions.findIndex((question) => question.id === logic.destinationId)
        : -1;
    if (target >= 0) setStep(target);
    else if (safeStep < state.questions.length - 1) setStep(safeStep + 1);
    else setDone(true);
  };

  const widgetStyle = {
    background: s.background,
    borderRadius: `${s.radiusTL}px ${s.radiusTR}px ${s.radiusBR}px ${s.radiusBL}px`,
  };
  const optionStyle = (chosen) => ({
    height: `${s.optionHeight}px`,
    marginBottom: `${s.optionSpacing}px`,
    borderRadius: `${chosen
      ? (s.selectedRadius === "" ? s.optionRadius : s.selectedRadius)
      : (s.unselectedRadius === "" ? s.optionRadius : s.unselectedRadius)}px`,
    borderWidth: `${chosen ? s.selectedBorderWidth : s.unselectedBorderWidth}px`,
    borderColor: chosen ? s.selectedBorder : s.unselectedBorder,
    background: chosen ? s.selectedBackground : s.unselectedBackground,
    color: chosen ? s.selectedText : s.unselectedText,
    fontFamily: chosen ? s.selectedFont : s.unselectedFont,
    fontSize: `${chosen ? s.selectedFontSize : s.unselectedFontSize}px`,
    fontWeight: chosen ? s.selectedFontWeight : s.unselectedFontWeight,
    fontStyle: chosen && s.selectedItalic ? "italic" : !chosen && s.unselectedItalic ? "italic" : "normal",
    textAlign: chosen ? s.selectedAlign : s.unselectedAlign,
  });

  return <div className="sticky top-6 h-max">
    <div className="mb-3 flex items-center justify-between text-[10px] font-bold tracking-[1.2px] text-slate-400"><span className="flex items-center gap-1.5"><i className="size-1.5 rounded-full bg-brand"/>LIVE PREVIEW</span><button className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1.5 text-[11px] font-normal tracking-normal text-slate-500">Mobile<ChevronDown size={13}/></button></div>
    <div className="mx-auto max-w-[370px] overflow-hidden rounded-[35px] border-[8px] border-slate-800 shadow-xl" style={{ background: rgba(s.backdrop, s.backdropOpacity) }}>
      <div className="flex h-7 items-center justify-between px-5 pt-1.5 text-[9px] font-bold"><span>9:41</span><span>● ◔ ▰</span></div>
      {closed ? <div className="flex min-h-[600px] flex-col items-center justify-center gap-3 p-6 text-center" style={widgetStyle}><p className="text-sm text-slate-500">Preview dismissed</p><button className="text-xs font-semibold text-brand-dark" onClick={() => setClosed(false)}>Reopen preview</button></div> : delayed ? <div className="flex min-h-[600px] flex-col items-center justify-center p-6 text-center" style={widgetStyle}><p className="text-xs text-slate-500">Preview appears after {s.displayDelay} second{s.displayDelay === 1 ? "" : "s"}.</p></div> : !done ? <>
        <div className="mx-5 mt-1 h-0.5 bg-slate-100"><span className="block h-full bg-brand transition" style={{ width: `${((safeStep + 1) / state.questions.length) * 100}%` }}/></div>
        <div className="flex min-h-[570px] flex-col p-5 pt-8" style={widgetStyle}>
          <div className="mb-5 flex justify-between text-[10px] text-slate-400"><span>Question {safeStep + 1} of {state.questions.length}</span>{s.showCross && <button aria-label="Close preview" onClick={() => setClosed(true)} className={s.crossStyle === "circle" ? "rounded-full border p-1" : ""} style={{ color: s.crossColor, background: s.crossStyle === "filled" ? s.crossFill : "transparent", borderColor: s.crossStroke, margin: `${s.crossMarginTop}px ${s.crossMarginRight}px ${s.crossMarginBottom}px ${s.crossMarginLeft}px` }}>{s.customCrossIcon ? <img className="object-contain" style={{ width: `${s.crossSize}px`, height: `${s.crossSize}px` }} src={s.customCrossIcon.url} alt="Close"/> : <X size={s.crossSize}/>}</button>}</div>
          <h2 className="font-display leading-tight" style={{ color: s.titleColor, fontFamily: s.titleFont, fontSize: `${s.titleSize}px`, fontWeight: s.titleBold ? s.titleWeight : 400, fontStyle: s.titleItalic ? "italic" : "normal", textDecoration: s.titleUnderline ? "underline" : "none", textAlign: s.titleAlign, margin: `${s.titleMarginTop}px ${s.titleMarginRight}px ${s.titleMarginBottom}px ${s.titleMarginLeft}px` }}>{q.title}</h2>
          <p className="leading-relaxed" style={{ color: s.subtitleColor, fontFamily: s.subtitleFont, fontSize: `${s.subtitleSize}px`, fontWeight: s.subtitleWeight, fontStyle: s.subtitleItalic ? "italic" : "normal", textAlign: s.subtitleAlign, margin: `${s.subtitleMarginTop}px ${s.subtitleMarginRight}px ${s.subtitleMarginBottom}px ${s.subtitleMarginLeft}px` }}>{q.subtitle}</p>
          <div className="mb-auto">{q.options.map((option) => { const chosen = s.optionLayout === "checkbox" ? currentSelection?.includes(option.id) : currentSelection === option.id; return <button key={option.id} className={`flex w-full items-center gap-2.5 border px-3 text-left transition hover:-translate-y-px ${s.optionLayout === "filled" ? "border-l-4 border-y-0 border-r-0" : s.optionLayout === "alternative" ? "rounded-none border-x-0 border-t-0" : ""}`} style={{ ...optionStyle(chosen), ...(s.optionLayout === "alternative" ? { borderRadius: 0 } : {}) }} onClick={() => choose(option.id)}><span className="w-4 text-sm">{s.optionLayout === "checkbox" ? chosen ? "✓" : "□" : chosen ? "●" : "○"}</span>{option.label}</button> })}</div>
          {q.comments && <textarea className="min-h-[70px] w-full resize-y p-2 outline-none" placeholder="Anything else you'd like to add?" value={comment} onChange={(e) => setComment(e.target.value)} style={{ color: s.commentsText, background: s.commentsBackground, borderColor: s.commentsBorder, borderWidth: `${s.commentsBorderWidth}px`, fontFamily: s.commentsFont, fontSize: `${s.commentsFontSize}px`, fontWeight: s.commentsFontWeight, fontStyle: s.commentsItalic ? "italic" : "normal", textAlign: s.commentsAlign }}/>} {!hasSelection && <p className="mt-2 text-[10px] text-red-500">Choose an option to continue.</p>}
          <button disabled={!hasSelection} className="flex items-center disabled:cursor-not-allowed disabled:opacity-50" style={{ width: s.ctaFull ? "100%" : `${s.ctaWidth}px`, minHeight: `${s.ctaHeight}px`, margin: `${s.ctaMarginTop}px ${s.ctaMarginRight}px ${s.ctaMarginBottom}px ${s.ctaMarginLeft}px`, background: s.ctaBackground, color: s.ctaText, borderColor: s.ctaBorder, borderWidth: `${s.ctaBorderWidth}px`, borderRadius: `${s.ctaRadiusTL}px ${s.ctaRadiusTR}px ${s.ctaRadiusBR}px ${s.ctaRadiusBL}px`, fontFamily: s.ctaFont, fontSize: `${s.ctaFontSize}px`, fontWeight: s.ctaFontWeight, fontStyle: s.ctaItalic ? "italic" : "normal", textAlign: s.ctaAlign, justifyContent: s.ctaAlign === "center" ? "center" : s.ctaAlign === "right" ? "flex-end" : "space-between", gap: "12px", padding: "0 14px" }} onClick={next}>{safeStep === state.questions.length - 1 ? state.submitText : "Continue"}<span>→</span></button>
        </div>
      </> : <CompletionView state={state} styling={s} widgetStyle={widgetStyle} onRestart={() => { setStep(0); setDone(false); setSelected({}); setComment(""); }}/>}<div className="pb-3 text-center text-[9px] text-slate-400">Powered by <b className="text-brand-dark">appversal</b></div>
    </div>
  </div>;
}

function CompletionView({ state, styling: s, widgetStyle, onRestart }) {
  if (!state.thankYou.enabled) return <div className="flex min-h-[570px] flex-col items-center justify-center p-5 text-center" style={widgetStyle}><div className="mb-4 grid size-12 place-items-center rounded-full bg-green-50 text-2xl text-brand-dark">✓</div><h2 className="font-display text-xl font-bold">Survey complete</h2><button className="mt-5 text-xs text-brand-dark" onClick={onRestart}>Preview again</button></div>;
  const ty = state.thankYou;
  return <div className="flex min-h-[570px] flex-col items-center justify-center p-5 text-center" style={widgetStyle}><div className="mb-5 grid size-12 place-items-center rounded-full bg-green-50 text-2xl text-brand-dark">✓</div>{ty.media && (ty.media.type === "application/json" ? <LottiePreview src={ty.media.url} width={s.thankImageWidth} height={s.thankImageHeight}/> : <img className="rounded-xl object-contain" style={{ width: `${s.thankImageWidth}px`, height: `${s.thankImageHeight}px`, marginBottom: `${s.thankImageMargin}px` }} src={ty.media.url} alt=""/>)}<h2 className="font-display" style={{ color: s.thankTitleColor, fontFamily: s.thankTitleFont, fontSize: `${s.thankTitleSize}px`, fontWeight: s.thankTitleWeight, fontStyle: s.thankTitleItalic ? "italic" : "normal", textAlign: s.thankTitleAlign, margin: `${s.thankTitleMarginTop}px 0 ${s.thankTitleMarginBottom}px` }}>{ty.title}</h2><p style={{ color: s.thankSubtitleColor, fontFamily: s.thankSubtitleFont, fontSize: `${s.thankSubtitleSize}px`, fontWeight: s.thankSubtitleWeight, fontStyle: s.thankSubtitleItalic ? "italic" : "normal", textAlign: s.thankSubtitleAlign, margin: `${s.thankSubtitleMarginTop}px 0 ${s.thankSubtitleMarginBottom}px` }}>{ty.description}</p>{ty.buttonText && <button className="flex items-center justify-between text-left" style={{ width: s.thankButtonFull ? "100%" : `${s.thankButtonWidth}px`, minHeight: `${s.thankButtonHeight}px`, marginTop: `${s.thankButtonMarginTop}px`, marginBottom: `${s.thankButtonMarginBottom}px`, background: s.thankButtonBackground, color: s.thankButtonText, borderColor: s.thankButtonBorder, borderWidth: `${s.thankButtonBorderWidth}px`, borderRadius: `${s.thankButtonRadius}px`, fontFamily: s.thankButtonFont, fontSize: `${s.thankButtonSize}px`, fontWeight: s.thankButtonWeight, fontStyle: s.thankButtonItalic ? "italic" : "normal", textAlign: s.thankButtonAlign, padding: "0 14px" }} onClick={() => ty.redirectUrl && window.open(ty.redirectUrl, "_blank")}>{ty.buttonText}<span>↗</span></button>}<button className="mt-4 text-[11px] text-brand-dark" onClick={onRestart}>Preview again</button></div>;
}
