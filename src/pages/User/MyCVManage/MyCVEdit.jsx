import { Button, Form, Input, message, Modal, Tooltip } from "antd";
import { EditOutlined } from "@ant-design/icons";
import { useState } from "react";
import { editMyCv } from "../../../services/userServices";

function MyCVEdit({ record, handleReload }) {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [loading, setLoading] = useState(false);

  const handleOpen = () => {
    setOpen(true);
    form.setFieldsValue({
      cvName: record.cvName,
    });
  };

  const handleFinish = async (values) => {
    try {
      setLoading(true);
      const result = await editMyCv(record._id, values);
      
      if (result) {
        messageApi.success("Cập nhật CV thành công");
        setOpen(false);
        handleReload();
      }
    } catch (err) {
      messageApi.error(
        err.response?.data?.message || "Không thể cập nhật CV"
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
      <Tooltip title="Chỉnh sửa" color="blue">
        <Button
          color="primary"
          variant="outlined"
          style={{ marginRight: "10px" }}
          icon={<EditOutlined />}
          onClick={handleOpen}
        />
      </Tooltip>

      <Modal
        title="Chỉnh sửa CV"
        open={open}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        confirmLoading={loading}
        okText="Cập nhật"
        cancelText="Hủy"
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
        >
          <Form.Item
            label="Tên CV"
            name="cvName"
            rules={[
              { required: true, message: "Vui lòng nhập tên CV" },
              { min: 2, message: "Tên CV phải có ít nhất 2 ký tự" },
              { max: 100, message: "Tên CV không được vượt quá 100 ký tự" },
            ]}
          >
            <Input placeholder="VD: CV Frontend Developer 2024" />
          </Form.Item>

          <Form.Item label="Xem trước CV">
            <div style={{ 
              border: "1px solid #d9d9d9", 
              borderRadius: "8px",
              overflow: "hidden",
              height: "500px"
            }}>
              <iframe
                src={record.cvUrl}
                style={{ 
                  width: "100%", 
                  height: "100%", 
                  border: "none" 
                }}
                title="CV Preview"
              />
            </div>
            <p style={{ marginTop: 8, color: "#888", fontSize: 12 }}>
              * Không thể thay đổi file CV. Nếu muốn đổi CV, vui lòng tạo CV mới.
            </p>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default MyCVEdit;