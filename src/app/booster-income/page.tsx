import type { Metadata } from "next";
import { BoosterApp } from "@/components/booster/BoosterApp";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  title: "Booster Income — Dorsen Force",
  description:
    "2×1 Matrix & Multi-Slot Booster Protocol on Polygon Amoy. Track positions, FIFO queues, cycle rewards and referral earnings.",
};

export default function BoosterIncomePage() {
  return (
    <ToastProvider>
      <BoosterApp />
    </ToastProvider>
  );
}
