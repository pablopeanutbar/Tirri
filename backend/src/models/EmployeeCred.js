import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const employeeCredSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    companyId: {
      type: String,
      required: [true, "Company ID is required"],
      uppercase: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// ── Compound unique index: one credential per email per company ──
employeeCredSchema.index({ email: 1, companyId: 1 }, { unique: true });

// ── Hash password before saving ──
employeeCredSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// ── Compare password method ──
employeeCredSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const EmployeeCred = mongoose.model("EmployeeCred", employeeCredSchema);
export default EmployeeCred;