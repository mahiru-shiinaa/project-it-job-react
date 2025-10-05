import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDetailMyCv } from "../../../services/userServices";
import { Card, message, Spin } from "antd";
import Goback from "../../../components/Goback";
import { useTitle } from "../../../hooks/useTitle";

function MyCVDetail() {
  useTitle("Chi tiết CV / IT Job");
  const { id } = useParams();
  const [cv, setCV] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        setLoading(true);
        const result = await getDetailMyCv(id);
        
        if (result) {
          setCV(result.cv);
        } else {
          messageApi.error("Không tìm thấy CV");
        }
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

  return (
    <>
      {contextHolder}
      <Goback />
      
      {loading ? (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <Spin size="large" />
        </div>
      ) : cv ? (
        <>
          <h1 className="mb-20">Tên CV: {cv.cvName}</h1>
          
          <Card>
            <div className="mb-20">
              <span>Ngày tạo: </span>
              <strong>{new Date(cv.createdAt).toLocaleString()}</strong>
            </div>
            
            <div className="mb-20">
              <span>Ngày cập nhật: </span>
              <strong>{new Date(cv.updatedAt).toLocaleString()}</strong>
            </div>

            <div style={{ marginTop: 30 }}>
              <h3>Nội dung CV:</h3>
              <div style={{ 
                border: "1px solid #d9d9d9",
                borderRadius: "8px",
                overflow: "hidden",
                marginTop: 10,
                height: "800px"
              }}>
                <iframe
                  src={cv.cvUrl}
                  style={{ 
                    width: "100%", 
                    height: "100%", 
                    border: "none" 
                  }}
                  title="CV Content"
                />
              </div>
            </div>
          </Card>
        </>
      ) : (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <p>Không tìm thấy CV</p>
        </div>
      )}
    </>
  );
}

export default MyCVDetail;