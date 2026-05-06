import express, { Router } from "express";

import {
   addMemberToTeam,
   createTeam,
   getTeamMembers,
   getTeams
} from "../controllers/team.controller.js";

import protect from "../middleware/auth.middleware.js";
import authorizeRoles from "../middleware/role.middleware.js";

const router = Router();

router.post(
   "/",
   protect,
   authorizeRoles("SUPER_ADMIN"),
   createTeam
);

router.post(
   "/add-member",
   protect,
   authorizeRoles(
      "SUPER_ADMIN",
      "TEAM_ADMIN"
   ),
   addMemberToTeam
);
router.get(
   "/",
   protect,
   getTeams
);
router.get(
   "/members",
   protect,
   getTeamMembers
);

export default router;