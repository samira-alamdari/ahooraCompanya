
import axiosInstance from './axiosInstance';


export const loginUser = async ({ email, password }) => {
  try {
    const response = await axiosInstance.get(`/users?email=${email}`);
    const user = response.data[0]; 

    if (!user) {
      throw new Error("کاربری با این ایمیل یافت نشد.");
    }
    
    if (user.password !== password) {
      throw new Error("رمز عبور اشتباه است.");
    }

    const fakeToken = `token-for-${user.id}-${Date.now()}`;

    const { password: _, ...userData } = user; 
    
    return { user: userData, token: fakeToken };

  } catch (error) {
    throw error.response?.data || error.message || "خطا در ورود به سیستم.";
  }
};

export const registerUser = async (formData) => {
  try {
    const existingUsers = await axiosInstance.get(`/users?email=${formData.email}`);
    if (existingUsers.data.length > 0) {
      throw new Error("این ایمیل قبلاً ثبت شده است.");
    }

    const response = await axiosInstance.post('/users', {
      fullName: formData.fullName,
      email: formData.email,
      mobile: formData.mobile,
      password: formData.password,
    });
    
    
    return response.data;
    
  } catch (error) {
    throw error.response?.data || error.message || "خطا در ثبت‌نام.";
  }
};