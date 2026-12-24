import { pageMetadata } from '@/lib/metadata';
import { fetchNotes, PER_PAGE } from '@/lib/api';
import { NOTE_TAGS } from '@/types/note';
import { notFound } from 'next/navigation';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import NotesClient from './Notes.client';
import { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string[] }>;
};

function getTag(slug: string[]) {
  const tag = NOTE_TAGS.find((tag) => tag === slug[0]);

  if (slug.length !== 1 || (slug[0] !== 'all' && !tag)) {
    notFound();
  }

  return tag;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = getTag((await params).slug);
  return pageMetadata(
    tag ? `${tag} notes | NoteHub` : 'All notes | NoteHub',
    tag
      ? `Browse and search notes tagged ${tag} in NoteHub.`
      : 'Browse and search all your notes in NoteHub.',
    `/notes/filter/${tag ?? 'all'}`,
  );
}

const NotesByCategory = async ({ params }: Props) => {
  const tag = getTag((await params).slug);
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ['notes', 1, '', tag],
    queryFn: () =>
      fetchNotes({
        page: 1,
        search: '',
        perPage: PER_PAGE,
        tag,
      }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
};

export default NotesByCategory;
