import { del, get, patch, post } from "../utils";

// ==================== AUTH ====================
export const loginUser = (data) => post(`users/auth/login`, data);

export const logoutUser = () => post(`users/auth/logout`);

export const registerUser = (data) => post(`users/auth/register`, data);

export const cancelRegisterUser = (data) => post(`users/auth/register/cancel-register`, data);

export const checkEmailOtpUser = (data) => post(`users/auth/register/checkEmailOtp`, data);

export const resendCheckEmailOtpUser = (data) => post(`users/auth/register/resendCheckEmailOtp`, data);

export const forgotPasswordUser = (data) => post(`users/password/forgot`, data);

export const otpPasswordUser = (data) => post(`users/password/otp`, data);

export const resendOtpPasswordUser = (data) => post(`users/password/resendOtp`, data);

export const resetPasswordUser = (data) => post(`users/password/reset`, data);

// ==================== PROFILE ====================
export const getProfileUser = () => get(`users/me`);

export const editUser = (data) => patch(`users/me/edit`, data);

export const deleteAccountUser = () => del(`users/me/delete`);

export const changePasswordUser = (data) => patch(`users/me/change-password`, data);

// ==================== MY CVs (CV cá nhân) ====================
export const getMyCvs = () => get(`users/my-cvs`);

export const getDetailMyCv = (id) => get(`users/my-cvs/detail/${id}`);

export const createMyCv = (data) => post(`users/my-cvs/create`, data);

export const editMyCv = (id, data) => patch(`users/my-cvs/edit/${id}`, data);

export const deleteMyCv = (id) => del(`users/my-cvs/delete/${id}`);

// ==================== SENT CVs (CV đã gửi ứng tuyển) ====================
export const getSentCvs = () => get(`users/sent-cvs`);

export const getSentCvDetail = (id) => get(`users/sent-cvs/detail/${id}`);

export const withdrawCv = (id) => del(`users/sent-cvs/withdraw/${id}`);