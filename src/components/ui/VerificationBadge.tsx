import type { VerificationStatus } from "@/mock/data";
import { ShieldCheck, Clock, Shield, Award } from "lucide-react";

interface Props {
  status: VerificationStatus;
  size?: "sm" | "md";
  showLabel?: boolean;
}

const config: Record<VerificationStatus, { label: string; icon: React.ElementType; className: string }> = {
  not_attempted: { label: "Not Verified", icon: Shield, className: "badge-not-attempted" },
  pending: { label: "Pending", icon: Clock, className: "badge-pending" },
  verified: { label: "Verified", icon: ShieldCheck, className: "badge-verified" },
  gold: { label: "Gold", icon: Award, className: "badge-gold" },
};

export default function VerificationBadge({ status, size = "sm", showLabel = false }: Props) {
  const { label, icon: Icon, className } = config[status];
  const sizeClasses = size === "sm" ? "text-xs px-2 py-0.5" : "text-sm px-3 py-1";

  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${sizeClasses} ${className}`}>
      <Icon className={size === "sm" ? "w-3 h-3" : "w-4 h-4"} />
      {(showLabel || size === "md") && label}
    </span>
  );
}
