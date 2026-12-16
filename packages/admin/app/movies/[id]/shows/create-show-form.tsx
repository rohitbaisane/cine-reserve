"use client";

import { useActionState } from "react";
import { DateField } from "@/components/date-field";
import { formatSlot, TIME_SLOTS } from "@/lib/time-slots";
import { createShowAction } from "./actions";
import type { CreateShowState } from "@/lib/shows";
import type { Theater } from "@/lib/theaters";

const initialState: CreateShowState = {};
const formats = ["2D", "3D", "IMAX"];

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="field-error">{messages[0]}</p>;
}

export function CreateShowForm({
  movieId,
  languages,
  theaters,
}: {
  movieId: string;
  languages: string[];
  theaters: Theater[];
}) {
  const [state, formAction, pending] = useActionState(createShowAction, initialState);
  const errors = state.fieldErrors;

  return (
    <form className="form-card" action={formAction}>
      <h2>Add a show</h2>
      <p className="lede">Pick the day, then the start and end times.</p>
      {state.error ? <p className="form-error">{state.error}</p> : null}
      <input type="hidden" name="movieId" value={movieId} />

      <div className="grid">
        <label className="field">
          <span>Theater</span>
          <select name="theaterId" required defaultValue="">
            <option value="" disabled>
              Choose a theater
            </option>
            {theaters.map((theater) => (
              <option key={theater.id} value={theater.id}>
                {theater.name} · {theater.city}
              </option>
            ))}
          </select>
          <FieldError messages={errors?.theaterId} />
        </label>

        <label className="field">
          <span>Screen id</span>
          <input name="screenId" type="number" min={1} step={1} required />
          <p className="hint">The numeric id of a screen at that theater.</p>
          <FieldError messages={errors?.screenId} />
        </label>
      </div>

      <label className="field">
        <span>Date</span>
        <DateField name="showDate" />
        <FieldError messages={errors?.showDate} />
      </label>

      <div className="grid">
        <label className="field">
          <span>Starts</span>
          <select name="startClock" required defaultValue="">
            <option value="" disabled>
              Choose a time
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {formatSlot(slot)}
              </option>
            ))}
          </select>
          <FieldError messages={errors?.startClock ?? errors?.startTime} />
        </label>
        <label className="field">
          <span>Ends</span>
          <select name="endClock" required defaultValue="">
            <option value="" disabled>
              Choose a time
            </option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {formatSlot(slot)}
              </option>
            ))}
          </select>
          <FieldError messages={errors?.endClock ?? errors?.endTime} />
        </label>
      </div>

      <div className="grid">
        <label className="field">
          <span>Language</span>
          <input name="language" list="show-languages" required />
          <datalist id="show-languages">
            {languages.map((language) => (
              <option key={language} value={language} />
            ))}
          </datalist>
          <FieldError messages={errors?.language} />
        </label>
        <label className="field">
          <span>Format</span>
          <select name="format" required defaultValue="2D">
            {formats.map((format) => (
              <option key={format} value={format}>
                {format}
              </option>
            ))}
          </select>
          <FieldError messages={errors?.format} />
        </label>
      </div>

      <div className="actions">
        <button className="button" type="submit" disabled={pending || theaters.length === 0}>
          {pending ? "Saving…" : "Save show"}
        </button>
      </div>
    </form>
  );
}
