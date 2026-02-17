import { Document, Types } from "mongoose";
declare global {
  interface IShop extends Document {
    storeName: { en: string; bn?: string };
    slug: string;
    storeLogo?: string;
    storeUrl?: string;
    seller: Types.ObjectId;
  }
}
export {};
