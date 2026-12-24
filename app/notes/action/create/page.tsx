import NoteForm from '@/components/NoteForm/NoteForm';
import { pageMetadata } from '@/lib/metadata';
import css from './CreateNote.module.css';

export const metadata = pageMetadata(
  'Create note | NoteHub',
  'Write a new note.',
  '/notes/action/create',
);

export default function CreateNote() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm />
      </div>
    </main>
  );
}
