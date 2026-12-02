"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { useUpdateUser } from "@/features/users/mutations";
import {
  userRoles,
  userStatuses,
  userUpdateErrorCodeSchema,
  userUpdateSchema,
} from "@/features/users/schemas";
import type { User, UserUpdateValues } from "@/features/users/types";
import { useApiErrorMessage } from "@/hooks/use-api-error-message";

type OptionSelectProps<TValue extends string> = {
  id: string;
  options: { value: TValue; label: string }[];
  value: TValue;
  onChange: (value: TValue) => void;
};

function OptionSelect<TValue extends string>({
  id,
  options,
  value,
  onChange,
}: OptionSelectProps<TValue>) {
  return (
    <Select
      items={options}
      value={value}
      onValueChange={(selected) => {
        if (selected !== null) {
          onChange(selected);
        }
      }}
    >
      <SelectTrigger id={id} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

type UserEditFormProps = {
  user: User;
  onSaved: () => void;
};

function UserEditForm({ user, onSaved }: UserEditFormProps) {
  const t = useTranslations("Users");
  const getErrorMessage = useApiErrorMessage();
  const updateUser = useUpdateUser(user.id);
  const form = useForm<UserUpdateValues>({
    resolver: zodResolver(userUpdateSchema),
    defaultValues: { name: user.name, role: user.role, status: user.status },
  });
  const { errors, isSubmitting } = form.formState;

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      await updateUser.mutateAsync(values);
      toast.add({ title: t("edit.success"), type: "success" });
      onSaved();
    } catch (error) {
      form.setError("root", { message: getErrorMessage(error) });
    }
  });

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => {
            const code = userUpdateErrorCodeSchema.safeParse(
              fieldState.error?.message,
            ).data;

            return (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="user-edit-name">
                  {t("edit.name")}
                </FieldLabel>
                <Input
                  {...field}
                  id="user-edit-name"
                  autoComplete="off"
                  aria-invalid={fieldState.invalid}
                />
                {code && (
                  <FieldError
                    errors={[{ message: t(`edit.errors.${code}`) }]}
                  />
                )}
              </Field>
            );
          }}
        />
        <Controller
          name="role"
          control={form.control}
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor="user-edit-role">
                {t("columns.role")}
              </FieldLabel>
              <OptionSelect
                id="user-edit-role"
                options={userRoles.map((value) => ({
                  value,
                  label: t(`roles.${value}`),
                }))}
                value={field.value}
                onChange={field.onChange}
              />
            </Field>
          )}
        />
        <Controller
          name="status"
          control={form.control}
          render={({ field }) => (
            <Field>
              <FieldLabel htmlFor="user-edit-status">
                {t("columns.status")}
              </FieldLabel>
              <OptionSelect
                id="user-edit-status"
                options={userStatuses.map((value) => ({
                  value,
                  label: t(`statuses.${value}`),
                }))}
                value={field.value}
                onChange={field.onChange}
              />
            </Field>
          )}
        />
        {errors.root && <FieldError errors={[errors.root]} />}
      </FieldGroup>
      <DialogFooter>
        <DialogClose render={<Button type="button" variant="outline" />}>
          {t("edit.cancel")}
        </DialogClose>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Spinner data-icon="inline-start" />}
          {t("edit.save")}
        </Button>
      </DialogFooter>
    </form>
  );
}

function UserEditDialog({ user }: { user: User }) {
  const t = useTranslations("Users");
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        {t("edit.open")}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("edit.title")}</DialogTitle>
          <DialogDescription>{t("edit.description")}</DialogDescription>
        </DialogHeader>
        <UserEditForm user={user} onSaved={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}

export { UserEditDialog };
