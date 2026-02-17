import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

const sellerSchema = new Schema<ISeller>(
  {
    name: { type: String },
    email: { type: String, unique: true },
    password: { type: String },
    phone: { type: String },
    parentSeller: { type: Schema.Types.ObjectId, ref: "Seller", default: null },
    userType: {
      type: String,
      enum: ["Seller", "SubSeller"],
      default: "Seller",
    },
  },
  { timestamps: true },
);

sellerSchema.pre("save", async function () {
  if (this.isModified("password")) {
    this.password = bcrypt.hashSync(this.password, 10);
  }
});
// COMPARE PASSWORD METHOD
sellerSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return await bcrypt.compare(candidatePassword, this.password);
};
export const Seller = model<ISeller>("Seller", sellerSchema);
