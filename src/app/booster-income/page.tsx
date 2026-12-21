import type { Metadata } from "next";
import { BoosterApp } from "@/components/booster/BoosterApp";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "Booster Income — Dorsen Force",
  description:
    "Track your single-tree 7 ID booster cycles, income and withdrawals inside Dorsen Force.",
};

export default function BoosterIncomePage() {
  return (
    <ToastProvider>
      <BoosterApp />
    </ToastProvider>
  );
}
