import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    companyId: {
      type: String,
      required: [true, "Company ID is required"],
      uppercase: true,
      index: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
    },
    status: {
      type: String,
      default: "Planning",
      enum: ["Planning", "In Progress", "On Hold", "Completed"],
    },
    deadline: {
      type: Date,
      required: [true, "Deadline is required"],
    },
    budget: {
      type: Number,
      required: [true, "Budget is required"],
    },
    assignedEmployees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee",
      },
    ],
  },
  { timestamps: true }
);

// Auto transform _id to id in JSON serialization
projectSchema.set("toJSON", {
  virtuals: true,
  transform: (doc, ret) => {
    ret.id = ret._id.toString();
    if (ret.assignedEmployees) {
      ret.assignedEmployees = ret.assignedEmployees.map((emp) =>
        emp._id ? emp._id.toString() : emp.toString()
      );
    }
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

const Project = mongoose.model("Project", projectSchema);
export default Project;
