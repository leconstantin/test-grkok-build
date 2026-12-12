/** biome-ignore-all lint/correctness/noChildrenProp: for now */
"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { isPasswordCompromised } from "better-auth/plugins/haveibeenpwned";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const formSchema = z.object({
  email: z.email(),
  name: z.string().min(2, "Name is required"),
  password: z
    .string()
    .min(8, "It should be 8 characters long")
    .max(128, "It should be less than 128 characters"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(100, "Username must be less than 100 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Only letters, numbers, and underscores are allowed"
    ),
});

export function EmailSignUp() {
  const [isLoading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const form = useForm({
    defaultValues: {
      email: "",
      name: "",
      password: "",
      username: "",
    },
    onSubmit: async ({ value }) => {
      setLoading(true);

      try {
        const compromised = await isPasswordCompromised(value.password);
        if (compromised) {
          toast.add({
            description:
              "Please choose a password that has not been compromised",
            title: "Error",
          });
          return;
        }
        // Check username availability
        const { data: usernameResponse, error: usernameError } =
          await authClient.isUsernameAvailable({
            username: value.username.trim(),
          });

        if (usernameError) {
          toast.add({
            description: usernameError.message || "Could not verify username.",
            title: "Error",
          });
          return;
        }

        if (!usernameResponse?.available) {
          toast.add({
            description:
              "This username is already taken. Please choose another.",
            title: "Username unavailable",
          });
          return;
        }

        // Username is available, proceed with signup
        const { error } = await authClient.signUp.email({
          callbackURL: "/login",
          email: value.email,
          name: value.name,
          password: value.password,
          username: value.username.trim(),
        });

        if (error) {
          toast.add({
            description: error.message || "Unable to create your account.",
            title: "Error",
          });
          return;
        }

        toast.add({
          description: "You have successfully signed up.",
          title: "Success",
        });

        router.push(`/signup/email?email=${encodeURIComponent(value.email)}`);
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
                Enter your name
              </FieldLabel>
              <Input
                aria-invalid={isInvalid}
                className="h-11 rounded-xl border border-foreground/10 bg-background"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="name"
                value={field.state.value}
              />

              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name="name"
      />
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;

          return (
            <Field className="relative" data-invalid={isInvalid}>
              <FieldLabel className="sr-only" htmlFor={field.name}>
                Enter your username
              </FieldLabel>

              <Input
                aria-invalid={isInvalid}
                autoComplete="username"
                className="h-11 rounded-xl border border-foreground/10 bg-background"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="username"
                value={field.state.value}
              />

              {isInvalid && <FieldError errors={field.state.meta.errors} />}
            </Field>
          );
        }}
        name="username"
      />
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className="relative mt-2" data-invalid={isInvalid}>
              <FieldLabel className="sr-only" htmlFor={field.name}>
                Enter your email
              </FieldLabel>
              <Input
                aria-invalid={isInvalid}
                autoComplete="email"
                className="h-11 rounded-xl border border-foreground/10 bg-background"
                id={field.name}
                name={field.name}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="name@email.com"
                value={field.state.value}
              />

              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name="email"
      />
      <form.Field
        children={(field) => {
          const isInvalid =
            field.state.meta.isTouched && !field.state.meta.isValid;
          return (
            <Field className="relative" data-invalid={isInvalid}>
              <FieldLabel className="sr-only text-[13px]" htmlFor={field.name}>
                Enter your password
              </FieldLabel>
              <InputGroup className="h-11 rounded-xl border border-foreground/10 bg-background">
                <InputGroupInput
                  autoComplete="current-password"
                  id={field.name}
                  name={field.name}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  placeholder="Password"
                  type={showPassword ? "text" : "password"}
                  value={field.state.value}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    onClick={() => setShowPassword((prev) => !prev)}
                  >
                    {showPassword ? (
                      <EyeIcon className="size-4" />
                    ) : (
                      <EyeOffIcon className="size-4" />
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {isInvalid ? (
                <FieldError errors={field.state.meta.errors} />
              ) : null}
            </Field>
          );
        }}
        name="password"
      />

      <Button
        className="mt-4 w-full rounded-xl"
        disabled={isLoading}
        size="xl"
        type="submit"
      >
        {isLoading ? (
          <div className="flex items-center gap-1">
            <Spinner className="size-4" />
            <span>Signing up...</span>
          </div>
        ) : (
          "Continue"
        )}
      </Button>
    </form>
  );
}
