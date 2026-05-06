import { useState } from "react";

import { useNavigate } from "react-router-dom";

import api from "../api/axios";

const RegisterPage = () => {
   const navigate = useNavigate();

   const [formData, setFormData] = useState({
      name: "",
      email: "",
      password: "",
      role: "MEMBER"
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

         await api.post(
            "/auth/register",
            formData
         );

         alert("User registered successfully");

         navigate("/login");
      } catch (error) {
         alert(
            error.response?.data?.message ||
               "Registration failed"
         );
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="bg-gray-50 min-h-screen flex items-center justify-center">
         <div className="bg-white border rounded-2xl p-8 shadow-sm w-[450px]">
            <h1 className="text-3xl font-bold mb-8">
               Register
            </h1>

            <form
               onSubmit={handleSubmit}
               className="space-y-4"
            >
               <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
               />

               <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
               />

               <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
               />

               <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full border p-3 rounded-xl"
               >
                  <option value="MEMBER">
                     MEMBER
                  </option>

                  <option value="TEAM_ADMIN">
                     TEAM ADMIN
                  </option>

                  <option value="SUPER_ADMIN">
                     SUPER ADMIN
                  </option>
               </select>

               <button className="w-full bg-black text-white p-3 rounded-xl hover:opacity-90 transition">
                  {loading
                     ? "Loading..."
                     : "Register"}
               </button>
            </form>
         </div>
      </div>
   );
};

export default RegisterPage;