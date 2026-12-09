import type { Metadata } from "next";
import VendingExperience from "@/components/VendingMachine/VendingExperience";
import RememberExperience from "@/components/Experience/RememberExperience";

export const metadata: Metadata = {
  title: "Khrystyna Arnoldy — Interactive portfolio",
  description: "Pick a case study from a 3D vending machine.",
};

/** The interactive homepage: every page is also reachable from its site menu */
export default function PlayPage() {
  return (
    <>
      <RememberExperience value="interactive" />
      <VendingExperience />
    </>
  );
}
