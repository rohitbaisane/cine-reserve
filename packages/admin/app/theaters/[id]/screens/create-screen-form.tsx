"use client";

import { useActionState } from "react";
import { createScreenAction } from "./actions";
import { SCREEN_CAPACITY } from "@/lib/seat-layout";
import type { CreateScreenState } from "@/lib/screens";

const initialState: CreateScreenState = {};

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="field-error">{messages[0]}</p>;
}

export function CreateScreenForm({ theaterId }: { theaterId: number }) {
  const [state, formAction, pending] = useActionState(createScreenAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form className="form-card" action={formAction}>
      <h2>Add a screen</h2>
      <p className="lede">This auditorium is stored through the screens API.</p>
      {state.error ? <p className="form-error">{state.error}</p> : null}
      <input type="hidden" name="theaterId" value={theaterId} />

      <div className="grid">
        <label className="field">
          <span>Name</span>
          <input name="name" required />
          <FieldError messages={errors?.name} />
        </label>
        <label className="field">
          <span>Capacity</span>
          <input name="capacity" type="number" value={SCREEN_CAPACITY} readOnly />
          <p className="hint">Fixed by the shared seat layout.</p>
          <FieldError messages={errors?.capacity} />
        </label>
      </div>

      <div className="actions">
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save screen"}
        </button>
      </div>
    </form>
  );
}
