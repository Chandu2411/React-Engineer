import { useTaskStore, type Filter } from '../store/taskStore';

const filters: Filter[] = ['All', 'Pending', 'Done'];

export default function FilterBar() {
  const activeFilter = useTaskStore((s) => s.activeFilter);
  const setFilter = useTaskStore((s) => s.setFilter);
  const tasks = useTaskStore((s) => s.tasks);

  const counts: Record<Filter, number> = {
    All: tasks.length,
    Pending: tasks.filter((t) => !t.done).length,
    Done: tasks.filter((t) => t.done).length,
  };

  return (
    <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-semibold transition-all duration-150 focus:outline-none ${
            activeFilter === f
              ? 'bg-white text-slate-800 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {f}
          <span
            className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${
              activeFilter === f
                ? 'bg-blue-100 text-blue-700'
                : 'bg-slate-200 text-slate-500'
            }`}
          >
            {counts[f]}
          </span>
        </button>
      ))}
    </div>
  );
}
