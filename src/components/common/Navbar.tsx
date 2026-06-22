import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export const Navbar = () => {
  const { logout } = useAuth();
  const navLink = [
    "Dashboard",
    "Employees",
    "Departments",
    "Settings",
    "Logout",
  ];

  return (
    <div className="flex items-center justify-between bg-primary-color p-4">
      <div className="flex items-start gap-4 flex-col">
        {navLink.map((link) => {
          if (link === "Logout") {
            return (
              <button
                key={link}
                onClick={logout}
                className="text-lg font-medium text-white hover:text-primary-color transition-colors cursor-pointer text-left"
              >
                {link}
              </button>
            );
          }
          return (
            <Link
              key={link}
              to={link === "Dashboard" ? "/" : `/${link.toLowerCase()}`}
              className="text-lg font-medium text-white hover:text-primary-color transition-colors"
            >
              {link}
            </Link>
          );
        })}
      </div>
      <div></div>
    </div>
  );
};
