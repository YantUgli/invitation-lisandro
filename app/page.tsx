import { Suspense } from "react";
import { InvitationBody } from "@/components/InvitationBody";

export default function Home() {
  return (
    <main className="relative">
      <Suspense fallback={null}>
        <InvitationBody />
      </Suspense>
    </main>
  );
}
