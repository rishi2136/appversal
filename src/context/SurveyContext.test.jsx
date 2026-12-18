import { describe, expect, it } from "vitest";
import { initialState, reducer } from "./SurveyContext";

describe("survey configuration reducer", () => {
  it("adds and removes questions while preserving existing question data", () => {
    const originalTitle = initialState.questions[0].title;
    const added = reducer(initialState, { type: "ADD_QUESTION" });
    expect(added.questions).toHaveLength(3);
    expect(added.questions[0].title).toBe(originalTitle);
    const removed = reducer(added, { type: "REMOVE_QUESTION", id: added.questions[2].id });
    expect(removed.questions).toHaveLength(2);
  });

  it("enforces a minimum of two options", () => {
    const question = initialState.questions[0];
    const first = reducer(initialState, { type: "REMOVE_OPTION", qid: question.id, oid: question.options[0].id });
    expect(first.questions[0].options).toHaveLength(2);
    const twoOptionState = reducer(first, { type: "REMOVE_OPTION", qid: question.id, oid: question.options[1].id });
    expect(twoOptionState.questions[0].options).toHaveLength(2);
  });

  it("updates content, logic, and styling through immutable actions", () => {
    const question = initialState.questions[0];
    const updated = reducer(initialState, { type: "UPDATE_QUESTION", id: question.id, field: "title", value: "Updated title" });
    const withLogic = reducer(updated, { type: "LOGIC", id: question.id, value: { enabled: true, optionId: question.options[0].id, destinationId: initialState.questions[1].id } });
    const withStyle = reducer(withLogic, { type: "STYLE", value: { titleItalic: true, radiusTL: 4 } });
    expect(withStyle.questions[0].title).toBe("Updated title");
    expect(withStyle.questions[0].logic.destinationId).toBe(initialState.questions[1].id);
    expect(withStyle.styling.titleItalic).toBe(true);
    expect(withStyle.styling.radiusTL).toBe(4);
  });
});
