import express from "express";
import {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} from "../controllers/task.controller.js";

import protect from "../middleware/auth.middleware.js";
import authorizeRoles from "../middleware/role.middleware.js";

const router = express.Router();

router.post(
    "/",
    protect,
    authorizeRoles(
        "SUPER_ADMIN",
        "TEAM_ADMIN"
    ),
    createTask
);

router.get(
    "/",
    protect,
    getTasks
);

router.patch(
    "/:id",
    protect,
    updateTask
);

router.delete(
    "/:id",
    protect,
    authorizeRoles(
        "SUPER_ADMIN",
        "TEAM_ADMIN"
    ),
    deleteTask
);

export default router;