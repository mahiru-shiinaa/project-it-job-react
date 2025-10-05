// ==================== User/Forgot/ForgotOtp.jsx ====================
import { useNavigate } from "react-router-dom";
import CheckOtpForm from "../../../components/Form/CheckOtpForm";
import { getCookie, setCookieCheck } from "../../../helpers/cookie";
import { message } from "antd";
import { otpPasswordUser, resendOtpPasswordUser } from "../../../services/userServices";
import { useTitle } from "../../../hooks/useTitle";

function ForgotOtpUser() {
  useTitle("Check OTP / IT Job");
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = async (values) => {
    try {
      const email = getCookie("emailUser");
      values.email = email;
      const res = await otpPasswordUser(values);
      if (res) {
        messageApi.open({
          type: "success",
          content: res.message || "Xác nhận thành công",
        });
        setCookieCheck("resetTokenUser", res.resetToken, 300);
        setTimeout(() => {
          navigate("/user/password/reset");
        }, 3000);
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể xác nhận OTP",
      });
    }
  };

  const onResend = async () => {
    try {
      const email = getCookie("emailUser");
      const res = await resendOtpPasswordUser({ email: email });
      if (res) {
        messageApi.open({
          type: "success",
          content: res.message || "Mã OTP mới đã được gửi",
        });
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể gửi lại OTP",
      });
    }
  };

  return (
    <>
      {contextHolder}
      <CheckOtpForm onFinish={onFinish} onResend={onResend} />
    </>
  );
}

export default ForgotOtpUser;