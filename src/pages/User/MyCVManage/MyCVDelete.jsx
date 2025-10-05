import { Button, message, Popconfirm } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { deleteMyCv } from "../../../services/userServices";

function MyCVDelete({ record, handleReload }) {
  const [messageApi, contextHolder] = message.useMessage();

  const confirm = async () => {
    try {
      const result = await deleteMyCv(record._id);
      if (result) {
        messageApi.success("Xóa CV thành công");
        handleReload();
      }
    } catch (err) {
      messageApi.error(
        err.response?.data?.message || "Không thể xóa CV"
      );
    }
  };

  return (
    <>
      {contextHolder}
      <Popconfirm
        title="Xóa CV này?"
        description="Bạn có chắc muốn xóa CV này?"
        onConfirm={confirm}
        okText="Có"
        cancelText="Không"
      >
        <Button color="danger" variant="outlined" icon={<DeleteOutlined />} />
      </Popconfirm>
    </>
  );
}

export default MyCVDelete;
