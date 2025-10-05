import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, message, Spin, Tag, Row, Col, Descriptions } from "antd";
import Goback from "../../../components/Goback";
import { useTitle } from "../../../hooks/useTitle";
import { getSentCvDetail } from "../../../services/userServices";
import { getDetailJob } from "../../../services/jobServices";
import { getDetailCompany } from "../../../services/companyServices";
import JobItem from "../../../components/JobItem";

function SentCVDetail() {
  useTitle("Chi tiết CV đã gửi / IT Job");
  const { id } = useParams();
  const [sentCV, setSentCV] = useState(null);
  const [job, setJob] = useState(null);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        setLoading(true);
        
        // Lấy thông tin CV đã gửi
        const sentCVsData = await getSentCvDetail(id);
        

        if (!sentCVsData) {
          messageApi.error("Không tìm thấy CV");
          return;
        }

        setSentCV(sentCVsData);

        // Lấy thông tin Job
        const jobData = await getDetailJob(sentCVsData.idJob);
        setJob(jobData);

        // Lấy thông tin Company
        const companyData = await getDetailCompany(sentCVsData.idCompany);
        setCompany(companyData);

      } catch (err) {
        messageApi.error(
          err.response?.data?.message || "Không thể lấy thông tin CV"
        );
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, [id, messageApi]);

  const renderStatus = (status) => {
    const statusConfig = {
      unread: { color: "orange", text: "Chưa đọc" },
      read: { color: "blue", text: "Đã đọc" },
      replied: { color: "green", text: "Đã phản hồi" },
    };

    const config = statusConfig[status] || { color: "default", text: status };
    return <Tag color={config.color}>{config.text}</Tag>;
  };

  return (
    <>
      {contextHolder}
      <Goback />

      {loading ? (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <Spin size="large" />
        </div>
      ) : sentCV ? (
        <>
          <h1 className="mb-20">Chi tiết CV đã gửi</h1>

          {/* Thông tin CV đã gửi */}
          <Card title="Thông tin CV" className="mb-20">
            <Descriptions bordered column={2}>
              <Descriptions.Item label="Họ tên" span={2}>
                <strong>{sentCV.name}</strong>
              </Descriptions.Item>
              
              <Descriptions.Item label="Email">
                {sentCV.email}
              </Descriptions.Item>
              
              <Descriptions.Item label="Số điện thoại">
                {sentCV.phone}
              </Descriptions.Item>
              
              <Descriptions.Item label="Thành phố">
                <Tag color="orange">{sentCV.city}</Tag>
              </Descriptions.Item>
              
              <Descriptions.Item label="Ngày gửi">
                {new Date(sentCV.createdAt).toLocaleString()}
              </Descriptions.Item>
              
              <Descriptions.Item label="Trạng thái" span={2}>
                {renderStatus(sentCV.status)}
              </Descriptions.Item>
              
              <Descriptions.Item label="Giới thiệu bản thân" span={2}>
                <pre style={{ 
                  whiteSpace: "pre-wrap", 
                  wordBreak: "break-word",
                  margin: 0 
                }}>
                  {sentCV.description}
                </pre>
              </Descriptions.Item>
              
              <Descriptions.Item label="Link Project" span={2}>
                <pre style={{ 
                  whiteSpace: "pre-wrap", 
                  wordBreak: "break-word",
                  margin: 0 
                }}>
                  {sentCV.linkProject || "Không có"}
                </pre>
              </Descriptions.Item>
            </Descriptions>

            {/* Hiển thị CV */}
            {sentCV.linkCV && (
              <div style={{ marginTop: 20 }}>
                <h3>Nội dung CV:</h3>
                <div
                  style={{
                    border: "1px solid #d9d9d9",
                    borderRadius: "8px",
                    overflow: "hidden",
                    marginTop: 10,
                    height: "600px",
                  }}
                >
                  <iframe
                    src={sentCV.linkCV}
                    style={{
                      width: "100%",
                      height: "100%",
                      border: "none",
                    }}
                    title="CV Content"
                  />
                </div>
              </div>
            )}
          </Card>

          {/* Thông tin công ty */}
          {company && (
            <Card title="Thông tin công ty" className="mb-20">
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  <div className="mb-10">
                    <span>Tên công ty: </span>
                    <strong>
                      <Link to={`/companys/info/${company._id}`}>
                        {company.companyName}
                      </Link>
                    </strong>
                  </div>
                  <div className="mb-10">
                    <span>Địa chỉ: </span>
                    <strong>{company.address}</strong>
                  </div>
                  <div className="mb-10">
                    <span>Số nhân viên: </span>
                    <strong>{company.quantityPeople}</strong>
                  </div>
                  <div className="mb-10">
                    <span>Website: </span>
                    <a href={company.website} target="_blank" rel="noreferrer">
                      {company.website}
                    </a>
                  </div>
                </Col>
              </Row>
            </Card>
          )}

          {/* Thông tin Job */}
          {job && (
            <Card title="Thông tin công việc đang ứng tuyển">
              <JobItem 
                item={{
                  ...job,
                  infoCompany: company,
                }} 
              />
            </Card>
          )}
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <p>Không tìm thấy CV</p>
        </div>
      )}
    </>
  );
}

export default SentCVDetail;