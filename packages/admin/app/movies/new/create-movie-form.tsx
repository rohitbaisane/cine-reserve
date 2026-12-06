"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";
import { createMovieAction, createPosterUpload } from "../actions";
import type { CreateMovieState } from "@/lib/movies";
import { POSTER_ACCEPT, posterFileError } from "@/lib/poster";

const initialState: CreateMovieState = {};

function FieldError({ messages }: { messages?: string[] }) {
  if (!messages?.length) return null;
  return <p className="field-error">{messages[0]}</p>;
}

export function CreateMovieForm() {
  const [state, formAction, pending] = useActionState(createMovieAction, initialState);
  const posterInput = useRef<HTMLInputElement>(null);
  const [posterFile, setPosterFile] = useState<File | null>(null);
  const [posterPreview, setPosterPreview] = useState<string | null>(null);
  const [uploadedKey, setUploadedKey] = useState<{ file: File; key: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const errors = state.fieldErrors;
  const busy = uploading || pending;

  useEffect(() => {
    if (!posterFile) {
      setPosterPreview(null);
      return;
    }
    const url = URL.createObjectURL(posterFile);
    setPosterPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [posterFile]);

  function selectPoster(file: File | null) {
    if (!file && posterInput.current) posterInput.current.value = "";
    setPosterFile(file);
    setUploadError(file ? posterFileError(file) : null);
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    let posterKey: string | undefined;

    if (posterFile) {
      const problem = posterFileError(posterFile);
      if (problem) {
        setUploadError(problem);
        return;
      }

      posterKey = uploadedKey?.file === posterFile ? uploadedKey.key : undefined;
      if (!posterKey) {
        setUploading(true);
        setUploadError(null);
        try {
          const presign = await createPosterUpload({
            contentType: posterFile.type,
            contentLength: posterFile.size,
          });
          if (!presign.ok) {
            setUploadError(presign.error);
            return;
          }

          const body = new FormData();
          for (const [name, value] of Object.entries(presign.fields)) {
            body.append(name, value);
          }
          body.append("file", posterFile);

          const uploaded = await fetch(presign.url, { method: "POST", body });
          if (!uploaded.ok) {
            setUploadError("The poster could not be uploaded.");
            return;
          }

          posterKey = presign.key;
          setUploadedKey({ file: posterFile, key: presign.key });
        } catch {
          setUploadError("The poster could not be uploaded.");
          return;
        } finally {
          setUploading(false);
        }
      }
    }

    const formData = new FormData(form);
    if (posterKey) formData.set("poster_key", posterKey);
    formAction(formData);
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <h1>Add a movie</h1>
      <p className="lede">This title is stored through the movies API.</p>
      {state.error ? <p className="form-error">{state.error}</p> : null}

      <label className="field">
        <span>Title</span>
        <input name="title" required />
        <FieldError messages={errors?.title} />
      </label>

      <label className="field">
        <span>Description</span>
        <textarea name="description" rows={3} maxLength={200} />
        <FieldError messages={errors?.description} />
      </label>

      <div className="grid">
        <label className="field">
          <span>Release date</span>
          <input name="release_date" type="date" required />
          <FieldError messages={errors?.release_date} />
        </label>
        <label className="field">
          <span>Runtime (minutes)</span>
          <input name="runtime_mins" type="number" min={1} step={1} required />
          <FieldError messages={errors?.runtime_mins} />
        </label>
      </div>

      <label className="field">
        <span>Languages</span>
        <input name="languages" placeholder="English, Hindi" required />
        <p className="hint">Separate languages with commas.</p>
        <FieldError messages={errors?.languages} />
      </label>

      <div className="field">
        <label>
          <span>Poster</span>
          <input
            ref={posterInput}
            type="file"
            accept={POSTER_ACCEPT}
            disabled={busy}
            onChange={(event) => selectPoster(event.target.files?.[0] ?? null)}
          />
        </label>
        <p className="hint">JPEG, PNG, or WebP. Up to 5 MB.</p>
        {posterPreview ? <img className="poster-preview" src={posterPreview} alt="" /> : null}
        {posterFile ? (
          <button className="text-button" type="button" onClick={() => selectPoster(null)} disabled={busy}>
            Remove poster
          </button>
        ) : null}
        {uploadError ? <p className="field-error">{uploadError}</p> : null}
        <FieldError messages={errors?.poster_url} />
      </div>

      <div className="actions">
        <Link className="button secondary" href="/movies">
          Cancel
        </Link>
        <button className="button" type="submit" disabled={busy}>
          {uploading ? "Uploading poster…" : pending ? "Saving…" : "Save movie"}
        </button>
      </div>
    </form>
  );
}
