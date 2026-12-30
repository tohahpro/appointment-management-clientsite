import DoctorReviews from "@/components/moduels/DoctorDetails/DoctorReviews";
import DoctorProfileContent from "@/components/moduels/DoctorDetails/portfolioContent";
import { getDoctorById } from "@/services/admin/doctorManagement";

export const dynamic = "force-dynamic";
const DoctorDetailPage = async ({
    params,
}: {
    params: Promise<{ details: string }>;
}) => {
    const { details } = await params;
    const result = await getDoctorById(details);

    console.log(result);
    return (
        <div className="container mx-auto px-4 py-8 space-y-6">
            <DoctorProfileContent doctor={result.data} />
            <DoctorReviews doctorId={details} />
        </div>
    );
};

export default DoctorDetailPage;