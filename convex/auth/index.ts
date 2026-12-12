import type { GenericCtx } from "@convex-dev/better-auth";
import { convex } from "@convex-dev/better-auth/plugins";
import { requireActionCtx } from "@convex-dev/better-auth/utils";
import { betterAuth } from "better-auth/minimal";
import {
  emailOTP,
  haveIBeenPwned,
  lastLoginMethod,
  username,
} from "better-auth/plugins";
import type { DataModel } from "../_generated/dataModel";
import { env, query } from "../_generated/server";
import authConfig from "../auth.config";
import { authComponent } from "./component";
import { resend, sendEmailVerification, sendOTPVerification } from "./email";

export { authComponent } from "./component";

const siteUrl = env.SITE_URL;

export const createAuth = (ctx: GenericCtx<DataModel>) => {
  return betterAuth({
    baseURL: siteUrl,
    database: authComponent.adapter(ctx),
    // Configure simple, non-verified email/password to get started
    emailAndPassword: {
      enabled: true,
      onExistingUserSignUp: async ({ user }) => {
        await resend.sendEmail(requireActionCtx(ctx), {
          from: "Passly <info@booking.freeskyventures.space>",
          subject: "[Passly] Sudo email verification code",
          text: "Someone tried to create an account using your email address. If this was you, try signing in instead. If not, you can safely ignore this email.",
          to: user.email,
        });
      },
      requireEmailVerification: true,
      sendResetPassword: async ({ user, url }) => {
        await resend.sendEmail(requireActionCtx(ctx), {
          from: "Passly <info@booking.freeskyventures.space>",
          subject: "Reset your password",
          text: `Click the link to reset your password: ${url}`,
          to: user.email,
        });
      },
    },
    emailVerification: {
      sendVerificationEmail: async ({ user, url }) => {
        await sendEmailVerification(requireActionCtx(ctx), {
          to: user.email,
          url,
        });
      },
    },
    plugins: [
      emailOTP({
        async sendVerificationOTP({ email, otp }) {
          await sendOTPVerification(requireActionCtx(ctx), {
            code: otp,
            to: email,
          });
        },
      }),
      convex({ authConfig }),
      username({
        maxUsernameLength: 100,
        minUsernameLength: 3,
        usernameValidator: (usernam) => {
          if (usernam === "admin") {
            return false;
          }
          return true;
        },
      }),
      lastLoginMethod(),
      haveIBeenPwned(),
    ],
    user: {
      changeEmail: {
        enabled: true,
      },
      deleteUser: {
        enabled: true,
      },
    },
  });
};

// Example function for getting the current user
// Feel free to edit, omit, etc.
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => authComponent.getAuthUser(ctx),
});
