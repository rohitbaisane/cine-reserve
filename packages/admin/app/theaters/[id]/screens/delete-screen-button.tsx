"use client";

import { useActionState } from "react";
import { TrashIcon } from "../../../trash-icon";
import { deleteScreenAction, type DeleteScreenState } from "./actions";

const initialState: DeleteScreenState = {};

export function DeleteScreenButton({
  id,
  theaterId,
  name,
}: {
  id: number;
  theaterId: number;
  name: string;
}) {
  const [state, formAction, pending] = useActionState(deleteScreenAction, initialState);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) {
      event.preventDefault();
    }
  }

  return (
    <form className="inline-form" action={formAction} onSubmit={onSubmit}>
      <input type="hidden" name="theaterId" value={theaterId} />
      <input type="hidden" name="id" value={id} />
      <button className="icon-button" type="submit" aria-label={`Delete ${name}`} disabled={pending}>
        <TrashIcon />
      </button>
      {state.error ? <p className="field-error">{state.error}</p> : null}
    </form>
  );
}
