import { useEffect, useState } from "react";
import { employeeServices } from "../../services/employeeService";
import type { EmployeeListProps } from "../../types";
import { Table } from "../../components/common/Table";
import type { Column } from "../../components/common/Table";
import { Button } from "../../components/common/Button";
import { SlideModal } from "../../components/common/SlideModal";
import { Input } from "../../components/common/Input";
import { toast } from "react-toastify";
import { employeeValidation } from "../../utils/validation";
import { Select } from "../../components/common/Select";
import api from "../../services/api";

export const Employee = () => {
  const [employees, setEmployees] = useState<EmployeeListProps[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<Omit<EmployeeListProps, "id">>({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    departmentId: 1,
    designation: "",
    experience: 0,
    salary: 0,
    dateOfJoining: "",
    status: "Active",
    avatar: "",
  });
  const [errors, setErrors] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    designation: "",
    experience: "",
    salary: "",
    dateOfJoining: "",
    status: "",
    avatar: "",
  });

  const departmentOptions = [
    { value: "1", label: "React Developer" },
    { value: "2", label: "HR Manager" },
    { value: "3", label: "Frontend Developer" },
    { value: "4", label: "Backend Developer" },
    { value: "5", label: "QA Engineer" },
    { value: "6", label: "Project Manager" },
    { value: "7", label: "Team Lead" },
    { value: "8", label: "UI Designer" },
    { value: "9", label: "Full Stack Developer" },
    { value: "10", label: "DevOps Engineer" },
  ];

  const columns: Column<EmployeeListProps>[] = [
    {
      header: "ID",
      accessorKey: "id",
    },
    {
      header: "Employee ID",
      accessorKey: "employeeId",
    },
    {
      header: "Avatar",
      accessorKey: "avatar",
      cell: (value: string) =>
        value ? (
          <img
            src={value}
            alt="avatar"
            className="h-8 w-8 rounded-full object-cover"
          />
        ) : (
          "No Avatar"
        ),
    },
    {
      header: "First Name",
      accessorKey: "firstName",
    },
    {
      header: "Last Name",
      accessorKey: "lastName",
    },
    {
      header: "Email",
      accessorKey: "email",
    },
    {
      header: "Phone",
      accessorKey: "phone",
    },
    {
      header: "Designation",
      accessorKey: "designation",
    },
    {
      header: "Experience",
      accessorKey: "experience",
    },
    {
      header: "Salary",
      accessorKey: "salary",
    },
    {
      header: "Date of Joining",
      accessorKey: "dateOfJoining",
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (value: string) =>
        value === "Active" ? (
          <button className="text-green-600">Active</button>
        ) : value === "Inactive" ? (
          <button className="text-red-600">Inactive</button>
        ) : (
          <button className="text-yellow-600">On Leave</button>
        ),
    },
    {
      header: "Action",
      accessorKey: "action",
      cell: (_, employee: EmployeeListProps) => (
        <div className="flex gap-2">
          <Button label="Edit" onClick={() => handleEdit(employee.id)} />
          <Button label="Delete" onClick={() => handleDelete(employee.id)} />
        </div>
      ),
    },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;

    if (name === "avatar") {
      const fileInput = e.target as HTMLInputElement;
      const file = fileInput.files?.[0] || null;
      setAvatarFile(file);
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData((prev) => ({
            ...prev,
            avatar: reader.result as string,
          }));
        };
        reader.readAsDataURL(file);
      } else {
        setFormData((prev) => ({
          ...prev,
          avatar: "",
        }));
      }

      let errorMsg = "";
      if (file) {
        const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
        if (!allowedTypes.includes(file.type)) {
          errorMsg = "Only PNG, JPEG, and JPG files are allowed";
        } else if (file.size > 500 * 1024) {
          errorMsg = "File size must be less than 500 KB";
        }
      }
      setErrors((prev) => ({
        ...prev,
        avatar: errorMsg,
      }));
      return;
    }

    const parsedValue =
      name === "experience" || name === "salary" || name === "departmentId"
        ? Number(value)
        : value;

    setFormData((prev) => ({
      ...prev,
      [name]: parsedValue,
    }));
    const errorMsg = employeeValidation(name, parsedValue);
    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg || "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      e.preventDefault();

      const employeeIdError = employeeValidation(
        "employeeId",
        formData.employeeId,
      );
      const firstNameError = employeeValidation(
        "firstName",
        formData.firstName,
      );
      const lastNameError = employeeValidation("lastName", formData.lastName);
      const emailError = employeeValidation("email", formData.email);
      const phoneError = employeeValidation("phone", formData.phone);
      const designationError = employeeValidation(
        "designation",
        formData.designation,
      );
      const experienceError = employeeValidation(
        "experience",
        formData.experience,
      );
      const salaryError = employeeValidation("salary", formData.salary);
      const dateOfJoiningError = employeeValidation(
        "dateOfJoining",
        formData.dateOfJoining,
      );
      const statusError = employeeValidation("status", formData.status);

      const newErrors = {
        employeeId: employeeIdError || "",
        firstName: firstNameError || "",
        lastName: lastNameError || "",
        email: emailError || "",
        phone: phoneError || "",
        designation: designationError || "",
        experience: experienceError || "",
        salary: salaryError || "",
        dateOfJoining: dateOfJoiningError || "",
        status: statusError || "",
        avatar: errors.avatar || "",
      };

      setErrors(newErrors);

      const hasErrors = Object.values(newErrors).some((msg) => msg);
      if (hasErrors) return;

      let avatarUrl = editId ? formData.avatar : "";

      if (avatarFile) {
        const avatarData = new FormData();
        avatarData.append("avatar", avatarFile);

        const uploadResponse = await api.post("/upload/avatar", avatarData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        avatarUrl = uploadResponse.data.avatarUrl;
      }

      if (editId) {
        const response = await employeeServices.EmployeeUpdate(editId, {
          ...formData,
          avatar: avatarUrl,
        });
        if (response && response.id) {
          toast.success("Employee updated successfully");
          setEmployees((prev) =>
            prev.map((emp) =>
              String(emp.id) === String(editId) ? response : emp,
            ),
          );
          setIsModalOpen(false);
          handleReset();
        }
      } else {
        const response = await employeeServices.EmployeeCreate({
          ...formData,
          avatar: avatarUrl,
        });
        if (response && response.id) {
          toast.success("Employee created successfully");
          setEmployees((prev) => [...prev, response]);
          setIsModalOpen(false);
          handleReset();
        }
      }
    } catch (error: any) {
      console.log(error);
      toast.error(error.message || "Failed to save employee");
    }
  };

  const handleEdit = async (id: string | number) => {
    try {
      const idStr = String(id);
      setEditId(idStr);
      const response = await employeeServices.EmployeeGet(idStr);
      if (response) {
        setFormData({
          employeeId: response.employeeId,
          firstName: response.firstName,
          lastName: response.lastName,
          email: response.email,
          phone: response.phone,
          departmentId: response.departmentId,
          designation: response.designation,
          experience: response.experience,
          salary: response.salary,
          dateOfJoining: response.dateOfJoining,
          status: response.status,
          avatar: response.avatar,
        });
        setIsModalOpen(true);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch employee details");
    }
  };

  const handleDelete = async (id: string | number) => {
    const idStr = String(id);
    console.log("Deleting employee with ID:", idStr);
    if (!idStr) {
      toast.error("Employee ID is missing or invalid");
      return;
    }
    if (window.confirm("Are you sure you want to delete this employee?")) {
      try {
        await employeeServices.EmployeeDelete(idStr);
        setEmployees((prev) => prev.filter((emp) => String(emp.id) !== idStr));
        toast.success("Employee deleted successfully");
      } catch (error) {
        console.log(error);
        toast.error("Failed to delete employee");
      }
    }
  };

  const handleReset = () => {
    setEditId(null);
    setAvatarFile(null);
    setFormData({
      employeeId: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      departmentId: 1,
      designation: "",
      experience: 0,
      salary: 0,
      dateOfJoining: "",
      status: "Active",
      avatar: "",
    });
    setErrors({
      employeeId: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      designation: "",
      experience: "",
      salary: "",
      dateOfJoining: "",
      status: "",
      avatar: "",
    });
  };

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const data = await employeeServices.EmployeeList();
        if (data) {
          setEmployees(data);
        } else {
          toast.error("No employees found");
        }
      } catch (err) {
        console.error("Failed to load employees:", err);
        toast.error("Failed to load employees");
      }
    };
    fetchEmployees();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-2xl font-semibold">Employee List</h1>
        <div className="w-[200px]">
          <Button
            label="Add Employee"
            onClick={() => setIsModalOpen(true)}
          ></Button>
        </div>
      </div>

      <SlideModal
        title={editId ? "Update Employee" : "Add Employee"}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          handleReset();
        }}
      >
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Employee ID"
              type="text"
              name="employeeId"
              value={formData.employeeId}
              onChange={handleInputChange}
              placeholder="Enter Employee ID"
              errors={errors.employeeId}
            />
            <Input
              label="First Name"
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              placeholder="Enter First Name"
              errors={errors.firstName}
            />
            <Input
              label="Last Name"
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleInputChange}
              placeholder="Enter Last Name"
              errors={errors.lastName}
            />
            <Input
              label="Email"
              type="text"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Enter Email"
              errors={errors.email}
            />
            <Input
              label="Phone"
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="Enter Phone"
              errors={errors.phone}
            />
            <Select
              label={"Designation"}
              name="designation"
              id="designation"
              value={String(formData.designation)}
              onChange={handleInputChange}
              options={departmentOptions}
              errors={errors.designation}
            />
            <Input
              label="Experience"
              type="number"
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              placeholder="Enter Experience"
              errors={errors.experience}
            />
            <Input
              label="Salary"
              type="number"
              name="salary"
              value={formData.salary}
              onChange={handleInputChange}
              placeholder="Enter Salary"
              errors={errors.salary}
            />
            <Input
              label="Date of Joining"
              type="date"
              name="dateOfJoining"
              value={formData.dateOfJoining}
              onChange={handleInputChange}
              placeholder="Select Date of Joining"
              errors={errors.dateOfJoining}
            />
            <div className="col-span-2 flex items-center gap-4 border-t pt-4 mt-2">
              <div className="h-16 w-16 rounded-full border border-gray-200 overflow-hidden bg-gray-50 flex items-center justify-center flex-shrink-0">
                {formData.avatar ? (
                  <img
                    src={formData.avatar}
                    alt="Avatar preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <span className="text-[10px] font-medium uppercase text-gray-400">
                      No Image
                    </span>
                  </div>
                )}
              </div>
              <div className="flex-grow">
                <Input
                  label="Upload Image"
                  type="file"
                  name="avatar"
                  onChange={handleInputChange}
                  placeholder="Select Image"
                  errors={errors.avatar}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            <Button type="submit" label={editId ? "Update" : "Submit"}></Button>
            <Button type="reset" label="Reset" onClick={handleReset}></Button>
          </div>
        </form>
      </SlideModal>

      {employees.length > 0 ? (
        <Table
          data={employees}
          columns={columns}
          searchKeys={["firstName", "lastName", "email"]}
          searchPlaceholder="Search employees..."
          filters={[
            {
              key: "status",
              label: "Status",
              options: [
                { label: "Active", value: "Active" },
                { label: "Inactive", value: "Inactive" },
                { label: "On Leave", value: "On Leave" },
              ],
            },
          ]}
          pageSize={5}
        />
      ) : (
        <div className="flex items-center justify-center h-[500px]">
          <p className="text-gray-500">No employees found</p>
        </div>
      )}
    </div>
  );
};
