import { getProfile } from "../../services/authServices";
import { getProfileUser } from "../../services/userServices";

// Action types
export const SET_USER = "SET_USER";
export const SET_COMPANY = "SET_COMPANY";
export const LOGOUT = "LOGOUT";

// Thunk Action: thử gọi cả 2 API để xác định user type
export const fetchUser = () => async (dispatch) => {
  try {
    // Thử gọi API Company trước
    try {
      const companyResponse = await getProfile();
      if (companyResponse && companyResponse.company) {
        dispatch({ 
          type: SET_COMPANY, 
          payload: {
            ...companyResponse.company,
            userType: 'company'
          }
        });
        return;
      }
    } catch (companyError) {
      // Nếu company API fail, thử user API
      console.log("Not a company account, trying user API...");
    }

    // Thử gọi API User
    try {
      const userResponse = await getProfileUser();
      if (userResponse && userResponse.user) {
        dispatch({ 
          type: SET_USER, 
          payload: {
            ...userResponse.user,
            userType: 'user'
          }
        });
        return;
      }
    } catch (userError) {
      console.log("Not a user account either");
    }

    // Nếu cả 2 đều fail, logout
    dispatch({ type: LOGOUT });
    
  } catch (error) {
    console.error("Lỗi lấy thông tin người dùng:", error.response?.data || error.message);
    dispatch({ type: LOGOUT });
  }
};