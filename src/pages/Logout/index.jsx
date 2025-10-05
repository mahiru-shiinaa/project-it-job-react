/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../services/authServices";
import { logoutUser } from "../../services/userServices";
import { fetchUser } from "../../redux/actions/auth.action";

function Logout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userType = useSelector((state) => state.auth.userType);

  useEffect(() => {
    const fetchLogout = async () => {
      try {
        // Gọi API logout tương ứng với user type
        if (userType === 'company') {
          await logout();
        } else if (userType === 'user') {
          await logoutUser();
        }
        
        dispatch(fetchUser());
        navigate("/");
      } catch (err) {
        alert(err.response?.data?.message || "Không thể đăng xuất");
      }
    };
    fetchLogout();
  }, []);

  return <></>;
}

export default Logout;