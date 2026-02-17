import { cookies } from "next/headers";
import HomeClient from "./HomeClient";
export default async function Page() {
  return <HomeClient />;
}
