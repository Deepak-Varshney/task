import Team from "../models/team.model.js";
import User from "../models/user.model.js";

export const createTeam = async (req, res) => {
   try {
      const { name, description } = req.body;

      const team = await Team.create({
         name,
         description,
         createdBy: req.user._id,
      });
      team.members.push(req.user._id);

      res.status(201).json({
         success: true,
         message: "Team created successfully",
         team
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};
export const getTeams = async (req, res) => {
   try {
      const teams = await Team.find().populate(
         "members",
         "name email role"
      );

      res.status(200).json({
         success: true,
         teams
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};


export const addMemberToTeam = async (req, res) => {
   try {
      const { teamId, userId } = req.body;

      const team = await Team.findById(teamId);

      if (!team) {
         return res.status(404).json({
            success: false,
            message: "Team not found"
         });
      }

      const user = await User.findById(userId);

      if (!user) {
         return res.status(404).json({
            success: false,
            message: "User not found"
         });
      }

      user.team = team._id;

      await user.save();

      team.members.push(user._id);

      await team.save();

      res.status(200).json({
         success: true,
         message: "Member added successfully"
      });
   } catch (error) {
      res.status(500).json({
         success: false,
         message: error.message
      });
   }
};

export const getTeamMembers = async (
   req,
   res
) => {
   console.log(req.user)
   try {
      const users = await User.find({
         team: req.user.team
      }).select("name email");

      res.json({
         success: true,
         users
      });
   } catch (error) {
      res.status(500).json({
         message: error.message
      });
   }
};