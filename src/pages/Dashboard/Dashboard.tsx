import { useAuth } from "../../context";

export const Dashboard = () => {
  const { isAuthenticated } = useAuth();
  return (
    <div className="flex">
      {isAuthenticated && (
        <>
          <div className="p-4">Dashboard</div>
        </>
      )}
    </div>
  );
};
