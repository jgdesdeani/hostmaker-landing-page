import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { TERMS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Términos y Condiciones | HostMaker",
  description: "Las condiciones de uso de HostMaker: el servicio, tus obligaciones, planes y pagos, y los límites de nuestra responsabilidad.",
};

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
