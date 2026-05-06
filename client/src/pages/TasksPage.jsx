import { useEffect, useState } from "react";

import api from "../api/axios";
import Navbar from "../components/Navbar";

const TasksPage = () => {
   const [tasks, setTasks] = useState([]);

   const [title, setTitle] = useState("");

   const [description, setDescription] =
      useState("");
   const [members, setMembers] = useState([]);

   const [assignedTo, setAssignedTo] =
      useState("");
   const [search, setSearch] = useState("");

   const [status, setStatus] = useState("");

   const [page, setPage] = useState(1);

   const token = localStorage.getItem("token");
   const u = JSON.parse(
      localStorage.getItem("user")
   );

   const fetchMembers = async () => {
      try {
         const response = await api.get(
            "/teams/members",
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setMembers(response.data.users);
      } catch (error) {
         console.log(error);
      }
   };
   const fetchTasks = async () => {
      try {
         const response = await api.get(
            `/tasks?search=${search}&status=${status}&page=${page}`,
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setTasks(response.data.tasks);
      } catch (error) {
         console.log(error);
      }
   };

   useEffect(() => {
      fetchTasks();
      fetchMembers();
   }, [search, status, page]);

   const createTask = async (e) => {
      e.preventDefault();

      try {
         await api.post(
            "/tasks",
            {
               title,
               description,
               assignedTo
            },
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setTitle("");
         setDescription("");

         fetchTasks();
      } catch (error) {
         console.log(error);
      }
   };

   const updateTask = async (id, status) => {
      try {
         await api.patch(
            `/tasks/${id}`,
            {
               status
            },
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         fetchTasks();
      } catch (error) {
         console.log(error);
      }
   };

   const deleteTask = async (id) => {
      try {
         await api.delete(`/tasks/${id}`, {
            headers: {
               Authorization: `Bearer ${token}`
            }
         });

         fetchTasks();
      } catch (error) {
         console.log(error);
      }
   };

   return (
      <>
         <Navbar />

         <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto p-10">
               <h1 className="text-4xl font-bold mb-10">
                  Tasks
               </h1>

               <form
                  onSubmit={createTask}
                  className="bg-white border rounded-2xl p-6 shadow-sm mb-8 space-y-4"
               >
                  <input
                     type="text"
                     placeholder="Task title"
                     value={title}
                     onChange={(e) =>
                        setTitle(e.target.value)
                     }
                     className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2"
                  />

                  <textarea
                     placeholder="Description"
                     value={description}
                     onChange={(e) =>
                        setDescription(
                           e.target.value
                        )
                     }
                     className="w-full border p-3 rounded-xl focus:outline-none focus:ring-2"
                  />
                  <select
                     value={assignedTo}
                     onChange={(e) =>
                        setAssignedTo(e.target.value)
                     }
                     className="w-full border p-3 rounded-xl"
                  >
                     <option value="">
                        Select Member
                     </option>

                     {members.map((member) => (
                        <option
                           key={member._id}
                           value={member._id}
                        >
                           {member.name}
                        </option>
                     ))}
                  </select>

                  <button className="bg-black text-white px-5 py-3 rounded-xl hover:opacity-90 transition">
                     Create Task
                  </button>
               </form>

               <div className="flex gap-4 mb-8">
                  <input
                     type="text"
                     placeholder="Search tasks"
                     value={search}
                     onChange={(e) =>
                        setSearch(e.target.value)
                     }
                     className="border p-3 rounded-xl w-full bg-white"
                  />

                  <select
                     value={status}
                     onChange={(e) =>
                        setStatus(e.target.value)
                     }
                     className="border p-3 rounded-xl bg-white"
                  >
                     <option value="">
                        All
                     </option>

                     <option value="TODO">
                        TODO
                     </option>

                     <option value="IN_PROGRESS">
                        IN PROGRESS
                     </option>

                     <option value="DONE">
                        DONE
                     </option>
                  </select>
               </div>

               <div className="space-y-5">
                  {tasks.map((task) => (
                     <div
                        key={task._id}
                        className="bg-white border rounded-2xl p-6 shadow-sm"
                     >
                        <h2 className="text-2xl font-semibold">
                           {task.title}
                        </h2>

                        <p className="mt-3 text-gray-600">
                           {task.description}
                        </p>

                        <div className="mt-4">
                           <span className="text-sm text-gray-500">
                              Status
                           </span>

                           <p className="font-semibold mt-1">
                              {task.status}
                           </p>
                        </div>

                        <div className="flex flex-wrap gap-3 mt-6">
                           <button
                              onClick={() =>
                                 updateTask(
                                    task._id,
                                    "IN_PROGRESS"
                                 )
                              }
                              className="bg-yellow-500 text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
                           >
                              In Progress
                           </button>

                           <button
                              onClick={() =>
                                 updateTask(
                                    task._id,
                                    "DONE"
                                 )
                              }
                              className="bg-green-600 text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
                           >
                              Done
                           </button>

                           <button
                              onClick={() =>
                                 deleteTask(
                                    task._id
                                 )
                              }
                              className="bg-red-500 text-white px-4 py-2 rounded-xl hover:opacity-90 transition"
                           >
                              Delete
                           </button>
                        </div>
                     </div>
                  ))}
               </div>

               <div className="flex gap-4 mt-4">
                  <button
                     onClick={() =>
                        setPage(page - 1)
                     }
                     disabled={page === 1}
                     className="border px-5 py-2 rounded-xl bg-white disabled:opacity-50"
                  >
                     Prev
                  </button>

                  <button
                     onClick={() =>
                        setPage(page + 1)
                     }
                     className="border px-5 py-2 rounded-xl bg-white"
                  >
                     Next
                  </button>
               </div>
            </div>
         </div>
      </>
   );
};

export default TasksPage;