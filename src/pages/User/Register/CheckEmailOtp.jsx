import { useNavigate } from "react-router-dom";
import CheckOtpForm from "../../../components/Form/CheckOtpForm";
import { deleteCookie, getCookie } from "../../../helpers/cookie";
import { useDispatch } from "react-redux";
import {
  checkEmailOtpUser,
  resendCheckEmailOtpUser,
} from "../../../services/userServices";
import { message } from "antd";
import { fetchUser } from "../../../redux/actions/auth.action";
import { useTitle } from "../../../hooks/useTitle";

function CheckEmailOtpUser() {
  useTitle("Check Email / IT Job");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = async (value) => {
    try {
      const email = getCookie("emailUser");
      value.email = email;
      const res = await checkEmailOtpUser(value);
      if (res) {
        messageApi.open({
          type: "success",
          content: res.message || "Xác nhận thành công",
        });
        dispatch(fetchUser());
        deleteCookie("emailUser");
        setTimeout(() => {
          navigate("/");
        }, 3000);
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể xác nhận",
      });
    }
  };

  const onResend = async () => {
    try {
      const email = getCookie("emailUser");
      await resendCheckEmailOtpUser({ email: email });
      messageApi.open({
        type: "success",
        content: "Mã OTP mới được gửi",
      });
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
      <CheckOtpForm onResend={onResend} onFinish={onFinish} />
    </>
  );
}

export default CheckEmailOtpUser;