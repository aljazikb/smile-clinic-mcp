import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { pool } from "./db";

// رابط الموقع: محليًا من .env، وعلى Vercel دومين الـ Production تلقائيًا ما لم تضبط BETTER_AUTH_URL
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.BETTER_AUTH_URL || (productionHost && `https://${productionHost}`);

export const auth = betterAuth({
  baseURL: siteUrl,
  database: pool,
  emailAndPassword: {
    enabled: true,
    // لا يمكن إنشاء حساب من الموقع، والحسابات التجريبية يُنشئها الـ seed
    disableSignUp: true,
  },
  // يجب أن يكون nextCookies آخر plugin حتى تعمل الكوكيز مع Server Actions
  plugins: [nextCookies()],
});
