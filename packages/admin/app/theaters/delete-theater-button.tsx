"use client";

import { useActionState } from "react";
import { TrashIcon } from "../trash-icon";
import { deleteTheaterAction } from "./actions";
import type { DeleteTheaterState } from "@/lib/theaters";

const initialState: DeleteTheaterState = {};

export function DeleteTheaterButton({ id, name }: { id: number; name: string }) {
  const [state, formAction, pending] = useActionState(deleteTheaterAction, initialState);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) {
      event.preventDefault();
    }
  }

  return (
    <form className="record-delete" action={formAction} onSubmit={onSubmit}>
      <input type="hidden" name="id" value={id} />
      <button className="icon-button" type="submit" aria-label={`Delete ${name}`} disabled={pending}>
        <TrashIcon />
      </button>
      {state.error ? <p className="field-error">{state.error}</p> : null}
    </form>
  );
}
