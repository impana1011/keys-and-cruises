import { createFileRoute, notFound } from "@tanstack/react-router";
import { ConfirmationPage } from "@/pages/PublicPages";
import { fetchApiBooking, fetchVehicle } from "@/services/api";
export const Route = createFileRoute("/booking-confirmation/$id")({
  head: () => ({ meta: [{ title: "Booking Confirmation | DriveEase" }, { name: "description", content: "Booking Confirmation - DriveEase vehicle rental." }, { property: "og:title", content: "Booking Confirmation | DriveEase" }, { property: "og:description", content: "Booking Confirmation - DriveEase vehicle rental." }] }),
  loader: async ({ params }) => {
    const booking = await fetchApiBooking(params.id);
    if (!booking) throw notFound();
    const vehicle = await fetchVehicle(booking.vehicleId);
    if (!vehicle) throw notFound();
    return { booking, vehicle };
  },
  component: () => <ConfirmationPage {...Route.useLoaderData()} />,
});
