// app/generate/page.js
import { Suspense } from "react";
import GenerateForm from "./GenrateForm";

export default function Page() {
  return (
    <Suspense fallback={<div>Loading form...</div>}>
      <GenerateForm />
    </Suspense>
  );
}
