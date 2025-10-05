// ==================== User/Forgot/index.jsx ====================
import { useNavigate } from "react-router-dom";
import ForgotForm from "../../../components/Form/ForgotForm";
import { message } from "antd";
import { forgotPasswordUser } from "../../../services/userServices";
import { setCookieCheck } from "../../../helpers/cookie";
import { useTitle } from "../../../hooks/useTitle";

function ForgotUser() {
  useTitle("Forgot Password / IT Job");
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = async (values) => {
    try {
      const res = await forgotPasswordUser(values);
      messageApi.open({
        type: "success",
        content: res.message || "OTP đã được gửi",
      });
      setCookieCheck("emailUser", values.email, 300);
      setTimeout(() => {
        navigate("/user/password/otp");
      }, 2000);
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể gửi OTP",
      });
    }
  };

  return (
    <>
      {contextHolder}
      <ForgotForm onFinish={onFinish} userType="user" />
    </>
  );
}

export default ForgotUser;