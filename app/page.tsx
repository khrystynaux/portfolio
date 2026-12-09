import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import Chooser from "@/components/Experience/Chooser";
import { EXPERIENCE_COOKIE, MACHINE_HREF, QUICK_HREF } from "@/lib/routes";

/** Phones skip the chooser entirely: the simple version is the phone experience */
function isPhone(h: Headers) {
  const ua = h.get("user-agent") ?? "";
  if (/iPad|Tablet/i.test(ua)) return false; // tablets keep the chooser
  if (h.get("sec-ch-ua-mobile") === "?1") return true;
  return /Mobi|iPhone|iPod|Android.*Mobile|Windows Phone/i.test(ua);
}

/**
 * First visit: choose an experience. Returning visitors go straight to their last choice,
 * unless they asked to choose again (`/?choose`, used by the Go Back buttons on the homepages).
 */
export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  if (isPhone(await headers())) redirect(QUICK_HREF);

  const { choose } = await searchParams;
  if (choose === undefined) {
    const choice = (await cookies()).get(EXPERIENCE_COOKIE)?.value;
    if (choice === "quick") redirect(QUICK_HREF);
    if (choice === "interactive") redirect(MACHINE_HREF);
  }
  return <Chooser />;
}
