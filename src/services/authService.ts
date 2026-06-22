import api from "./api";
import type { Login, User, RegisterData } from "../types/auth";

export const authServices = {
  async login(credentials: Login): Promise<User> {
    const response = await api.get<User[]>(
      `/users?email=${encodeURIComponent(credentials.email)}`,
    );
    const users = response.data;
    const user = users[0];

    if (!user || credentials.password !== user.password) {
      throw new Error("Invalid email or password");
    }

    return user;
  },

  async register(userData: RegisterData, avatarFile?: File): Promise<User> {
    const checkResponse = await api.get(`/users?email=${userData.email}`);

    const existingUser = checkResponse.data.length > 0;

    if (existingUser) {
      throw new Error("Email Already Registered!");
    }

    // Upload avatar file if provided
    let avatarUrl = "";
    if (avatarFile) {
      const formData = new FormData();
      formData.append("avatar", avatarFile);
      const uploadResponse = await api.post("/upload/avatar", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      avatarUrl = uploadResponse.data.avatarUrl;
    }

    const { confirmPassword, avatar, ...userWithoutExtra } = userData;

    const newUser = {
      ...userWithoutExtra,
      avatar: avatarUrl,
      id: `u_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    const response = await api.post(`/users`, newUser);

    return response.data;
  },

  async verifyToken(email: string): Promise<{ success: boolean; data?: User }> {
    try {
      // Look up the user by email in the JSON database
      const response = await api.get<User[]>(
        `/users?email=${encodeURIComponent(email)}`,
      );
      const users = response.data;
      if (users && users.length > 0) {
        return { success: true, data: users[0] };
      }
      return { success: false };
    } catch {
      return { success: false };
    }
  },
};
