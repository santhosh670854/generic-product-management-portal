import { useState } from 'react';

function SearchBar({ initial = '', onSearch }) {
  const [q, setQ] = useState(initial);

  const submit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(q.trim());
  };

  return (
    <form onSubmit={submit} className="flex w-full items-center gap-3">
      <input
        aria-label="Search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products or keywords..."
        className="w-full rounded-full border border-slate-200 bg-white/90 px-4 py-2 text-sm focus:outline-none"
      />
      <button type="submit" className="rounded-full bg-slate-900 px-4 py-2 text-sm text-white">
        Search
      </button>
    </form>
  );
}

export default SearchBar;
