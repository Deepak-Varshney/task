import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";

const LoginPage = () => {
   const navigate = useNavigate();

   const [formData, setFormData] = useState({
      email: "",
      password: ""
   });

   const [loading, setLoading] = useState(false);

   const handleChange = (e) => {
      setFormData({
         ...formData,
         [e.target.name]: e.target.value
      });
   };

   const handleSubmit = async (e) => {
      e.preventDefault();

      try {
         setLoading(true);

         const response = await api.post(
            "/auth/login",
            formData
         );

         localStorage.setItem(
            "token",
            response.data.token
         );

         localStorage.setItem(
            "user",
            JSON.stringify(response.data.user)
         );

         navigate("/dashboard");
      } catch (error) {
         alert(
            error.response?.data?.message ||
            "Login failed"
         );
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
         <div className="bg-white p-8 rounded-xl shadow-md w-[400px]">
            <h1 className="text-2xl font-bold mb-6">
               Login
            </h1>

            <form
               onSubmit={handleSubmit}
               className="space-y-4"
            >
               <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
               />

               <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-lg"
               />

               <button className="w-full bg-black text-white p-3 rounded-lg">
                  {loading ? "Loading..." : "Login"}
               </button>
               <p className="text-center mt-5">
                  Don't have an account?

                  <span
                     onClick={() => navigate("/register")}
                     className="font-semibold cursor-pointer ml-2"
                  >
                     Register
                  </span>
               </p>
            </form>
         </div>
      </div>
   );
};

export default LoginPage;