import { useState, type FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { useTaskStore, type Priority } from '../store/taskStore';

const priorities: Priority[] = ['Low', 'Medium', 'High'];

function priorityClass(p: Priority, selected: boolean): string {
  if (selected) {
    return p === 'Low'
      ? 'bg-emerald-500 text-white border-emerald-500'
      : p === 'Medium'
      ? 'bg-amber-500 text-white border-amber-500'
      : 'bg-rose-500 text-white border-rose-500';
  }
  return p === 'Low'
    ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
    : p === 'Medium'
    ? 'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100'
    : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100';
}

export default function AddTaskForm() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('Medium');
  const addTask = useTaskStore((s) => s.addTask);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    addTask(trimmed, priority);
    setTitle('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 space-y-4"
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="task-title" className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Task title
        </label>
        <div className="flex gap-2">
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
          <button
            type="submit"
            disabled={!title.trim()}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-semibold rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Priority</span>
        <div className="flex gap-2">
          {priorities.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={`flex-1 py-2 rounded-xl border text-xs font-semibold transition-all duration-150 focus:outline-none ${priorityClass(p, priority === p)}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}
