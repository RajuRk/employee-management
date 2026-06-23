import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { Login, Register } from "./pages/Login";
import { Dashboard } from "./pages/Dashboard/Dashboard";
import { AuthProvider } from "./context";
import { ProtectedRoute, PublicRoute } from "./routes/ProtectedRoutes";
import { Employee } from "./pages/Employees/EmployeeList";
import { Layout } from "./components/layout/Layout";
import { Notfound } from "./pages/Notfound";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public routes for unauthenticated users */}
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Protected routes for authenticated users */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<Employee />} />
              <Route path="*" element={<Notfound />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
