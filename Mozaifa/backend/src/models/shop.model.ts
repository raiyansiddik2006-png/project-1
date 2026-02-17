import { Schema, model } from "mongoose";

const shopSchema = new Schema<IShop>(
  {
    storeName: {
      en: { type: String, required: true },
      bn: { type: String },
    },
    slug: { type: String, required: true },
    storeLogo: { type: String, default: "" },
    storeUrl: { type: String, default: "" },
    seller: { type: Schema.Types.ObjectId, ref: "Seller", required: true },
  },
  { timestamps: true },
);

export const Shop = model("Shop", shopSchema);
