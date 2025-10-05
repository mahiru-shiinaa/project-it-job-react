// ==================== User/Forgot/ResetPassword.jsx ====================
import { message } from "antd";
import ResetPasswordForm from "../../../components/Form/ResetPasswordFrom";
import { deleteCookie, getCookie } from "../../../helpers/cookie";
import { useDispatch } from "react-redux";
import { fetchUser } from "../../../redux/actions/auth.action";
import { useNavigate } from "react-router-dom";
import { resetPasswordUser } from "../../../services/userServices";
import { useTitle } from "../../../hooks/useTitle";

function ResetPasswordUser() {
  useTitle("Reset Password / IT Job");
  const [messageApi, contextHolder] = message.useMessage();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    try {
      const resetPasswordObject = {
        newPassword: values.newPassword,
        resetToken: getCookie("resetTokenUser"),
        email: getCookie("emailUser"),
      };

      const res = await resetPasswordUser(resetPasswordObject);
      if (res) {
        messageApi.open({
          type: "success",
          content: res.message || "Đổi mật khẩu thành công",
        });
        deleteCookie("emailUser");
        deleteCookie("resetTokenUser");
        dispatch(fetchUser());
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể đổi mật khẩu",
      });
    }
  };

  return (
    <>
      {contextHolder}
      <ResetPasswordForm onFinish={onFinish} />
    </>
  );
}

export default ResetPasswordUser;