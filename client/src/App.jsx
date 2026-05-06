import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/Dashboard";
import TasksPage from "./pages/TasksPage";
import TeamsPage from "./pages/TeamsPage";

function App() {
   const token = localStorage.getItem("token");

   return (
      <Routes>
         <Route
            path="/"
            element={
               token ? (
                  <Navigate to="/dashboard" />
               ) : (
                  <Navigate to="/login" />
               )
            }
         />

         <Route
            path="/login"
            element={<LoginPage />}
         />

         <Route
            path="/register"
            element={<RegisterPage />}
         />

         <Route
            path="/dashboard"
            element={<DashboardPage />}
         />

         <Route
            path="/tasks"
            element={<TasksPage />}
         />

         <Route
            path="/teams"
            element={<TeamsPage />}
         />
      </Routes>
   );
}

export default App;