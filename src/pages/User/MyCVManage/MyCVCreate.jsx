import { Form, Input, message, Modal, Upload } from "antd";
import { InboxOutlined } from "@ant-design/icons";
import { createMyCv } from "../../../services/userServices";
import { useState } from "react";
import { uploadToCloudinary } from "../../../helpers/uploadCV";

const { Dragger } = Upload;

function MyCVCreate({ open, onClose, onSuccess }) {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFinish = async (values) => {
    try {
      if (fileList.length === 0) {
        messageApi.error("Vui lòng upload file CV");
        return;
      }

      setUploading(true);
      
      // Upload CV to Cloudinary
      const cvUrl = await uploadToCloudinary(fileList[0]);
      
      // Create CV record
      const payload = {
        cvName: values.cvName,
        cvUrl: cvUrl,
      };

      const result = await createMyCv(payload);
      
      if (result) {
        messageApi.success("Tạo CV thành công");
        form.resetFields();
        setFileList([]);
        onSuccess();
        onClose();
      }
    } catch (err) {
      messageApi.error(
        err.response?.data?.message || "Không thể tạo CV"
      );
    } finally {
      setUploading(false);
    }
  };

  const uploadProps = {
    name: "file",
    multiple: false,
    maxCount: 1,
    fileList,
    accept: ".pdf",
    beforeUpload: (file) => {
      const isPDF = file.type === "application/pdf";
      if (!isPDF) {
        messageApi.error("Chỉ chấp nhận file PDF");
        return Upload.LIST_IGNORE;
      }
      
      const isLt10M = file.size / 1024 / 1024 < 10;
      if (!isLt10M) {
        messageApi.error("File phải nhỏ hơn 10MB");
        return Upload.LIST_IGNORE;
      }
      
      setFileList([file]);
      return false; // Prevent auto upload
    },
    onRemove: () => {
      setFileList([]);
    },
  };

  const handleCancel = () => {
    form.resetFields();
    setFileList([]);
    onClose();
  };

  return (
    <>
      {contextHolder}
      <Modal
        title="Tạo CV mới"
        open={open}
        onCancel={handleCancel}
        onOk={() => form.submit()}
        confirmLoading={uploading}
        okText="Tạo CV"
        cancelText="Hủy"
        width={600}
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

          <Form.Item
            label="Upload CV (PDF)"
            rules={[{ required: true }]}
          >
            <Dragger {...uploadProps}>
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">
                Click hoặc kéo thả file vào đây để upload
              </p>
              <p className="ant-upload-hint">
                Chỉ chấp nhận file PDF dưới 10MB
              </p>
            </Dragger>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
}

export default MyCVCreate;