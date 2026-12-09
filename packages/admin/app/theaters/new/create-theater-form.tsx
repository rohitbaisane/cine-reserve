"use client";

import Link from "next/link";
import { useActionState } from "react";
import { createTheaterAction } from "../actions";
import type { CreateTheaterState } from "@/lib/theaters";

const initialState: CreateTheaterState = {};

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="field-error">{messages[0]}</p>;
}

export function CreateTheaterForm() {
  const [state, formAction, pending] = useActionState(createTheaterAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form className="form-card" action={formAction}>
      <h1>Add a theater</h1>
      <p className="lede">This location is stored through the theaters API.</p>
      {state.error ? <p className="form-error">{state.error}</p> : null}

      <label className="field">
        <span>Name</span>
        <input name="name" required />
        <FieldError messages={errors?.name} />
      </label>

      <label className="field">
        <span>City</span>
        <input name="city" required />
        <FieldError messages={errors?.city} />
      </label>

      <label className="field">
        <span>Address</span>
        <textarea name="address" rows={3} required />
        <FieldError messages={errors?.address} />
      </label>

      <div className="actions">
        <Link className="button secondary" href="/theaters">
          Cancel
        </Link>
        <button className="button" type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save theater"}
        </button>
      </div>
    </form>
  );
}
