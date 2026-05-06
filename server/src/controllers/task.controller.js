import Task from "../models/task.model.js";
import User from "../models/user.model.js";

export const createTask = async (req, res) => {
   try {
      const { title, description, assignedTo } =
         req.body;
      const user = await User.findById(
         assignedTo
      );
      if (
         user.team.toString() !==
         req.user.team.toString()
      ) {
         return res.status(400).json({
            message: "User must belong to same team"
         });
      }
      const task = await Task.create({
         title,
         description,
         assignedTo,
         createdBy: req.user._id,
         team: req.user.team
      });

      res.status(201).json({
         success: true,
         task
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};



export const getTasks = async (req, res) => {
   try {
      const page = Number(req.query.page) || 1;

      const limit = Number(req.query.limit) || 5;

      const skip = (page - 1) * limit;

      const search = req.query.search || "";

      const status = req.query.status;

      let query = {
         isDeleted: false,
         title: {
            $regex: search,
            $options: "i"
         }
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

      if (status) {
         query.status = status;
      }
      const tasks = await Task.find(query)
         .skip(skip)
         .limit(limit)
         .sort({ createdAt: -1 });

      res.json({
         success: true,
         tasks
      });
   } catch (error) {
      res.status(500).json({
         message: error.message
      });
   }
};

export const updateTask = async (req, res) => {
   try {
      const { status } = req.body;

      const task = await Task.findById(
         req.params.id
      );

      if (!task) {
         return res.status(404).json({
            message: "Task not found"
         });
      }

      task.status = status;

      await task.save();

      res.json({
         success: true,
         task
      });
   } catch (error) {
      res.status(500).json({
         message: error.message
      });
   }
};

export const deleteTask = async (req, res) => {
   try {
      const task = await Task.findById(req.params.id);

      if (!task) {
         return res.status(404).json({
            message: "Task not found"
         });
      }

      task.isDeleted = true;

      await task.save();

      res.json({
         success: true,
         message: "Task deleted"
      });
   } catch (error) {
      res.status(500).json({
         message: error.message
      });
   }
};