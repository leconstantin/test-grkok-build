/** biome-ignore-all lint/correctness/noChildrenProp: for now */
"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useState } from "react";
import { z } from "zod";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const formSchema = z.object({
  identifier: z
    .string()
    .min(1, "Username or email is required")
    .max(128, "Username or email is too long"),
  password: z
    .string()
    .min(1, "Password is required")
    .max(128, "It should be less than 128 characters"),
});

export function PasswordSignInForm({
  onSuccess,
}: {
  onSuccess?: () => void;
} = {}) {
  const [isLoading, setLoading] = useState(false);

  const form = useForm({
    defaultValues: {
      identifier: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      setLoading(true);

      try {
        const identifier = value.identifier.trim();

        const isEmail = z.email().safeParse(identifier).success;

        const { error } = isEmail
          ? await authClient.signIn.email({
              callbackURL: "/",
              email: identifier,
              password: value.password,
              rememberMe: true,
            })
          : await authClient.signIn.username({
              callbackURL: "/",
              password: value.password,
              rememberMe: true,
              username: identifier,
            });

        if (error) {
          toast.add({
            description: error.message || "Invalid username/email or password",
            title: "Error",
          });
          return;
        }

        toast.add({
          description: "You have successfully signed in.",
          title: "Success",
        });
        onSuccess?.();
      } catch (error) {
        toast.add({
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
          title: "Unsuccessful",
        });
      } finally {
        setLoading(false);
      }
    },
    validators: {
      onSubmit: formSchema,
    },
  });

  return (
    <form
      className="flex w-full flex-col gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className="relative" data-invalid={isInvalid}>
              <FieldLabel className="sr-only" htmlFor={field.name}>
                Username or email
              </FieldLabel>

              <Input
                aria-invalid={isInvalid}
                autoComplete="username"
                className="h-11 rounded-xl border border-foreground/10 bg-background"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Username or email"
                value={field.state.value}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
        name="identifier"
      />
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className="relative" data-invalid={isInvalid}>
              <div className="flex justify-between">
                <FieldLabel
                  className="sr-only text-[13px]"
                  htmlFor={field.name}
                >
                  Enter your password
                </FieldLabel>
              </div>
              <Input
                autoComplete="current-password"
                className="h-11 rounded-xl border border-foreground/10 bg-background"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="Password"
                type="password"
                value={field.state.value}
              />

              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name="password"
      />

      <Button
        className="relative mt-4 w-full rounded-xl"
        disabled={isLoading}
        size="xl"
        type="submit"
      >
        {isLoading ? (
          <div className="flex items-center gap-1">
            <Spinner className="size-4" />
            <span>Signing in...</span>
          </div>
        ) : (
          "Log in"
        )}
      </Button>
    </form>
  );
}
