import api from "./api";
import type { EmployeeListProps } from "../types/employee";

export const employeeServices = {
  async EmployeeList(): Promise<EmployeeListProps[]> {
    try {
      const response = await api.get<EmployeeListProps[]>("/employees");
      if (response.data.length > 0) {
        return response.data;
      }
      return [];
    } catch (error) {
      console.log(error);
      return [];
    }
  },

  async EmployeeCreate(
    EmployeeData: Omit<EmployeeListProps, "id">,
  ): Promise<EmployeeListProps> {
    const checkResponse = await api.get(
      `/employees?email=${EmployeeData.email}`,
    );

    const existingEmployee = checkResponse.data.length > 0;

    if (existingEmployee) {
      throw new Error("Email Already Registered!");
    }

    const response = await api.post<EmployeeListProps>(
      "/employees",
      EmployeeData,
    );
    return response.data;
  },

  async EmployeeGet(id: string): Promise<EmployeeListProps> {
    const response = await api.get<EmployeeListProps>(`/employees/${id}`);
    return response.data;
  },

  async EmployeeUpdate(
    id: string,
    EmployeeData: Omit<EmployeeListProps, "id">,
  ): Promise<EmployeeListProps> {
    const response = await api.put<EmployeeListProps>(
      `/employees/${id}`,
      EmployeeData,
    );
    return response.data;
  },

  async EmployeeDelete(id: string): Promise<void> {
    if (!id || id.trim() === "" || id === "undefined") {
      throw new Error("Invalid Employee ID provided for deletion");
    }
    const response = await api.delete(`/employees/${id}`);
    return response.data;
  },
};
