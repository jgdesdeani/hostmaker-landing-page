import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { PRIVACY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Política de Privacidad | HostMaker",
  description: "Qué datos tratamos en HostMaker, para qué, con quién los compartimos, cuánto tiempo los guardamos y cómo ejercer tus derechos.",
};

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
