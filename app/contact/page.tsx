import { permanentRedirect } from "next/navigation";

/** Contact details live in the footer of every page; keep old /contact links working. */
export default function ContactPage() {
  permanentRedirect("/home#contact");
}
