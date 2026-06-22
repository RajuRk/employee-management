import React, { useState } from "react";
import type { RegisterData } from "../../types";
import Profile from "../../assets/icons/profile.svg";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";
import { authRegisterValidation } from "../../utils/validation";
import { authServices } from "../../services/authService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader } from "../../components/common/Loader";

export const Register = () => {
  const [formData, setFormData] = useState<RegisterData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    avatar: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    avatar: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const [avatarFile, setAvatarFile] = useState<File | undefined>(undefined);

  const handleOnchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const file = e.target.files?.[0];

    if (name === "avatar") {
      setAvatarFile(file);
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData((prev) => ({ ...prev, avatar: reader.result as string }));
        };
        reader.readAsDataURL(file);
      } else {
        setFormData((prev) => ({ ...prev, avatar: "" }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }

    const errorMsg = authRegisterValidation(
      name,
      value,
      formData.password,
      file,
    );
    setError((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    try {
      setIsLoading(true);
      e.preventDefault();

      const newErrors = {
        firstName: authRegisterValidation("firstName", formData.firstName),
        lastName: authRegisterValidation("lastName", formData.lastName),
        email: authRegisterValidation("email", formData.email),
        phone: authRegisterValidation("phone", formData.phone),
        password: authRegisterValidation("password", formData.password),
        confirmPassword: authRegisterValidation(
          "confirmPassword",
          formData.confirmPassword,
          formData.password,
        ),
        avatar: authRegisterValidation(
          "avatar",
          formData.avatar,
          undefined,
          avatarFile,
        ),
      };

      setError(newErrors);

      const hasErrors = Object.values(newErrors).some((msg) => msg);
      if (hasErrors) return;

      await authServices.register(formData, avatarFile);
      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <div className="flex flex-col w-[500px] shadow rounded-md p-4">
        <div className="flex items-center">
          <img src={Profile} alt="profile" className="w-10 h-10 mb-4" />
          <h1 className="text-primary-color text-2xl font-bold mb-6">
            Employee Management
          </h1>
        </div>
        <div className="mb-3 text-center">
          <h2 className="font-semibold text-xl">Welcome Back</h2>
          <p className="text-secondary-color">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div>
            <Input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleOnchange}
              placeholder="Enter First Name"
              errors={error.firstName}
            />
            <Input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleOnchange}
              placeholder="Enter Last Name"
              errors={error.lastName}
            />
            <Input
              type="text"
              name="email"
              value={formData.email}
              onChange={handleOnchange}
              placeholder="Enter Email"
              errors={error.email}
            />
            <Input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleOnchange}
              placeholder="Enter Phone Number"
              errors={error.phone}
            />
            <Input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleOnchange}
              placeholder="Enter Password"
              errors={error.password}
            />
            <Input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleOnchange}
              placeholder="Enter Confirm Password"
              errors={error.confirmPassword}
            />
            <Input
              type="file"
              name="avatar"
              value={formData.avatar}
              onChange={handleOnchange}
              placeholder="Enter Avatar"
              errors={error.avatar}
            />
          </div>
          <Button type="submit" label="Register" />
          <div className="text-center mt-2 text-sm">
            <a onClick={() => navigate("/login")}>
              <p className="cursor-pointer text-sm">Back to Login</p>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
