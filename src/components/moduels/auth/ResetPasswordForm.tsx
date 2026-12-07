/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import { HeartPulse, LockKeyhole, ShieldCheck } from "lucide-react";

import InputFieldError from "@/components/shared/InputFieldError";
import SubmitButton from "@/components/shared/SubmitButton";
import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { resetPassword } from "@/services/auth/auth.service";
import { PasswordInput } from "./PasswordInput";
import BrandLogo from "@/components/shared/BrandLogo";

interface ResetPasswordFormProps {
    redirect?: string;
    email?: string;
    token?: string;
}

const inputStyles = `
    h-12 rounded-lg border border-slate-300
    bg-slate-50 pl-11 pr-11 text-sm text-slate-900
    placeholder:text-slate-500 shadow-none
    transition-all duration-200
    focus-visible:bg-white
    focus-visible:border-blue-600
    focus-visible:ring-4
    focus-visible:ring-blue-600/10
`;

const ResetPasswordForm = ({
    redirect,
    email,
    token,
}: ResetPasswordFormProps) => {
    const router = useRouter();
    const [state, formAction, isPending] = useActionState(resetPassword, null);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    useEffect(() => {
        if (state && !state.success && state.message) {
            console.log(state);
            toast.error(state.message);
        }

        if (state && state.success && state.redirectToLogin) {
            toast.success(state.message);
            setTimeout(() => {
                router.push(redirect || "/login");
            }, 1500);
        }
    }, [state, router, redirect]);

    return (
        <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">

            {/* Brand Header */}
            <div className="flex items-center justify-between px-5">
                <div className="flex w-2/3 items-center gap-2">
                    <BrandLogo/>
                </div>
                <ShieldCheck className="size-5 text-blue-300" />
            </div>

            <form action={formAction} className="space-y-5 p-5 sm:p-6">
                {redirect && <Input type="hidden" name="redirect" value={redirect} />}
                {email && <Input type="hidden" name="email" value={email} />}
                {token && <Input type="hidden" name="token" value={token} />}

                <Input
                    type="hidden"
                    name="isEmailReset"
                    value={email && token ? "true" : "false"}
                />

                {/* Heading */}
                <div className="space-y-1">
                    <h2 className="text-xl font-bold tracking-tight text-slate-950">
                        Reset your password
                    </h2>
                    <p className="text-xs leading-5 text-slate-600">
                        Create a new password for your account.
                    </p>
                </div>

                <FieldGroup className="gap-4">
                    {/* New Password */}
                    <Field className="gap-2">
                        <FieldLabel
                            htmlFor="newPassword"
                            className="text-sm font-semibold text-slate-800"
                        >
                            New Password
                        </FieldLabel>

                        <div className="relative">
                            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4.25 -translate-y-1/2 text-slate-500" />

                            <PasswordInput
                                id="newPassword"
                                name="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                placeholder="********"
                                autoComplete="new-password"
                                className={inputStyles}
                            />
                        </div>

                        <InputFieldError field="newPassword" state={state as any} />
                    </Field>

                    {/* Confirm Password */}
                    <Field className="gap-2">
                        <FieldLabel
                            htmlFor="confirmPassword"
                            className="text-sm font-semibold text-slate-800"
                        >
                            Confirm Password
                        </FieldLabel>

                        <div className="relative">
                            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-4.25 -translate-y-1/2 text-slate-500" />

                            <PasswordInput
                                id="confirmPassword"
                                name="confirmPassword"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="********"
                                autoComplete="new-password"
                                className={inputStyles}
                            />
                        </div>

                        <InputFieldError field="confirmPassword" state={state as any} />
                    </Field>
                </FieldGroup>

                {/* Submit Button */}
                <div className="[&_button]:h-12 [&_button]:w-full [&_button]:rounded-lg [&_button]:bg-blue-600 [&_button]:font-semibold [&_button]:text-white [&_button]:shadow-md [&_button]:shadow-blue-600/15 [&_button]:transition-all [&_button:hover]:bg-blue-700">
                    <SubmitButton
                        type="submit"
                        isLoading={isPending}
                        loadingText="Resetting..."
                        title="Reset Password"
                    />
                </div>

                {/* Login Link */}
                <FieldDescription className="border-t border-slate-100 pt-4 text-center text-xs text-slate-600">
                    Back to Login?{" "}
                    <Link
                        href="/login"
                        className="font-semibold text-blue-600 transition-colors hover:text-blue-800 hover:underline"
                    >
                        Sign in
                    </Link>
                </FieldDescription>
            </form>
        </div>
    );
};

export default ResetPasswordForm;