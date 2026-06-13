import { ClipboardList } from 'lucide-react';
import { useTaskStore } from '../store/taskStore';
import TaskItem from './TaskItem';

export default function TaskList() {
  const tasks = useTaskStore((s) => s.tasks);
  const activeFilter = useTaskStore((s) => s.activeFilter);

  const filtered = tasks.filter((t) => {
    if (activeFilter === 'Pending') return !t.done;
    if (activeFilter === 'Done') return t.done;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-14 text-center">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
          <ClipboardList size={22} className="text-slate-400" />
        </div>
        <p className="text-sm font-semibold text-slate-500">
          {activeFilter === 'All' ? 'No tasks yet' : `No ${activeFilter.toLowerCase()} tasks`}
        </p>
        <p className="text-xs text-slate-400 mt-1">
          {activeFilter === 'All' ? 'Add your first task above to get started.' : 'Change the filter to see other tasks.'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {filtered.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
