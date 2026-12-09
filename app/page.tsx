import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Chooser from "@/components/Experience/Chooser";
import { EXPERIENCE_COOKIE, MACHINE_HREF, QUICK_HREF } from "@/lib/routes";

/**
 * First visit: choose an experience. Returning visitors go straight to their last choice,
 * unless they asked to choose again (`/?choose`, used by the machine's Go Back button).
 */
export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { choose } = await searchParams;
  if (choose === undefined) {
    const choice = (await cookies()).get(EXPERIENCE_COOKIE)?.value;
    if (choice === "quick") redirect(QUICK_HREF);
    if (choice === "interactive") redirect(MACHINE_HREF);
  }
  return <Chooser />;
}
