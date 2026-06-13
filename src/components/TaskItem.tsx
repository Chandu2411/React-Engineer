import { Trash2, CheckCircle2, Circle } from 'lucide-react';
import { useTaskStore, type Task, type Priority } from '../store/taskStore';

const priorityBadge: Record<Priority, string> = {
  Low: 'bg-emerald-100 text-emerald-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-rose-100 text-rose-700',
};

const priorityDot: Record<Priority, string> = {
  Low: 'bg-emerald-400',
  Medium: 'bg-amber-400',
  High: 'bg-rose-500',
};

interface Props {
  task: Task;
}

export default function TaskItem({ task }: Props) {
  const toggleDone = useTaskStore((s) => s.toggleDone);
  const deleteTask = useTaskStore((s) => s.deleteTask);

  return (
    <div
      className={`group flex items-start gap-3 bg-white rounded-2xl border px-4 py-3.5 shadow-sm transition-all duration-200 ${
        task.done ? 'border-slate-100 opacity-60' : 'border-slate-100 hover:border-slate-200 hover:shadow-md'
      }`}
    >
      <button
        onClick={() => toggleDone(task.id)}
        className="mt-0.5 shrink-0 text-slate-300 hover:text-blue-500 transition-colors duration-150 focus:outline-none"
        aria-label={task.done ? 'Mark as pending' : 'Mark as done'}
      >
        {task.done ? (
          <CheckCircle2 size={20} className="text-blue-500" />
        ) : (
          <Circle size={20} />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium leading-snug transition-all duration-150 ${
            task.done ? 'line-through text-slate-400' : 'text-slate-800'
          }`}
        >
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-1.5">
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${priorityBadge[task.priority]}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${priorityDot[task.priority]}`} />
            {task.priority}
          </span>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            task.done
              ? 'bg-slate-100 text-slate-400'
              : 'bg-blue-50 text-blue-600'
          }`}>
            {task.done ? 'Done' : 'Pending'}
          </span>
        </div>
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="shrink-0 mt-0.5 text-slate-200 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all duration-150 focus:outline-none focus:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
