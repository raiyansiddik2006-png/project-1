import { getRequestConfig } from "next-intl/server";
import { cookies } from "next/headers";

export default getRequestConfig(async () => {
  // Static for now, we'll change this later
  const cookieStore = await cookies();
  const locale = cookieStore.get("seller_locale")?.value || "en-BD";

  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default,
  };
});
