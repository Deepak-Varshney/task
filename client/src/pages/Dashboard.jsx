import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import api from "../api/axios";

const DashboardPage = () => {
   const [data, setData] = useState({});

   const token = localStorage.getItem("token");

   const fetchDashboard = async () => {
      try {
         const response = await api.get(
            "/dashboard",
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setData(response.data);
      } catch (error) {
         console.log(error);
      }
   };

   useEffect(() => {
      fetchDashboard();
   }, []);

   return (
      <>
         <Navbar />

         <div className="p-10">
            <h1 className="text-3xl font-bold mb-10">
               Dashboard
            </h1>

            <div className="grid grid-cols-3 gap-5">
               <div className="border rounded-xl p-6">
                  <h2 className="text-lg font-semibold">
                     Total Tasks
                  </h2>

                  <p className="text-3xl mt-4">
                     {data.totalTasks}
                  </p>
               </div>

               <div className="border rounded-xl p-6">
                  <h2 className="text-lg font-semibold">
                     Completed
                  </h2>

                  <p className="text-3xl mt-4">
                     {data.completedTasks}
                  </p>
               </div>

               <div className="border rounded-xl p-6">
                  <h2 className="text-lg font-semibold">
                     Pending
                  </h2>

                  <p className="text-3xl mt-4">
                     {data.pendingTasks}
                  </p>
               </div>
            </div>
         </div>
      </>

   );
};

export default DashboardPage;