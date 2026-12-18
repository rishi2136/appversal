import { createContext, useContext, useReducer } from "react";

const uid = (prefix = "id") =>
  `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
const question = (title, subtitle, options) => ({
  id: uid("q"),
  title,
  subtitle,
  options: options.map((label) => ({ id: uid("o"), label })),
  comments: false,
  logic: { enabled: false, optionId: "", destinationId: "" },
});
export const initialState = {
  tab: "content",
  questions: [
    question(
      "What matters most to you?",
      "Help us personalize your experience.",
      ["Ease of use", "Value for money", "Design"],
    ),
    question(
      "How likely are you to recommend us?",
      "Your honest feedback helps us grow.",
      ["Very likely", "Maybe", "Not likely"],
    ),
  ],
  submitText: "Continue",
  thankYou: {
    enabled: true,
    title: "Thank you for sharing!",
    description: "Your response has been recorded. We appreciate your time.",
    buttonText: "Explore AppVersal",
    redirectUrl: "",
    media: null,
  },
  styling: {
    background: "#ffffff", backdrop: "#f6f5f8", backdropOpacity: 100, displayDelay: 0,
    radiusTL: 18, radiusTR: 18, radiusBR: 18, radiusBL: 18,
    titleColor: "#17211b", titleFont: "Space Grotesk", titleSize: 22, titleWeight: 700,
    titleBold: true, titleItalic: false, titleUnderline: false, titleAlign: "left", titleMarginTop: 0, titleMarginBottom: 8, titleMarginLeft: 0, titleMarginRight: 0,
    subtitleColor: "#66736b", subtitleFont: "DM Sans", subtitleSize: 12, subtitleWeight: 400, subtitleItalic: false, subtitleAlign: "left", subtitleMarginTop: 0, subtitleMarginBottom: 24, subtitleMarginLeft: 0, subtitleMarginRight: 0,
    optionLayout: "radio", optionHeight: 48, bulletSpacing: 10, optionSpacing: 10, optionRadius: 10,
    selectedBorder: "#25be5a", selectedText: "#169947", selectedBackground: "#ecfbf1", selectedBorderWidth: 1, selectedRadius: "", selectedFont: "DM Sans", selectedFontSize: 12, selectedFontWeight: 500, selectedItalic: false, selectedAlign: "left",
    unselectedBorder: "#e5e7eb", unselectedText: "#26352b", unselectedBackground: "#ffffff", unselectedBorderWidth: 1, unselectedRadius: "", unselectedFont: "DM Sans", unselectedFontSize: 12, unselectedFontWeight: 400, unselectedItalic: false, unselectedAlign: "left",
    commentsBorder: "#e0e8e1", commentsText: "#26352b", commentsBackground: "#f8faf8", commentsBorderWidth: 1, commentsFont: "DM Sans", commentsFontSize: 11, commentsFontWeight: 400, commentsItalic: false, commentsAlign: "left",
    ctaFull: true, ctaBorder: "#25be5a", ctaBackground: "#25be5a", ctaText: "#ffffff", ctaFont: "DM Sans", ctaFontSize: 12, ctaFontWeight: 700, ctaItalic: false, ctaHeight: 44, ctaWidth: 100, ctaBorderWidth: 1, ctaRadiusTL: 10, ctaRadiusTR: 10, ctaRadiusBR: 10, ctaRadiusBL: 10, ctaAlign: "left", ctaMarginTop: 16, ctaMarginBottom: 0, ctaMarginLeft: 0, ctaMarginRight: 0,
    showCross: true, crossStyle: "minimal", crossColor: "#8a968f", crossFill: "transparent", crossStroke: "#8a968f", crossSize: 17, crossMarginTop: 0, crossMarginBottom: 0, crossMarginLeft: 0, crossMarginRight: 0, customCrossIcon: null,
    thankTitleColor: "#17211b", thankTitleFont: "Space Grotesk", thankTitleSize: 22, thankTitleWeight: 700, thankTitleItalic: false, thankTitleAlign: "center", thankTitleMarginTop: 0, thankTitleMarginBottom: 8,
    thankSubtitleColor: "#66736b", thankSubtitleFont: "DM Sans", thankSubtitleSize: 12, thankSubtitleWeight: 400, thankSubtitleItalic: false, thankSubtitleAlign: "center", thankSubtitleMarginTop: 0, thankSubtitleMarginBottom: 8,
    thankImageWidth: 180, thankImageHeight: 130, thankImageMargin: 16,
    thankButtonFull: true, thankButtonBorder: "#25be5a", thankButtonText: "#ffffff", thankButtonBackground: "#25be5a", thankButtonFont: "DM Sans", thankButtonSize: 12, thankButtonWeight: 700, thankButtonItalic: false, thankButtonHeight: 44, thankButtonWidth: 100, thankButtonBorderWidth: 1, thankButtonRadius: 10, thankButtonAlign: "left", thankButtonMarginTop: 16, thankButtonMarginBottom: 0,
  },
};
export const reducer = (state, action) => {
  const updateQuestion = (id, fn) => ({
    ...state,
    questions: state.questions.map((q) => (q.id === id ? fn(q) : q)),
  });
  switch (action.type) {
    case "TAB":
      return { ...state, tab: action.value };
    case "ADD_QUESTION":
      return {
        ...state,
        questions: [
          ...state.questions,
          question("New survey question", "Add a helpful description.", [
            "Option 1",
            "Option 2",
          ]),
        ],
      };
    case "REMOVE_QUESTION":
      return state.questions.length <= 1
        ? state
        : {
            ...state,
            questions: state.questions.filter((q) => q.id !== action.id),
          };
    case "UPDATE_QUESTION":
      return updateQuestion(action.id, (q) => ({
        ...q,
        [action.field]: action.value,
      }));
    case "ADD_OPTION":
      return updateQuestion(action.id, (q) => ({
        ...q,
        options: [
          ...q.options,
          { id: uid("o"), label: `Option ${q.options.length + 1}` },
        ],
      }));
    case "UPDATE_OPTION":
      return updateQuestion(action.qid, (q) => ({
        ...q,
        options: q.options.map((o) =>
          o.id === action.oid ? { ...o, label: action.value } : o,
        ),
      }));
    case "REMOVE_OPTION":
      return updateQuestion(action.qid, (q) =>
        q.options.length <= 2
          ? q
          : {
              ...q,
              options: q.options.filter((o) => o.id !== action.oid),
              logic:
                q.logic.optionId === action.oid
                  ? { ...q.logic, optionId: "" }
                  : q.logic,
            },
      );
    case "TOGGLE_COMMENTS":
      return updateQuestion(action.id, (q) => ({
        ...q,
        comments: !q.comments,
      }));
    case "LOGIC":
      return updateQuestion(action.id, (q) => ({
        ...q,
        logic: { ...q.logic, ...action.value },
      }));
    case "SUBMIT_TEXT":
      return { ...state, submitText: action.value };
    case "THANK_YOU":
      return { ...state, thankYou: { ...state.thankYou, ...action.value } };
    case "STYLE":
      return { ...state, styling: { ...state.styling, ...action.value } };
    default:
      return state;
  }
};
const SurveyContext = createContext(null);
export function SurveyProvider({ children }) {
  const value = useReducer(reducer, initialState);
  return (
    <SurveyContext.Provider value={value}>{children}</SurveyContext.Provider>
  );
}
export function useSurvey() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurvey must be used inside SurveyProvider");
  return ctx;
}
