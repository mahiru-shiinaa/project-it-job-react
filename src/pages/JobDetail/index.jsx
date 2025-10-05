import {
  Button,
  Card,
  Col,
  Form,
  Input,
  message,
  notification,
  Row,
  Select,
  Tag,
  Upload,
} from "antd";
import {
  DollarOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  ToolOutlined,
  GlobalOutlined,
  FileTextOutlined,
  BankOutlined,
  InboxOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { BsSendCheck } from "react-icons/bs";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDetailJob } from "../../services/jobServices";
import { getDetailCompany } from "../../services/companyServices";
import Goback from "../../components/Goback";
import { createCV } from "../../services/cvServices";
import "./JobDetail.scss";
import { useTitle } from "../../hooks/useTitle";
import { useSelector } from "react-redux";
import { getMyCvs } from "../../services/userServices";
import { uploadToCloudinary } from "../../helpers/uploadCV";

const { TextArea } = Input;
const { Dragger } = Upload;

function JobDetail() {
  useTitle("Detail Job / IT Job");
  const { id } = useParams();
  const [jobDetail, setJobDetail] = useState();
  const [form] = Form.useForm();
  const [noti, contextHolder] = notification.useNotification();
  const [messageApi, contextHolderMessage] = message.useMessage();
  
  // Redux state
  const { isAuthenticated, user, userType } = useSelector((state) => state.auth);
  
  // CV management states
  const [myCvList, setMyCvList] = useState([]);
  const [fileList, setFileList] = useState([]);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const result = await getDetailJob(id);
        const infoCompany = await getDetailCompany(result.idCompany);
        setJobDetail({
          ...result,
          createdAt: new Date(result.createdAt).toLocaleString(),
          updatedAt: new Date(result.updatedAt).toLocaleString(),
          infoCompany,
        });
      } catch (err) {
        messageApi.error(
          err.response?.data?.message || "Không thể lấy thông tin"
        );
      }
    };
    fetchApi();
  }, [id, messageApi]);

  // Fetch user's CV list if logged in
  useEffect(() => {
    const fetchMyCvs = async () => {
      if (isAuthenticated && userType === "user") {
        try {
          const result = await getMyCvs();
          if (result && result.cvs) {
            const cvOptions = result.cvs.map(cv => ({
              label: cv.cvName,
              value: cv._id,
            }));
            setMyCvList(cvOptions);
          }
        } catch (err) {
          console.error("Không thể lấy danh sách CV:", err);
        }
      }
    };
    fetchMyCvs();
  }, [isAuthenticated, userType]);

  // Auto-fill form for authenticated users
  const handleAutoFill = () => {
    if (isAuthenticated && userType === "user" && user) {
      form.setFieldsValue({
        name: user.fullName || "",
        phone: user.phone || "",
        email: user.email || "",
        city: jobDetail?.city?.[0] || "",
        description: user.description || "",
        linkProject: user.linkProject || "",
      });
      messageApi.success("Đã điền thông tin tự động");
    }
  };

  // Upload props for guest users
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
      return false;
    },
    onRemove: () => {
      setFileList([]);
    },
  };

  const onFinish = async (values) => {
    try {
      setUploading(true);

      let payload = {
        ...values,
        idJob: jobDetail._id,
        idCompany: jobDetail.infoCompany._id,
      };

      // Handle CV based on user authentication status
      if (isAuthenticated && userType === "user") {
        // Logged in user - must select from dropdown
        if (!values.selectedCvId) {
          messageApi.error("Vui lòng chọn CV từ danh sách");
          setUploading(false);
          return;
        }
        payload.selectedCvId = values.selectedCvId;
      } else {
        // Guest user - must upload CV
        if (fileList.length === 0) {
          messageApi.error("Vui lòng upload file CV");
          setUploading(false);
          return;
        }
        
        // Upload CV to Cloudinary
        const cvUrl = await uploadToCloudinary(fileList[0]);
        payload.linkCV = cvUrl;
      }

      const result = await createCV(payload);
      
      if (result) {
        form.resetFields();
        setFileList([]);
        noti.success({
          message: "Tạo CV thành công",
          description: "Nhà tuyển dụng sẽ liên hệ bạn sớm nhất.",
        });
      }
    } catch (err) {
      messageApi.error(err.response?.data?.message || "Gửi thất bại");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="job-detail">
      {contextHolder}
      {contextHolderMessage}
      <Goback />

      {jobDetail && (
        <>
          <div className="job-detail__header">
            <h1 className="job-detail__title">{jobDetail.name}</h1>
            <Button icon={<BsSendCheck />} type="primary" href="#formApply" size="large">
              Ứng tuyển ngay
            </Button>
          </div>

          <div className="job-detail__info">
            <Row gutter={[24, 24]}>
              <Col span={12}>
                <div className="job-detail__item">
                  <span>
                    <DollarOutlined /> Mức lương:
                  </span>
                  <strong>{jobDetail.salary}</strong>
                </div>
                <div className="job-detail__item">
                  <span>
                    <CalendarOutlined /> Ngày đăng:
                  </span>
                  <strong>{jobDetail.createdAt}</strong>
                </div>
                <div className="job-detail__item job-detail__item--tags">
                  <span>
                    <ToolOutlined /> Kỹ năng:
                  </span>
                  <div className="job-detail__tags">
                    {jobDetail.tags?.map((tag, i) => (
                      <Tag key={i} color="blue">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </div>
              </Col>

              <Col span={12}>
                <div className="job-detail__item">
                  <span>
                    <EnvironmentOutlined /> Địa chỉ công ty:
                  </span>
                  <strong>{jobDetail.infoCompany?.address}</strong>
                </div>
                <div className="job-detail__item">
                  <span>
                    <GlobalOutlined /> Thành phố:
                  </span>
                  <div className="job-detail__cities">
                    {jobDetail.city?.map((city, i) => (
                      <Tag key={i} color="orange">
                        {city}
                      </Tag>
                    ))}
                  </div>
                </div>
              </Col>
            </Row>
          </div>

          <div className="job-detail__description">
            <h2>
              <FileTextOutlined className="job-detail__icon" /> Mô tả công việc
            </h2>
            <pre>{jobDetail.description}</pre>
          </div>

          <div className="job-detail__company">
            <h2>
              <BankOutlined className="job-detail__icon" /> Giới thiệu công ty
            </h2>
            <pre>{jobDetail.infoCompany?.description}</pre>
          </div>

          <Card
            id="formApply"
            className="job-detail__form"
            title="Nộp đơn ứng tuyển"
            extra={
              isAuthenticated && userType === "user" && (
                <Button 
                  icon={<ThunderboltOutlined />} 
                  onClick={handleAutoFill}
                  variant="dashed"
                  color="blue"
                >
                  Tự động điền
                </Button>
              )
            }
          >
            <Form layout="vertical" form={form} onFinish={onFinish}>
              <Row gutter={20}>
                <Col span={6}>
                  <Form.Item 
                    label="Họ tên" 
                    name="name" 
                    rules={[{ required: true, message: "Vui lòng nhập tên!" }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item 
                    label="Số điện thoại" 
                    name="phone" 
                    rules={[{ required: true, message: "Vui lòng nhập số điện thoại!" }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item 
                    label="Email" 
                    name="email" 
                    rules={[{ required: true, message: "Vui lòng nhập email!" }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item 
                    label="Thành phố" 
                    name="city" 
                    rules={[{ required: true, message: "Vui lòng chọn thành phố!" }]}
                  >
                    <Select>
                      {jobDetail.city.map((c, i) => (
                        <Select.Option key={i} value={c}>
                          {c}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Giới thiệu bản thân"
                    name="description"
                    rules={[{ required: true, message: "Vui lòng nhập giới thiệu bản thân!" }]}
                  >
                    <TextArea rows={4} />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="Link các dự án đã làm"
                    name="linkProject"
                    rules={[{ required: true, message: "Vui lòng nhập link dự án đã làm!" }]}
                  >
                    <TextArea rows={4} />
                  </Form.Item>
                </Col>

                {/* CV Selection/Upload */}
                <Col span={24}>
                  {isAuthenticated && userType === "user" ? (
                    // Logged in user - Select from CV list
                    <Form.Item
                      label="Chọn CV của bạn"
                      name="selectedCvId"
                      rules={[{ required: true, message: "Vui lòng chọn CV!" }]}
                    >
                      <Select 
                        placeholder="Chọn CV từ danh sách"
                        options={myCvList}
                      />
                    </Form.Item>
                  ) : (
                    // Guest user - Upload CV
                    <Form.Item
                      label="Upload CV (PDF)"
                      rules={[{ required: true, message: "Vui lòng upload CV!" }]}
                    >
                      <Dragger  {...uploadProps}>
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
                  )}
                </Col>

                <Col span={24}>
                  <Form.Item>
                    <Button 
                      type="primary" 
                      htmlType="submit"
                      loading={uploading}
                    >
                      Gửi yêu cầu
                    </Button>
                  </Form.Item>
                </Col>
              </Row>
            </Form>
          </Card>
        </>
      )}
    </div>
  );
}

export default JobDetail;