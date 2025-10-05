import { SET_USER, SET_COMPANY, LOGOUT } from "../actions/auth.action";

const initialState = {
  user: null,
  isAuthenticated: false,
  userType: null, // 'user' hoặc 'company'
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_USER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        userType: 'user',
      };
    case SET_COMPANY:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        userType: 'company',
      };
    case LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        userType: null,
      };
    default:
      return state;
  }
};

export default authReducer;