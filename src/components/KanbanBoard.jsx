import TaskColumn from "./TaskColumn";
import { tasks, taskStatus } from "../data/data";

function KanbanBoard() {

  const columns = taskStatus.map((status) => ({
    id: status.statusId,
    title: status.name,
    tasks: tasks.filter((task) => task.statusId === status.statusId)
  }));

  return (
    <div className="kanban-board">
      {columns.map((col) => (
        <TaskColumn key={col.id} {...col} />
      ))}
    </div>
  );
}

export default KanbanBoard;