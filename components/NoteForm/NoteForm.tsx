'use client';

import { useId, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createNote } from '@/lib/api';
import { useNoteStore } from '@/lib/store/noteStore';
import { NOTE_TAGS, type NoteTag } from '@/types/note';
import css from './NoteForm.module.css';

export default function NoteForm() {
  const fieldId = useId();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteStore();
  const [titleError, setTitleError] = useState('');

  const { mutate, isPending, isError } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      void queryClient.invalidateQueries({ queryKey: ['notes'] });
      router.back();
    },
  });

  function handleSubmit(formData: FormData) {
    const title = String(formData.get('title') ?? '').trim();
    if (title.length < 3) {
      setTitleError(title ? 'Title must be at least 3 characters' : 'Title is required');
      return;
    }
    mutate({ ...draft, title });
  }

  return (
    <form className={css.form}>
      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-title`}>Title</label>
        <input
          required
          maxLength={50}
          value={draft.title}
          aria-invalid={Boolean(titleError)}
          onChange={(event) => {
            setTitleError('');
            setDraft({ title: event.target.value });
          }}
          disabled={isPending}
          type="text"
          name="title"
          id={`${fieldId}-title`}
          className={css.input}
        />
        {titleError && (
          <span role="alert" className={css.error}>
            {titleError}
          </span>
        )}
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-content`}>Content</label>
        <textarea
          disabled={isPending}
          maxLength={500}
          value={draft.content}
          onChange={(event) => setDraft({ content: event.target.value })}
          name="content"
          id={`${fieldId}-content`}
          className={css.textarea}
          rows={8}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor={`${fieldId}-tag`}>Tag</label>
        <select
          disabled={isPending}
          required
          value={draft.tag}
          onChange={(event) => setDraft({ tag: event.target.value as NoteTag })}
          name="tag"
          id={`${fieldId}-tag`}
          className={css.select}
        >
          {NOTE_TAGS.map((tag) => (
            <option key={tag} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {isError && (
        <span role="alert" className={css.error}>
          Could not create note. Please try again.
        </span>
      )}
      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          disabled={isPending}
          onClick={() => router.back()}
        >
          Cancel
        </button>
        <button
          type="submit"
          formAction={handleSubmit}
          className={css.submitButton}
          disabled={isPending}
        >
          Create note
        </button>
      </div>
    </form>
  );
}
