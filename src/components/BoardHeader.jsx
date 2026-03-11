import { Input, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const { Search } = Input;

function BoardHeader() {

  return (
    <div className="board-header">

      <Search
        placeholder="Search tasks"
        style={{ width: 250 }}
      />

      <Button
        type="primary"
        icon={<PlusOutlined />}
      >
        Add Item
      </Button>

    </div>
  );
}

export default BoardHeader;