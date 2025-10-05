import { Button, Card, Col, Form, Input, message, Modal, Row, Select, Upload, DatePicker } from "antd";
import { useEffect, useState } from "react";
import { editUser } from "../../../services/userServices";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "../../../redux/actions/auth.action";
import ChangePasswordForm from "../../../components/Form/ChangePasswordForm";
import { changePasswordUser } from "../../../services/userServices";
import { useTitle } from "../../../hooks/useTitle";
import DeleteUser from "./DeleteUser";
import useImageUpload from "../../../hooks/useImageUpload";
import { PlusOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { getListCity } from "../../../services/cityServices";
import ImgCrop from "antd-img-crop";

const { TextArea } = Input;

function UserProfile() {
  useTitle("Trang cá nhân / IT Job");
  const [info, setInfo] = useState(null);
  const [isEdit, setIsEdit] = useState(false);
  const [form] = Form.useForm();
  const [resetPasswForm] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const user = useSelector((state) => state.auth.user);
  const userType = useSelector((state) => state.auth.userType);
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);
  const [cityOptions, setCityOptions] = useState([]);

  // Sử dụng custom hook để xử lý upload ảnh
  const {
    fileList,
    previewOpen,
    previewImage,
    uploading,
    beforeUpload,
    handlePreview,
    handleChange,
    setPreviewOpen,
    setInitialImage,
    getFinalImageUrl,
  } = useImageUpload({
    maxCount: 1,
    onUploadSuccess: (url) => {
      console.log("Upload success:", url);
    },
    onUploadError: (error) => {
      messageApi.error("Upload ảnh thất bại: " + error.message);
    },
  });

  const fetchApi = async () => {
    // Chỉ cho phép user truy cập
    if (userType !== 'user') {
      messageApi.error("Bạn không có quyền truy cập trang này");
      return;
    }
    
    try {
      // Fetch city list từ API
      const cityList = await getListCity();
      if (cityList) {
        setCityOptions(cityList);
      }
    } catch (err) {
      messageApi.error("Không thể lấy danh sách thành phố");
    }
    
    setInfo(user);
    
    // Set giá trị form
    const formValues = {
      ...user,
      dateOfBirth: user.dateOfBirth ? dayjs(user.dateOfBirth) : null,
    };
    form.setFieldsValue(formValues);
    
    // Set ảnh ban đầu nếu có
    if (user.avatar) {
      setInitialImage(user.avatar);
    }
  };

  useEffect(() => {
    fetchApi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, userType]);

  const handleFinish = async (values) => {
    try {
      // Xử lý upload ảnh và lấy URL cuối cùng
      const avatarUrl = await getFinalImageUrl(user.avatar);
      
      // Chuẩn bị dữ liệu để gửi
      const updateData = {
        ...values,
        avatar: avatarUrl,
        dateOfBirth: values.dateOfBirth ? values.dateOfBirth.format('YYYY-MM-DD') : null,
      };

      const result = await editUser(updateData);
      if (result) {
        messageApi.open({
          type: "success",
          content: "Cập nhật thông tin thành công",
        });
        dispatch(fetchUser());
        setIsEdit(false);
        fetchApi();
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể cập nhật",
      });
    }
  };

  const handleEdit = () => {
    setIsEdit(true);
  };

  const handleCancel = () => {
    setIsEdit(false);
    fetchApi(); // Reset lại form
  };

  const handleFinishChangePassword = async (values) => {
    try {
      await changePasswordUser({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });
      messageApi.open({
        type: "success",
        content: "Đổi mật khẩu thành công",
      });
      resetPasswForm.resetFields();
      setOpen(false);
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể đổi mật khẩu",
      });
    }
  };

  // Upload button
  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload Avatar</div>
    </div>
  );

  return (
    <>
      {contextHolder}
      {info && (
        <>
          <Card
            title="Thông tin cá nhân"
            extra={
              isEdit ? (
                <>
                  <DeleteUser />
                  <Button
                    color="primary"
                    variant="outlined"
                    onClick={() => setOpen(true)}
                    className="mr-10"
                  >
                    Đổi mật khẩu
                  </Button>
                  <Button
                    color="danger"
                    variant="outlined"
                    onClick={handleCancel}
                  >
                    Hủy
                  </Button>
                </>
              ) : (
                <Button onClick={handleEdit}>Chỉnh Sửa</Button>
              )
            }
          >
            {/* Avatar hiển thị khi không edit */}
            {!isEdit && info.avatar && (
              <Row justify="center" style={{ marginBottom: 20 }}>
                <Col>
                  <img
                    src={info.avatar}
                    alt="avatar"
                    style={{
                      width: 120,
                      height: 120,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: "3px solid #1890ff",
                    }}
                  />
                </Col>
              </Row>
            )}

            <Form
              form={form}
              onFinish={handleFinish}
              layout="vertical"
              disabled={!isEdit}
            >
              <Row gutter={[20, 20]}>
                {/* Avatar upload khi edit */}
                {isEdit && (
                  <Col span={24}>
                    <Form.Item label="Avatar">
                      <ImgCrop 
                        rotationSlider
                        aspectSlider
                        showGrid
                        quality={1}
                        fillColor="transparent"
                      >
                        <Upload
                          listType="picture-card"
                          fileList={fileList}
                          onPreview={handlePreview}
                          onChange={handleChange}
                          beforeUpload={beforeUpload}
                          maxCount={1}
                        >
                          {fileList.length >= 1 ? null : uploadButton}
                        </Upload>
                      </ImgCrop>
                    </Form.Item>
                  </Col>
                )}

                <Col span={12}>
                  <Form.Item
                    name="fullName"
                    label="Họ và tên"
                    rules={[
                      { required: true, message: "Vui lòng nhập họ và tên" },
                    ]}
                  >
                    <Input placeholder="Nguyễn Văn A" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="phone"
                    label="Số điện thoại"
                    rules={[
                      {
                        required: true,
                        message: "Vui lòng nhập số điện thoại",
                      },
                    ]}
                  >
                    <Input placeholder="0123456789" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="email"
                    label="Email (dùng cho đăng nhập)"
                    rules={[{ required: true, message: "Vui lòng nhập email" }]}
                  >
                    <Input disabled placeholder="example@gmail.com" />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="city"
                    label="Thành phố"
                    rules={[
                      { required: true, message: "Vui lòng chọn thành phố" },
                    ]}
                  >
                    <Select
                      placeholder="Chọn thành phố"
                      options={cityOptions}
                      showSearch
                      filterOption={(input, option) =>
                        (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                      }
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="dateOfBirth"
                    label="Ngày sinh"
                  >
                    <DatePicker 
                      style={{ width: "100%" }} 
                      format="DD/MM/YYYY"
                      placeholder="Chọn ngày sinh"
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    name="address"
                    label="Địa chỉ"
                  >
                    <Input placeholder="123 Đường ABC, Quận XYZ" />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    name="description"
                    label="Giới thiệu bản thân"
                  >
                    <TextArea 
                      rows={4} 
                      placeholder="Mô tả về bản thân, kỹ năng, kinh nghiệm..."
                    />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    name="linkProject"
                    label="Link các dự án đã làm"
                  >
                    <TextArea 
                      rows={6} 
                      placeholder="https://github.com/username/project1&#10;https://portfolio.example.com&#10;..."
                    />
                  </Form.Item>
                </Col>

                {isEdit && (
                  <Col span={24}>
                    <Form.Item label={null}>
                      <Button 
                        type="primary" 
                        htmlType="submit"
                        loading={uploading}
                      >
                        Cập nhật
                      </Button>
                      <Button className="ml-10" onClick={handleCancel}>
                        Hủy
                      </Button>
                    </Form.Item>
                  </Col>
                )}
              </Row>
            </Form>
          </Card>

          {/* Modal đổi mật khẩu */}
          <Modal
            onCancel={() => setOpen(false)}
            centered
            open={open}
            footer={null}
            width={{
              xs: "90%",
              sm: "80%",
              md: "35%",
              lg: "35%",
              xl: "35%",
              xxl: "35%",
            }}
          >
            <div className="modal-body-scroll">
              <ChangePasswordForm
                form={resetPasswForm}
                onFinish={handleFinishChangePassword}
              />
            </div>
          </Modal>

          {/* Modal preview ảnh */}
          <Modal
            open={previewOpen}
            title="Preview Avatar"
            footer={null}
            onCancel={() => setPreviewOpen(false)}
          >
            <img
              alt="avatar preview"
              style={{ width: "100%" }}
              src={previewImage}
            />
          </Modal>
        </>
      )}
    </>
  );
}

export default UserProfile;