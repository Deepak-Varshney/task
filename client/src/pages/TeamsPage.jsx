import { useEffect, useState } from "react";

import api from "../api/axios";

import Navbar from "../components/Navbar";

const TeamsPage = () => {
   const [teams, setTeams] = useState([]);

   const [users, setUsers] = useState([]);

   const [name, setName] = useState("");

   const [selectedTeam, setSelectedTeam] =
      useState("");

   const [selectedUser, setSelectedUser] =
      useState("");

   const token = localStorage.getItem("token");


   const fetchTeams = async () => {
      try {
         const response = await api.get(
            "/teams",
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setTeams(response.data.teams);
      } catch (error) {
         console.log(error);
      }
   };

   const fetchUsers = async () => {
      try {
         const response = await api.get(
            "/users",
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setUsers(response.data.users);
      } catch (error) {
         console.log(error);
      }
   };

   useEffect(() => {
      fetchTeams();
      fetchUsers();
   }, []);

   const createTeam = async (e) => {
      e.preventDefault();

      try {
         await api.post(
            "/teams",
            {
               name
            },
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setName("");

         fetchTeams();
      } catch (error) {
         console.log(error);
      }
   };

   const addMember = async (e) => {
      e.preventDefault();

      try {
         await api.post(
            "/teams/add-member",
            {
               teamId: selectedTeam,
               userId: selectedUser
            },
            {
               headers: {
                  Authorization: `Bearer ${token}`
               }
            }
         );

         setSelectedTeam("");
         setSelectedUser("");

         fetchTeams();
      } catch (error) {
         console.log(error);
      }
   };
   const u = JSON.parse(
      localStorage.getItem("user")
   );
   const filteredTeams =
      u.role === "SUPER_ADMIN"
         ? teams
         : teams.filter(
            (team) =>
               team.admin === u._id ||
               team.admin?._id === u._id
         );
   return (
      <>
         <Navbar />

         <div className="bg-gray-50 min-h-screen">
            <div className="max-w-7xl mx-auto p-10">
               <h1 className="text-4xl font-bold mb-10">
                  Teams
               </h1>


               <div className="grid md:grid-cols-2 gap-8 mb-10">
                  {u.role == 'SUPER_ADMIN' && <form
                     onSubmit={createTeam}
                     className="bg-white border rounded-2xl p-6 shadow-sm"
                  >
                     <h2 className="text-2xl font-semibold mb-5">
                        Create Team
                     </h2>

                     <input
                        type="text"
                        placeholder="Team name"
                        value={name}
                        onChange={(e) =>
                           setName(
                              e.target.value
                           )
                        }
                        className="border p-3 rounded-xl w-full"
                     />

                     <button className="bg-black text-white px-5 py-3 rounded-xl mt-5 hover:opacity-90 transition">
                        Create Team
                     </button>
                  </form>}

                  {(u.role == 'TEAM_ADMIN' || u.role == 'SUPER_ADMIN') && <form
                     onSubmit={addMember}
                     className="bg-white border rounded-2xl p-6 shadow-sm"
                  >
                     <h2 className="text-2xl font-semibold mb-5">
                        Add Member
                     </h2>

                     <select
                        value={selectedTeam}
                        onChange={(e) =>
                           setSelectedTeam(
                              e.target.value
                           )
                        }
                        className="border p-3 rounded-xl w-full mb-4"
                     >
                        <option value="">
                           Select Team
                        </option>

                        {filteredTeams.map((team) => (
                           <option
                              key={team._id}
                              value={team._id}
                           >
                              {team.name}
                           </option>
                        ))}
                     </select>

                     <select
                        value={selectedUser}
                        onChange={(e) =>
                           setSelectedUser(
                              e.target.value
                           )
                        }
                        className="border p-3 rounded-xl w-full"
                     >
                        <option value="">
                           Select User
                        </option>

                        {users.map((user) => (
                           <option
                              key={user._id}
                              value={user._id}
                           >
                              {user.name}
                           </option>
                        ))}
                     </select>

                     <button className="bg-black text-white px-5 py-3 rounded-xl mt-5 hover:opacity-90 transition">
                        Add Member
                     </button>
                  </form>}
               </div>

               <div className="space-y-5">
                  {filteredTeams.map((team) => (
                     <div
                        key={team._id}
                        className="bg-white border rounded-2xl p-6 shadow-sm"
                     >
                        <h2 className="text-2xl font-semibold">
                           {team.name}
                        </h2>

                        <p className="mt-4 font-medium">
                           Members
                        </p>

                        <div className="flex flex-wrap gap-3 mt-3">
                           {team.members.map(
                              (member) => (
                                 <div
                                    key={
                                       member._id
                                    }
                                    className="bg-gray-100 px-4 py-2 rounded-xl"
                                 >
                                    {
                                       member.name
                                    }
                                 </div>
                              )
                           )}
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </>
   );
};

export default TeamsPage;