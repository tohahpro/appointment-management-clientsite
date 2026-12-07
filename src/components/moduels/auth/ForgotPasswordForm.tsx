"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
    ArrowLeft,
    AlertCircle,
    CheckCircle2,
    KeyRound,
    Mail,
    ShieldCheck,
} from "lucide-react";

import SubmitButton from "@/components/shared/SubmitButton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPassword } from "@/services/auth/auth.service";

const ForgotPasswordForm = () => {
    const [state, formAction, isPending] = useActionState(
        forgotPassword,
        null
    );

    const emailError = state?.errors?.find(
        (error: { field: string | number; message: string }) =>
            error.field === "email"
    );

    return (
        <div className="mx-auto w-full max-w-md space-y-8 border p-5 rounded-xl shadow-xl">

            {/* Header */}

            <div className="space-y-5 text-center">
                <div className="relative mx-auto flex size-20 items-center justify-center rounded-[24px] border border-indigo-200/70 bg-linear-to-br from-indigo-50 via-white to-blue-50 shadow-[0_8px_30px_rgba(79,70,229,0.10)] ring-8 ring-indigo-50/60">
                    <KeyRound
                        className="size-9 text-indigo-600"
                        strokeWidth={1.7}
                    />

                    <div className="absolute -right-1 -top-1 size-4 rounded-full border-[3px] border-white bg-indigo-600 shadow-sm" />
                </div>

                <div className="space-y-3">
                    <h1 className="text-[26px] font-bold leading-tight tracking-[-0.035em] text-slate-950 sm:text-[30px]">
                        Forgot your password?
                    </h1>

                    <p className="mx-auto max-w-87.5 text-sm font-normal leading-[1.8] text-slate-600">
                        No worries! Enter your registered email address
                        and we&apos;ll send you a secure password reset link.
                    </p>
                </div>
            </div>

            {/* Form */}

            <form action={formAction} className="space-y-6">

                {/* Success Alert */}

                {state?.success && (
                    <Alert className="flex items-start gap-3.5 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 shadow-sm">
                        <CheckCircle2
                            className="mt-0.5 size-5 shrink-0 text-emerald-600"
                            strokeWidth={2}
                        />

                        <AlertDescription className="space-y-1.5 text-emerald-900">
                            <p className="text-sm font-bold tracking-tight">
                                Reset link sent!
                            </p>

                            <p className="text-xs leading-6 text-emerald-800">
                                {state.message}
                            </p>

                            <p className="mt-2 border-t border-emerald-200/70 pt-2 text-xs font-medium leading-5 text-emerald-700">
                                Please check your inbox and spam folder.
                            </p>
                        </AlertDescription>
                    </Alert>
                )}

                {/* Error Alert */}

                {state?.success === false && (
                    <Alert
                        variant="destructive"
                        className="flex items-start gap-3.5 rounded-2xl border border-red-200 bg-red-50/80 p-4 shadow-sm"
                    >
                        <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-600" />

                        <AlertDescription className="space-y-1.5 text-red-900">
                            <p className="text-sm font-bold tracking-tight">
                                Unable to send reset link
                            </p>

                            <p className="text-xs leading-6 text-red-700">
                                {state.message}
                            </p>
                        </AlertDescription>
                    </Alert>
                )}

                {/* Email Field */}

                <Field className="gap-3">
                    <Label
                        htmlFor="email"
                        className="text-sm font-semibold tracking-tight text-slate-900"
                    >
                        Email Address
                    </Label>

                    <div className="group relative">
                        <Mail
                            className="pointer-events-none absolute left-4 top-1/2 z-10 size-5 -translate-y-1/2 text-slate-500 transition-colors duration-200 group-focus-within:text-indigo-600"
                            strokeWidth={1.7}
                        />

                        <Input
                            required
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            defaultValue={state?.formData?.email || ""}
                            placeholder="Enter your email address"
                            disabled={isPending}
                            aria-invalid={!!emailError}
                            aria-describedby={
                                emailError ? "email-error" : "email-hint"
                            }
                            className={`h-14 w-full rounded-xl border
                                bg-slate-50/70 pl-12 pr-4
                                text-sm font-medium text-slate-950
                                shadow-[0_2px_5px_rgba(15,23,42,0.02)]
                                outline-none transition-all duration-200
                                placeholder:font-normal placeholder:text-slate-500
                                focus-visible:bg-white
                                focus-visible:ring-4
                                disabled:cursor-not-allowed
                                disabled:bg-slate-100
                                disabled:opacity-60
                                ${
                                    emailError
                                        ? "border-red-400 hover:border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/10"
                                        : "border-slate-300 hover:border-slate-400 focus-visible:border-indigo-500 focus-visible:ring-indigo-500/10"
                                }`}
                        />
                    </div>

                    {emailError ? (
                        <p
                            id="email-error"
                            className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2.5 text-xs font-medium leading-5 text-red-700"
                        >
                            <AlertCircle className="size-4 shrink-0" />
                            {emailError.message}
                        </p>
                    ) : (
                        <p
                            id="email-hint"
                            className="text-xs font-normal leading-relaxed text-slate-600"
                        >
                            Use the email associated with your account.
                        </p>
                    )}
                </Field>

                {/* Submit Button */}

                <div className="w-full pt-1
                    [&_button]:h-14
                    [&_button]:w-full
                    [&_button]:rounded-xl
                    [&_button]:border-0
                    [&_button]:bg-linear-to-r
                    [&_button]:from-indigo-600
                    [&_button]:to-indigo-500
                    [&_button]:text-sm
                    [&_button]:font-semibold
                    [&_button]:tracking-wide
                    [&_button]:text-white
                    [&_button]:shadow-[0_5px_16px_rgba(79,70,229,0.25)]
                    [&_button]:transition-all
                    [&_button]:duration-300
                    [&_button:hover]:from-indigo-700
                    [&_button:hover]:to-indigo-600
                    [&_button:hover]:shadow-[0_8px_24px_rgba(79,70,229,0.30)]
                    [&_button:active]:scale-[0.98]
                    [&_button:disabled]:cursor-not-allowed
                    [&_button:disabled]:opacity-70">
                    <SubmitButton
                        type="submit"
                        isLoading={isPending}
                        loadingText="Sending Reset Link..."
                        title="Send Reset Link"
                    />
                </div>
            </form>

            {/* Security Information */}

            <div className="flex items-start gap-3.5 rounded-2xl border border-indigo-100/80 bg-linear-to-br from-indigo-50/70 to-slate-50 p-4 sm:p-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-indigo-100 bg-white shadow-sm">
                    <ShieldCheck
                        className="size-5.5 text-indigo-600"
                        strokeWidth={1.8}
                    />
                </div>

                <div className="space-y-1.5">
                    <h4 className="text-[13px] font-semibold tracking-tight text-slate-900">
                        Secure password recovery
                    </h4>

                    <p className="text-xs leading-[1.8] text-slate-600">
                        The reset link will be sent directly to your
                        registered email address.
                    </p>
                </div>
            </div>

            {/* Back To Login */}

            <div className="border-t border-slate-200/80 pt-5 text-center">
                <Link
                    href="/login"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-indigo-600 transition-all duration-200 hover:bg-indigo-50 hover:text-indigo-800"
                >
                    <ArrowLeft className="size-4.25 transition-transform duration-200 group-hover:-translate-x-1" />
                    Back to Login
                </Link>
            </div>
        </div>
    );
};

export default ForgotPasswordForm;