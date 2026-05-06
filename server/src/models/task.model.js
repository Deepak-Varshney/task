import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
   {
      title: String,
      description: String,
      status: {
         type: String,
         enum: ["TODO", "IN_PROGRESS", "DONE"],
         default: "TODO"
      },
      priority: {
         type: String,
         enum: ["LOW", "MEDIUM", "HIGH"],
         default: "MEDIUM"
      },
      assignedTo: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User"
      },
      team: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Team"
      },

      createdBy: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User"
      },

      isDeleted: {
         type: Boolean,
         default: false
      }
   },
   {
      timestamps: true
   }
);

export default mongoose.model("Task", taskSchema);