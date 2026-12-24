import { pageMetadata } from '@/lib/metadata';
import css from './page.module.css';

export const metadata = pageMetadata(
  '404 – Page not found | NoteHub',
  'The NoteHub page you are looking for does not exist.',
  '/404',
);

export default function NotFound() {
  return (
    <>
      <h1 className={css.title}>404 - Page not found</h1>
      <p className={css.description}>Sorry, the page you are looking for does not exist.</p>
    </>
  );
}
