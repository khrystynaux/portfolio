import { permanentRedirect } from "next/navigation";

/** The work list lives on the homepage now; keep old /work links working. */
export default function WorkPage() {
  permanentRedirect("/home#work");
}
