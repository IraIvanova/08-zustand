'use client';

import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import Link from 'next/link';
import type { NoteTag } from '@/types/note';
import { deleteNote, fetchNotes, PER_PAGE } from '@/lib/api';
import css from './page.module.css';
import { useState } from 'react';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import NoteList from '@/components/NoteList/NoteList';

type Props = {
  tag?: NoteTag;
};

export default function NotesClient({ tag }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const queryClient = useQueryClient();

  const handleSearch = useDebouncedCallback((query: string) => {
    setSearchQuery(query.trim());
    setCurrentPage(1);
  }, 300);

  const fetchNotesRequest = {
    page: currentPage,
    search: searchQuery,
    perPage: PER_PAGE,
    tag: tag,
  };

  const { data, isPending } = useQuery({
    queryKey: ['notes', currentPage, searchQuery, tag],
    queryFn: () => fetchNotes(fetchNotesRequest),
    placeholderData: keepPreviousData,
    retry: 1,
    throwOnError: true,
  });
  const totalPages = data?.totalPages ?? 0;

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleDeleteNote = (id: string) => deleteMutation.mutate(id);

  return (
    <div className={css.app}>
      <div className={css.toolbar}>
        <SearchBox onChange={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <Link className={css.button} href="/notes/action/create">
          Create note +
        </Link>
      </div>
      {isPending && <p>Loading notes...</p>}
      {data && data.notes.length > 0 && <NoteList notes={data.notes} onDelete={handleDeleteNote} />}
      {data && data.notes.length === 0 && <p>No notes found.</p>}
    </div>
  );
}
