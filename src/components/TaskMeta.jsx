import { PaperClipOutlined, FlagFilled, ClockCircleOutlined } from "@ant-design/icons";
import { Space } from "antd";

function TaskMeta({ attachments, priority, date }) {

  const formattedDate = date
    ? new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short"
      })
    : "";

  const priorityColor = {
    low: "green",
    medium: "orange",
    high: "red"
  };

  return (
    <Space size={16}>
      <Space size={4}>
        <PaperClipOutlined />
        <span>{attachments}</span>
      </Space>

      <FlagFilled style={{ color: priorityColor[priority] }} />

      <Space size={4}>
        <ClockCircleOutlined />
        <span>{formattedDate}</span>
      </Space>
    </Space>
  );
}

export default TaskMeta;