import ResetPasswordForm from "@/components/moduels/auth/ResetPasswordForm";

export const dynamic = "force-dynamic";

const ResetPasswordPage = async ({
    searchParams,
}: {
    searchParams?: Promise<{ redirect?: string; email?: string; token?: string }> | { redirect?: string; email?: string; token?: string };
}) => {
    const params = searchParams ? await searchParams : {};
    const { redirect, email, token } = params;
    console.log(token)

    return (
        <>

            {/* Card Wrapper */}
            <div className="w-5/6 mx-auto max-w-2xl">


                {/* Card */}
                <div className="rounded-2xl border-gray-200/60 lg:bg-white/50  backdrop-blur-xl pb-12 transition-all duration-300 mt-8">
                    <ResetPasswordForm redirect={redirect} email={email} token={token} />
                </div>
            </div>

        </>
    );
};

export default ResetPasswordPage;