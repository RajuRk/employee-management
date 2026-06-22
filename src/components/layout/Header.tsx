import { GiHamburgerMenu } from "react-icons/gi";
import Profile from "../../assets/icons/profile.svg";
import { useAuth } from "../../context";

export const Header = () => {
  const { user } = useAuth();

  return (
    <div className="flex items-center justify-between bg-primary-color p-4 border-b border-gray-200">
      <div className="flex items-center gap-4">
        <button>
          <GiHamburgerMenu className="w-5 h-5 text-[#1e293b]" />
        </button>
      </div>
      <div className="flex items-center gap-4">
        <img
          src={user?.avatar || Profile}
          alt="profile"
          className="w-10 h-10 rounded-full"
        />
        <div>
          <p>
            {user?.firstName} {user?.lastName}
          </p>
        </div>
      </div>
    </div>
  );
};
