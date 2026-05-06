import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
   {
      name: {
         type: String,
         required: true,
         trim: true
      },

      email: {
         type: String,
         required: true,
         unique: true,
         lowercase: true,
         trim: true
      },

      password: {
         type: String,
         required: true,
         minlength: 6
      },

      role: {
         type: String,
         enum: ["SUPER_ADMIN", "TEAM_ADMIN", "MEMBER"],
         default: "MEMBER"
      },

      team: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "Team",
         default: null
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

const User = mongoose.model("User", userSchema);

export default User;