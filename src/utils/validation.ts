export const authValidation = (name: string, value: string) => {
  if (name === "username") {
    if (value.length > 0 && value.length < 4) {
      return "Username must be at least 4 characters";
    } else if (value.length === 0) {
      return "Username is required";
    } else {
      return "";
    }
  }

  if (name === "password") {
    if (value.length > 0 && value.length < 6) {
      return "Password must be at least 6 characters";
    } else if (value.length === 0) {
      return "Password is required";
    } else {
      return "";
    }
  }
};

export const authRegisterValidation = (
  name: string,
  value: string,
  password?: string,
  file?: File,
) => {
  if (name === "firstName") {
    if (value.length > 0 && value.length < 3) {
      return "First name must be at least 3 characters";
    } else if (value.length === 0) {
      return "First name is required";
    } else {
      return "";
    }
  }

  if (name === "lastName") {
    if (value.length > 0 && value.length < 1) {
      return "Last name must be at least 1 characters";
    } else {
      return "";
    }
  }

  if (name === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) {
      return "Email is required";
    } else if (!emailRegex.test(value)) {
      return "Email is not valid";
    } else {
      return "";
    }
  }

  if (name === "phone") {
    const phoneRegex = /^[0-9]{10}$/;
    if (value.length === 0) {
      return "Phone number is required";
    } else if (!phoneRegex.test(value)) {
      return "Phone number is not valid";
    } else {
      return "";
    }
  }

  if (name === "password") {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    if (value.length === 0) {
      return "Password is required";
    } else if (!passwordRegex.test(value)) {
      return "Password is not valid";
    } else {
      return "";
    }
  }

  if (name === "confirmPassword") {
    if (value.length === 0) {
      return "Confirm password is required";
    } else if (value !== password) {
      return "Passwords do not match";
    } else {
      return "";
    }
  }

  if (name === "avatar") {
    const allowedTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (file && !allowedTypes.includes(file.type)) {
      return "Only PNG, JPEG, and JPG files are allowed";
    }

    const maxSize = 500 * 1024; // 500 KB
    if (file && file.size > maxSize) {
      return "File size must be less than 500 KB";
    }

    return "";
  }
};

export const employeeValidation = (name: string, value: string | number) => {
  if (name === "employeeId") {
    const val = value.toString();
    if (val.length === 0) {
      return "Employee ID is required";
    } else if (val.length < 3) {
      return "Employee ID must be at least 3 characters";
    } else {
      return "";
    }
  }

  if (name === "firstName") {
    const val = value.toString();
    if (val.length < 3) {
      return "First name must be at least 3 characters";
    } else if (val.length === 0) {
      return "First name is required";
    } else {
      return "";
    }
  }

  if (name === "lastName") {
    const val = value.toString();
    if (val.length < 1) {
      return "Last name must be at least 1 characters";
    } else {
      return "";
    }
  }

  if (name === "email") {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const val = value.toString();
    if (val.length === 0) {
      return "Email is required";
    } else if (!emailRegex.test(val)) {
      return "Email is not valid";
    } else {
      return "";
    }
  }

  if (name === "phone") {
    const phoneRegex = /^[0-9]{10}$/;
    const val = value.toString();
    if (val.length === 0) {
      return "Phone number is required";
    } else if (!phoneRegex.test(val)) {
      return "Phone number is not valid";
    } else {
      return "";
    }
  }

  if (name === "designation") {
    const val = value.toString();
    if (val.length === 0) {
      return "Designation is required";
    } else {
      return "";
    }
  }

  if (name === "experience") {
    const val = value.toString();
    if (val.length === 0) {
      return "Experience is required";
    } else if (val.length < 1) {
      return "Experience must be at least 1 characters";
    } else {
      return "";
    }
  }

  if (name === "salary") {
    const val = value.toString();
    if (val.length === 0) {
      return "Salary is required";
    } else if (val.length < 1) {
      return "Salary must be at least 1 characters";
    } else {
      return "";
    }
  }

  if (name === "dateOfJoining") {
    const val = value.toString();
    if (val.length === 0) {
      return "Date of joining is required";
    } else {
      return "";
    }
  }
};
