"use client";

import { useActionState } from "react";
import { TrashIcon } from "../../../trash-icon";
import { deleteShowAction, type DeleteShowState } from "./actions";

const initialState: DeleteShowState = {};

export function DeleteShowButton({
  id,
  movieId,
  label,
}: {
  id: number;
  movieId: string;
  label: string;
}) {
  const [state, formAction, pending] = useActionState(deleteShowAction, initialState);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (!window.confirm(`Delete ${label}? This cannot be undone.`)) {
      event.preventDefault();
    }
  }

  return (
    <form className="inline-form" action={formAction} onSubmit={onSubmit}>
      <input type="hidden" name="movieId" value={movieId} />
      <input type="hidden" name="id" value={id} />
      <button className="icon-button" type="submit" aria-label={`Delete ${label}`} disabled={pending}>
        <TrashIcon />
      </button>
      {state.error ? <p className="field-error">{state.error}</p> : null}
    </form>
  );
}
