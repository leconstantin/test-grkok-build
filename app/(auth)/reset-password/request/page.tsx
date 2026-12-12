import type { Metadata } from "next";
import Link from "next/link";
import { RequestResetPassword } from "@/features/auth/reset-password/request";
import Footer from "@/features/footer";
export const metadata: Metadata = {
  title: "Request Reset pasword",
};
export default function RequestResetPasswordPage() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center py-12">
      <div className="flex w-full max-w-100 flex-col items-center gap-8 px-4">
        <p className="font-bold text-base">Reset your password</p>
        <div className="flex w-full flex-col gap-4">
          <RequestResetPassword />

          <Link
            className="mt-2 text-center text-muted-foreground"
            href="/login"
          >
            Back to Sigin?
          </Link>
        </div>
        <Footer />
      </div>
    </div>
  );
}
