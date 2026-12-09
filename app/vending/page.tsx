import { permanentRedirect } from "next/navigation";
import { MACHINE_HREF } from "@/lib/routes";

/** The machine previewed here before it became the homepage; keep old links working. */
export default function VendingPage() {
  permanentRedirect(MACHINE_HREF);
}
