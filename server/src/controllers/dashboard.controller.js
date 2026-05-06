import Task from "../models/task.model.js";

export const getDashboardData = async (
   req,
   res
) => {
   try {
      let query = {
         isDeleted: false
      };

      if (req.user.role === "MEMBER") {
         query.$or = [
            {
               assignedTo: req.user._id
            },
            {
               createdBy: req.user._id
            }
         ];
      } else {
         query.team = req.user.team;
      }

      const totalTasks =
         await Task.countDocuments(query);

      const completedTasks =
         await Task.countDocuments({
            ...query,
            status: "DONE"
         });

      const pendingTasks =
         await Task.countDocuments({
            ...query,
            status: "TODO"
         });

      res.json({
         success: true,
         totalTasks,
         completedTasks,
         pendingTasks
      });
   } catch (error) {
      res.status(500).json({
         message: error.message
      });
   }
};