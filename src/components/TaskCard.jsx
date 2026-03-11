// function TaskCard({ task }) {
//   return (
//     <Card size="small" style={{ marginBottom: 12 }}>
//       <h4>{task.title}</h4>

//       <p style={{ fontSize: 12, color: "#666" }}>
//         {task.description}
//       </p>

//       <Tag color="blue">{task.assignee}</Tag>

//       <div style={{ marginTop: 10 }}>
//         <TaskMeta
//           attachments={task.attachments}
//           priority={task.priority}
//           date={task.date}
//         />
//       </div>
//     </Card>
//   );
// }

// export default TaskCard;

import { Card, Tag } from "antd";
import TaskMeta from "./TaskMeta";
import { users, flags } from "../data/data";

function TaskCard({ task }) {

  const user = users.find(u => u.userId === task.assignedTo);
  const flag = flags.find(f => f.flagId === task.flagId);
  console.log(flag);

  return (
    <Card size="small" style={{ marginBottom: 12 }}>
      <h4>{task.title}</h4>

      <p style={{ fontSize: 12, color: "#666" }}>
        {task.description}
      </p>

      <Tag color="blue">{user?.name}</Tag>

      <div style={{ marginTop: 10 }}>
        <TaskMeta
          attachments={task.attachments}
          priority={flag?.color}
          date={task.deadline}
        />
      </div>
    </Card>
  );
}


export default TaskCard;