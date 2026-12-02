"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { signInErrorCodeSchema, signInSchema } from "@/features/auth/schemas";
import type { SignInResult, SignInValues } from "@/features/auth/types";

type SignInFormProps = Omit<React.ComponentProps<"form">, "onSubmit"> & {
  onSubmit: (values: SignInValues) => Promise<SignInResult>;
};

function SignInForm({ onSubmit, ...props }: SignInFormProps) {
  const t = useTranslations("SignIn");
  const form = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });
  const { errors, isSubmitting } = form.formState;

  function toTranslatedErrors(message: string | undefined) {
    const code = signInErrorCodeSchema.safeParse(message).data ?? "unknown";

    return [{ message: t(`errors.${code}`) }];
  }

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      const result = await onSubmit(values);
      if (result.error) {
        form.setError("root", { message: result.error });
      }
    } catch {
      form.setError("root", { message: "unknown" });
    }
  });

  return (
    <form noValidate onSubmit={handleSubmit} {...props}>
      <FieldGroup>
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="sign-in-email">{t("email")}</FieldLabel>
              <Input
                {...field}
                id="sign-in-email"
                type="email"
                autoComplete="email"
                placeholder={t("emailPlaceholder")}
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError
                  errors={toTranslatedErrors(fieldState.error?.message)}
                />
              )}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="sign-in-password">
                {t("password")}
              </FieldLabel>
              <Input
                {...field}
                id="sign-in-password"
                type="password"
                autoComplete="current-password"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && (
                <FieldError
                  errors={toTranslatedErrors(fieldState.error?.message)}
                />
              )}
            </Field>
          )}
        />
        {errors.root && (
          <FieldError errors={toTranslatedErrors(errors.root.message)} />
        )}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner data-icon="inline-start" />}
          {t("submit")}
        </Button>
      </FieldGroup>
    </form>
  );
}

export { SignInForm };
export type { SignInFormProps };
