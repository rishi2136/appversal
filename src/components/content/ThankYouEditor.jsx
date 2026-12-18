import { Sparkles } from "lucide-react";
import { Section } from "../common/Section";
import { FormField, TextArea, TextInput } from "../common/FormField";
import { Toggle } from "../common/Toggle";
import { MediaUpload } from "./MediaUpload";
export function ThankYouEditor({ state, dispatch }) {
  const ty = state.thankYou;
  return (
    <Section title="Thank you page" icon={Sparkles}>
      <div className="flex items-center justify-between pt-3">
        <span>
          <b className="block text-xs">Show thank you page</b>
          <small className="mt-1 block text-[11px] text-slate-400">
            Display a custom completion screen
          </small>
        </span>
        <Toggle
          checked={ty.enabled}
          label="Toggle thank you page"
          onChange={() =>
            dispatch({ type: "THANK_YOU", value: { enabled: !ty.enabled } })
          }
        />
      </div>
      {ty.enabled && (
        <>
          <FormField label="Title">
            <TextInput
              value={ty.title}
              onChange={(e) =>
                dispatch({
                  type: "THANK_YOU",
                  value: { title: e.target.value },
                })
              }
            />
          </FormField>
          <FormField label="Description">
            <TextArea
              value={ty.description}
              onChange={(e) =>
                dispatch({
                  type: "THANK_YOU",
                  value: { description: e.target.value },
                })
              }
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Button text">
              <TextInput
                value={ty.buttonText}
                onChange={(e) =>
                  dispatch({
                    type: "THANK_YOU",
                    value: { buttonText: e.target.value },
                  })
                }
              />
            </FormField>
            <FormField label="Redirect URL">
              <TextInput
                placeholder="https://example.com"
                value={ty.redirectUrl}
                onChange={(e) =>
                  dispatch({
                    type: "THANK_YOU",
                    value: { redirectUrl: e.target.value },
                  })
                }
              />
            </FormField>
          </div>
          <MediaUpload
            media={ty.media}
            onChange={(media) =>
              dispatch({ type: "THANK_YOU", value: { media } })
            }
          />
        </>
      )}
    </Section>
  );
}
