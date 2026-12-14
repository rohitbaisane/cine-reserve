"use client";

import { useActionState } from "react";
import { TrashIcon } from "../trash-icon";
import { deleteMovieAction, type DeleteMovieState } from "./actions";

const initialState: DeleteMovieState = {};

export function DeleteMovieButton({ id, title }: { id: string; title: string }) {
  const [state, formAction, pending] = useActionState(deleteMovieAction, initialState);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (!window.confirm(`Delete ${title}? This cannot be undone.`)) {
      event.preventDefault();
    }
  }

  return (
    <form className="record-delete" action={formAction} onSubmit={onSubmit}>
      <input type="hidden" name="id" value={id} />
      <button className="icon-button" type="submit" aria-label={`Delete ${title}`} disabled={pending}>
        <TrashIcon />
      </button>
      {state.error ? <p className="field-error">{state.error}</p> : null}
    </form>
  );
}
