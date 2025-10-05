import { useNavigate } from "react-router-dom";
import "./AuthRoleSwitcher.scss";

const AuthRoleSwitcher = ({ type, role }) => {
  const navigate = useNavigate();

  return (
    <div className="auth-switcher">
      <span
        className={`auth-switcher__item ${role === "user" ? "auth-switcher__item--active" : ""}`}
        onClick={() => navigate(`/user/auth/${type}`)}
      >
        Ứng viên
      </span>

      <span className="auth-switcher__divider">|</span>

      <span
        className={`auth-switcher__item ${role === "company" ? "auth-switcher__item--active" : ""}`}
        onClick={() => navigate(`/company/auth/${type}`)}
      >
        Công ty
      </span>
    </div>
  );
};

export default AuthRoleSwitcher;