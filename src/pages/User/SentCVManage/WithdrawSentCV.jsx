import { Button, message, Popconfirm } from "antd";
import { RollbackOutlined } from "@ant-design/icons";
import { withdrawCv } from "../../../services/userServices";

function WithdrawSentCV({ record, handleReload }) {
  const [messageApi, contextHolder] = message.useMessage();

  const confirm = async () => {
    try {
      const result = await withdrawCv(record._id);
      if (result) {
        messageApi.success("Thu hồi CV thành công");
        handleReload();
      }
    } catch (err) {
      messageApi.error(
        err.response?.data?.message || "Không thể thu hồi CV"
      );
    }
  };

  return (
    <>
      {contextHolder}
      <Popconfirm
        title="Thu hồi CV này?"
        description="Bạn có chắc muốn thu hồi CV đã gửi này?"
        onConfirm={confirm}
        okText="Có"
        cancelText="Không"
      >
        <Button 
          color="danger" 
          variant="outlined" 
          icon={<RollbackOutlined />}
          disabled={record.status === "replied"} // Không cho thu hồi nếu đã phản hồi
        />
      </Popconfirm>
    </>
  );
}

export default WithdrawSentCV;