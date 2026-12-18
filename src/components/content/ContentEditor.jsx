import { FileText, Plus, Rocket } from "lucide-react";
import { useSurvey } from "../../context/SurveyContext";
import { FormField, TextInput } from "../common/FormField";
import { Section } from "../common/Section";
import { QuestionCard } from "./QuestionCard";
import { ThankYouEditor } from "./ThankYouEditor";
export function ContentEditor() {
  const [state, dispatch] = useSurvey();
  const resizeQuestions = (value) => {
    const count = Math.max(1, Number(value));
    if (count > state.questions.length)
      for (let i = state.questions.length; i < count; i++)
        dispatch({ type: "ADD_QUESTION" });
    else
      for (let i = state.questions.length; i > count; i--)
        dispatch({ type: "REMOVE_QUESTION", id: state.questions[i - 1].id });
  };
  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-start justify-between">
        <div>
          <p className="mb-1.5 text-[10px] font-bold tracking-[1.3px] text-green-600">
            CONTENT EDITOR
          </p>
          <h1 className="font-display text-2xl font-bold text-slate-900">
            Build your survey
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create a clear path to meaningful customer insight.
          </p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2.5 text-xs font-semibold text-white">
          <Rocket size={15} />
          Publish
        </button>
      </div>
      <Section title="Introduction" icon={FileText}>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Survey questions">
            <TextInput
              type="number"
              min="1"
              value={state.questions.length}
              onChange={(e) => resizeQuestions(e.target.value)}
            />
          </FormField>
          <FormField label="Submit button text">
            <TextInput
              value={state.submitText}
              onChange={(e) =>
                dispatch({ type: "SUBMIT_TEXT", value: e.target.value })
              }
            />
          </FormField>
        </div>
      </Section>
      {state.questions.map((question, index) => (
        <QuestionCard
          key={question.id}
          question={question}
          index={index}
          state={state}
          dispatch={dispatch}
        />
      ))}
      <button
        className="mb-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-green-300 bg-green-50 py-2.5 text-xs font-semibold text-brand-dark"
        onClick={() => dispatch({ type: "ADD_QUESTION" })}
      >
        <Plus size={17} />
        Add question
      </button>
      <ThankYouEditor state={state} dispatch={dispatch} />
    </div>
  );
}
