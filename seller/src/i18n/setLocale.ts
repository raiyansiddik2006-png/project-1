"use server";

import { cookies } from "next/headers";

export async function SetLocale(locale: string) {
  const cookieStore = await cookies();
  cookieStore.set("seller_locale", locale);
}
