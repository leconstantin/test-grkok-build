import "./polyfills";
import { Resend } from "@convex-dev/resend";
import { v } from "convex/values";
import { render } from "react-email";
import { components } from "../_generated/api";
import type { ActionCtx } from "../_generated/server";
import { internalAction } from "../_generated/server";
import VerifyEmail from "../emails/verifyEmail";
import VerifyOTP from "../emails/verifyOTP";
import { WelcomeEmail } from "../emails/welcomeEmail";
import { authComponent } from "./component";

export const resend = new Resend(components.resend, {
  testMode: false,
});

export const sendOTPVerification = async (
  ctx: ActionCtx,
  {
    to,
    code,
  }: {
    to: string;
    code: string;
  }
) => {
  await resend.sendEmail(ctx, {
    from: "Passly <otp@booking.freeskyventures.space>",
    html: await render(<VerifyOTP code={code} />),
    subject: "[Passly] Sudo email verification code",
    to,
  });
};

export const sendEmailVerification = async (
  ctx: ActionCtx,
  {
    to,
    url,
  }: {
    to: string;
    url: string;
  }
) => {
  await resend.sendEmail(ctx, {
    from: "Passly <verification@booking.freeskyventures.space>",
    html: await render(<VerifyEmail url={url} />),
    subject: "[Passly] Verify your email address",
    to,
  });
};

export const sendWelcomeEmail = internalAction({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const user = await authComponent.getAnyUserById(ctx, userId);
    if (!user) {
      return; // account deleted before the day passed
    }

    await resend.sendEmail(ctx, {
      from: "Constantin <founder@booking.freeskyventures.space>",
      html: await render(<WelcomeEmail name={user.name} />),
      subject: "Welcome to Passly",
      to: user.email,
    });
  },
});
