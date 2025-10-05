import { useNavigate } from "react-router-dom";
import LoginForm from "../../../components/Form/LoginForm";
import { message } from "antd";
import { loginUser } from "../../../services/userServices";
import { useDispatch } from "react-redux";
import { fetchUser } from "../../../redux/actions/auth.action";
import { useTitle } from "../../../hooks/useTitle";
import AuthRoleSwitcher from "../../../components/AuthRoleSwitcher";

function LoginUser() {
  useTitle("Đăng nhập Ứng viên / IT Job");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [messageApi, contextHolder] = message.useMessage();

  const onFinish = async (values) => {
    try {
      const { email, password } = values;
      await loginUser({ email, password });
      messageApi.open({
        type: "success",
        content: "Đăng nhập thành công",
      });
      dispatch(fetchUser());
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (err) {
      messageApi.open({
        type: "error",
        content: err.response?.data?.message || "Không thể đăng nhập",
      });
    }
  };

  return (
    <>
      {contextHolder}
      <AuthRoleSwitcher type="login" role="user" />
      
      <LoginForm onFinish={onFinish} userType="user" />
    </>
  );
}

export default LoginUser;