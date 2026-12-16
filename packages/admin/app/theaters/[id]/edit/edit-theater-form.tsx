"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updateTheaterAction } from "../../actions";
import type { CreateTheaterState, Theater } from "@/lib/theaters";

const initialState: CreateTheaterState = {};

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="field-error">{messages[0]}</p>;
}

export function EditTheaterForm({ theater }: { theater: Theater }) {
  const [state, formAction, pending] = useActionState(updateTheaterAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form className="form-card" action={formAction}>
      <h1>Edit theater</h1>
      <p className="lede">Changes are saved through the theaters API.</p>
      {state.error ? <p className="form-error">{state.error}</p> : null}
      <input type="hidden" name="id" value={theater.id} />

      <label className="field">
        <span>Name</span>
        <input name="name" defaultValue={theater.name} required />
        <FieldError messages={errors?.name} />
      </label>

      <label className="field">
        <span>City</span>
        <input name="city" defaultValue={theater.city} required />
        <FieldError messages={errors?.city} />
      </label>

      <label className="field">
        <span>Address</span>
        <textarea name="address" rows={3} defaultValue={theater.address} required />
        <FieldError messages={errors?.address} />
      </label>

      <div className="actions">
        <Link className="button secondary" href={`/theaters/${theater.id}`}>
          Cancel
        </Link>
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  );
}
