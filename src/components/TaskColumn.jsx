import { Card, Badge } from "antd";
import TaskCard from "./TaskCard";

function TaskColumn({ title, tasks }) {
  return (
    <Card
      title={
        <span>
          {title} <Badge count={tasks.length} />
        </span>
      }
      style={{ width: 280, background: "#f5f6f8" }}
    >
      {tasks.map((task) => (
        <TaskCard key={task.taskId} task={task} />
      ))}
    </Card>
  );
}

export default TaskColumn;