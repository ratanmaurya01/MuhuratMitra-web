
import { Suspense } from "react";
import BookingDetails from "./BookingDetails";

function BookingFallback() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-5 w-32 rounded bg-muted" />
      <div className="mt-6 h-10 w-72 rounded bg-muted" />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="h-48 rounded-2xl bg-muted" />
          <div className="h-64 rounded-2xl bg-muted" />
        </div>
        <div className="h-72 rounded-2xl bg-muted" />
      </div>
    </div>
  );
}

async function BookingContent({ params }) {
  const { id } = await params;

  return <BookingDetails id={id} />;
}

export default function BookingDetailsPage({ params }) {
  return (
    <Suspense fallback={<BookingFallback />}>
      <BookingContent params={params} />
    </Suspense>
  );
}
