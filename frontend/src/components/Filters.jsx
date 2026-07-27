import React from 'react';

function Filters({ categories = [], selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={() => onSelect('')}
        className={`rounded-full px-3 py-1 text-sm font-medium ${selected === '' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
        All
      </button>
      {categories.map((c) => (
        <button
          key={c.id ?? c.name}
          onClick={() => onSelect(c.id ?? c.name)}
          className={`rounded-full px-3 py-1 text-sm font-medium ${selected === (c.id ?? c.name) ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'}`}>
          {c.name}
        </button>
      ))}
    </div>
  );
}

export default Filters;
