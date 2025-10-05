import { useParams } from "react-router-dom";
import Goback from "../../components/Goback";
import { useEffect, useState } from "react";
import { changeStatusCV, getDetailCV } from "../../services/cvServices";
import { getDetailJob } from "../../services/jobServices";
import { Card, message, Tag } from "antd";
import JobItem from "../../components/JobItem";
import { useTitle } from "../../hooks/useTitle";

function CVDetail() {
  useTitle("Chi tiết CV / IT Job");
  const { id } = useParams();
  const [cv, setCV] = useState();
  const [job, setJob] = useState();
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const detailCV = await getDetailCV(id);
        const jobItem = await getDetailJob(detailCV.idJob);
        if (detailCV) {
          setCV(detailCV);
          setJob(jobItem);
        }
        // Tự động đổi status thành 'read' nếu đang là 'unread'
        if (detailCV.status === "unread") {
          await changeStatusCV(id);
        }
      } catch (error) {
        messageApi.open({
          type: "error",
          content: error.response?.data?.message || "Không thể lấy thông tin",
        });
      }
    };
    fetchApi();
  }, [id, messageApi]);

  // Render status với màu sắc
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
      {cv && (
        <Card className="mt-20" title={`Ứng viên: ${cv.name}`}>
          <div className="mb-20">
            <span>Ngày gửi: </span>
            <strong>{new Date(cv.createdAt).toLocaleString()}</strong>
          </div>
          <div className="mb-20">
            <span>Trạng thái: </span>
            {renderStatus(cv.status)}
          </div>
          <div className="mb-20">
            <span>Số điện thoại: </span>
            <strong>{cv.phone}</strong>
          </div>
          <div className="mb-20">
            <span>Email: </span>
            <strong>{cv.email}</strong>
          </div>
          <div className="mb-20">
            <span>Thành phố ứng tuyển: </span>
            <strong>{cv.city}</strong>
          </div>
          <div className="mb-20">
            <span>Giới thiệu bản thân: </span>
            <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {cv.description}
            </pre>
          </div>
          <div className="mb-20">
            <span>Link Project: </span>
            <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
              {cv.linkProject || "Người ứng tuyển không có Project Thực Tế"}
            </pre>
          </div>
          {cv.linkCV && (
            <div className="mb-20">
              <span>CV: </span>
              <div
                style={{
                  border: "1px solid #d9d9d9",
                  borderRadius: "8px",
                  overflow: "hidden",
                  marginTop: 10,
                  height: "800px",
                }}
              >
                <iframe
                  src={cv.linkCV}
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
      )}
      {job && <JobItem className="mt-20" item={job} />}
    </>
  );
}

export default CVDetail;