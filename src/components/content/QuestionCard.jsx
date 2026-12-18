import { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import {
  FormField,
  SelectInput,
  TextArea,
  TextInput,
} from "../common/FormField";
import { Toggle } from "../common/Toggle";
export function QuestionCard({ question, index, state, dispatch }) {
  const [open, setOpen] = useState(true);
  const update = (field, value) =>
    dispatch({ type: "UPDATE_QUESTION", id: question.id, field, value });
  return (
    <article className="mb-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5">
        <div>
          <span className="text-[10px] font-bold tracking-[1.3px] text-green-600">
            QUESTION {String(index + 1).padStart(2, "0")}
          </span>
          <b className="block text-[13px]">
            {question.title || "Untitled question"}
          </b>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="text-[11px] text-slate-500"
            onClick={() => setOpen(!open)}
          >
            {open ? "Collapse" : "Edit"}
          </button>
          {state.questions.length > 1 && (
            <button
              className="p-1 text-slate-400"
              onClick={() =>
                dispatch({ type: "REMOVE_QUESTION", id: question.id })
              }
              aria-label="Delete question"
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>
      </div>
      {open && (
        <div className="px-4 pb-4">
          <FormField label="Question title">
            <TextInput
              value={question.title}
              onChange={(e) => update("title", e.target.value)}
            />
          </FormField>
          <FormField label="Description">
            <TextArea
              value={question.subtitle}
              onChange={(e) => update("subtitle", e.target.value)}
            />
          </FormField>
          <div className="mb-2 mt-4 flex items-center justify-between text-xs font-semibold">
            <b>Answer options</b>
            <small className="font-normal text-slate-400">
              Minimum 2 options
            </small>
          </div>
          {question.options.map((option) => (
            <div className="mb-1.5 flex items-center gap-1.5" key={option.id}>
              <span className="text-slate-300">⋮⋮</span>
              <TextInput
                value={option.label}
                onChange={(e) =>
                  dispatch({
                    type: "UPDATE_OPTION",
                    qid: question.id,
                    oid: option.id,
                    value: e.target.value,
                  })
                }
              />
              <button
                className="p-1 text-slate-400 disabled:opacity-30"
                disabled={question.options.length <= 2}
                onClick={() =>
                  dispatch({
                    type: "REMOVE_OPTION",
                    qid: question.id,
                    oid: option.id,
                  })
                }
                aria-label="Delete option"
              >
                <X size={16} />
              </button>
            </div>
          ))}
          <button
            className="flex items-center gap-1 py-2 text-xs font-semibold text-brand-dark"
            onClick={() => dispatch({ type: "ADD_OPTION", id: question.id })}
          >
            <Plus size={15} />
            Add option
          </button>
          <div className="mt-3 flex items-center justify-between">
            <span>
              <b className="block text-xs">Additional comments</b>
              <small className="mt-1 block text-[11px] text-slate-400">
                Let respondents add context
              </small>
            </span>
            <Toggle
              checked={question.comments}
              label="Toggle additional comments"
              onChange={() =>
                dispatch({ type: "TOGGLE_COMMENTS", id: question.id })
              }
            />
          </div>
          <div className="mt-3 rounded-lg bg-slate-50 px-3">
            <div className="flex items-center justify-between py-2">
              <span>
                <b className="block text-xs">Conditional logic</b>
                <small className="mt-1 block text-[11px] text-slate-400">
                  Jump based on an answer
                </small>
              </span>
              <Toggle
                checked={question.logic.enabled}
                label="Toggle conditional logic"
                onChange={() =>
                  dispatch({
                    type: "LOGIC",
                    id: question.id,
                    value: { enabled: !question.logic.enabled },
                  })
                }
              />
            </div>
          {question.logic.enabled && (
              <div className="grid gap-2 pb-3 sm:grid-cols-2">
                <SelectInput
                  value={question.logic.optionId}
                  onChange={(e) =>
                    dispatch({
                      type: "LOGIC",
                      id: question.id,
                      value: { optionId: e.target.value },
                    })
                  }
                >
                  <option value="">Choose an answer</option>
                  {question.options.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </SelectInput>
                <SelectInput
                  value={question.logic.destinationId}
                  onChange={(e) =>
                    dispatch({
                      type: "LOGIC",
                      id: question.id,
                      value: { destinationId: e.target.value },
                    })
                  }
                >
                  <option value="">Go to question...</option>
                  {state.questions
                    .filter((q) => q.id !== question.id)
                    .map((q, i) => (
                      <option key={q.id} value={q.id}>
                        Question {i + 1}
                      </option>
                    ))}
                </SelectInput>
              </div>
            )}
          {question.logic.enabled && (!question.logic.optionId || !question.logic.destinationId) && (
            <p className="pb-3 text-[11px] text-amber-600">Choose both an answer and a destination question to activate this condition.</p>
          )}
          </div>
        </div>
      )}
    </article>
  );
}
