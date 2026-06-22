import React, { useState } from "react";
import Profile from "../../assets/icons/profile.svg";
import { Input } from "../../components/common/Input";
import { Button } from "../../components/common/Button";
import { authValidation } from "../../utils/validation";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Loader } from "../../components/common/Loader";
import { useAuth } from "../../context/AuthContext";

export const Login = () => {
  const { login } = useAuth();

  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ username: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleOnchange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "username") setUserName(value);
    if (name === "password") setPassword(value);

    const errorMsg = authValidation(name, value);
    setError((prev) => ({ ...prev, [name]: errorMsg }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    try {
      setIsLoading(true);
      e.preventDefault();

      const usernameError = authValidation("username", userName);
      const passwordError = authValidation("password", password);

      setError({ username: usernameError, password: passwordError });

      if (usernameError || passwordError) {
        return;
      }

      const data = await login({
        email: userName,
        password: password,
      });

      if (data.success) {
        toast.success("Login Success");
        navigate("/");
      } else {
        toast.error(data.error);
      }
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
              name="username"
              value={userName}
              onChange={handleOnchange}
              placeholder="Enter Username"
              errors={error.username}
            />
            <Input
              type="password"
              name="password"
              value={password}
              onChange={handleOnchange}
              placeholder="Enter Password"
              errors={error.password}
            />
          </div>
          <div className="mb-3">
            <Button type="submit" label="Login" />
          </div>
          <div className="flex justify-between text-sm ">
            <p className="cursor-pointer">Forgot Password</p>
            <a onClick={() => navigate("/register")}>
              <p className="cursor-pointer">Register</p>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
