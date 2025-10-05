import { Button, Form, Input, message, Modal, Tooltip } from "antd";
import { MailOutlined } from "@ant-design/icons";
import { useState } from "react";
import { replyCV } from "../../services/cvServices";


const { TextArea } = Input;

function ReplyCV({ record, handleReload }) {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    form.resetFields();
  };

  const handleFinish = async (values) => {
    try {
      setLoading(true);
      const result = await replyCV(record._id, values);
      
      if (result) {
        messageApi.success("Gửi phản hồi thành công");
        setOpen(false);
        form.resetFields();
        handleReload();
      }
    } catch (err) {
      messageApi.error(
        err.response?.data?.message || "Không thể gửi phản hồi"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    setOpen(false);
  };

  return (
    <>
      {contextHolder}
      <Tooltip title="Phản hồi" color="green">
        <Button
          color="primary"
          variant="solid"
          style={{ marginRight: "10px" }}
          icon={<MailOutlined />}
          onClick={handleOpen}
          disabled={record.status === "replied"}
        />
      </Tooltip>

      <Modal
        title={`Phản hồi CV của ${record.name}`}
        open={open}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        confirmLoading={loading}
        okText="Gửi phản hồi"
        cancelText="Hủy"
        width={700}
      >
        <div style={{ marginBottom: 16 }}>
          <p><strong>Ứng viên:</strong> {record.name}</p>
          <p><strong>Email:</strong> {record.email}</p>
          <p><strong>Số điện thoại:</strong> {record.phone}</p>
        </div>

        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="Nội dung phản hồi"
            name="replyMessage"
            rules={[
              { required: true, message: "Vui lòng nhập nội dung phản hồi" },
              { min: 10, message: "Nội dung phải có ít nhất 10 ký tự" },
            ]}
          >
            <TextArea
              rows={8}
              placeholder="Nhập nội dung phản hồi cho ứng viên..."
              showCount
              maxLength={2000}
            />
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default ReplyCV;