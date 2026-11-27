
import { motion } from "framer-motion";
import {
  Building2,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserRound,
  BriefcaseBusiness,
  Package,
  Pencil,
  FileText,
  AlertCircle,
} from "lucide-react";

import { authClient } from "../../lib/auth-client";
import type { UserType } from "../../GlobalTypes";

function formatValue(value?: string | null) {
  if (!value) return "Not provided";

  return value
    .toLowerCase()
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function WholesaleProfilePage() {
  // Get the authenticated session from Better Auth
  const { data: session, isPending } = authClient.useSession();

  // Get wholesale profile directly from Better Auth
  const user = session?.user as UserType | undefined;

  // Wait for Better Auth to finish checking the session
  if (isPending) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-gray-500">
          Checking wholesale session...
        </p>
      </div>
    );
  }

  // Check whether the user is authenticated
  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-sm text-gray-500">
          Unable to load your business profile. Please log in again.
        </p>
      </div>
    );
  }

  const profileDetails = [
    {
      label: "Full name",
      value: user.fullName,
      icon: UserRound,
    },
    {
      label: "Phone number",
      value: user.phoneNumber,
      icon: Phone,
    },
    {
      label: "Business email",
      value: user.email,
      icon: Mail,
    },
    {
      label: "Business name",
      value: user.businessName,
      icon: Building2,
    },
    {
      label: "Business type",
      value: formatValue(user.businessType),
      icon: BriefcaseBusiness,
    },
    {
      label: "Expected order volume",
      value: formatValue(user.expectedOrderVolume),
      icon: Package,
    },
    {
      label: "Business location",
      value: user.businessLocation,
      icon: MapPin,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen text-[#171717]"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Page heading */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1 w-7 rounded-full bg-[#fd7e02]" />
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fd7e02]">
              Wholesale membership
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl">
                Business Profile
              </h1>
              <p className="mt-2 text-sm text-[#737373]">
                Manage your personal and business information.
              </p>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold ${
                user.isActive
                  ? "border-emerald-100 bg-emerald-50 text-emerald-700"
                  : "border-red-100 bg-red-50 text-red-700"
              }`}
            >
              {user.isActive ? (
                <ShieldCheck size={15} />
              ) : (
                <AlertCircle size={15} />
              )}
              {user.isActive ? "Active wholesale account" : "Account inactive"}
            </span>
          </div>
        </div>

        {/* Business identity */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 overflow-hidden rounded-2xl bg-[#111111]"
        >
          <div className="relative p-6 sm:p-8">
            <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-[#fd7e02]/10" />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#fd7e02]">
                <Building2 size={32} className="text-white" />
              </div>

              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
                  Registered business
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white">
                  {user.businessName || "Business name not provided"}
                </h2>

                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-[#A3A3A3]">
                  <span>{formatValue(user.businessType)}</span>
                  <span className="h-1 w-1 rounded-full bg-[#737373]" />
                  <span>
                    {user.businessLocation || "Location not provided"}
                  </span>
                </div>
              </div>

              <div className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <ShieldCheck size={17} className="text-[#fd7e02]" />
                <span className="text-xs font-semibold text-white">
                  Membership {user.isActive ? "Active" : "Inactive"}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Personal information */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white">
          <div className="flex items-center gap-3 border-b border-[#EEEEEC] px-5 py-5 sm:px-6">
            <div className="rounded-xl bg-[#FFF3E8] p-2.5">
              <UserRound size={19} className="text-[#fd7e02]" />
            </div>

            <div>
              <h2 className="font-bold text-[#111111]">
                Personal Information
              </h2>
              <p className="mt-1 text-xs text-[#888888]">
                Contact details of the account holder.
              </p>
            </div>
          </div>

          <div className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
            {profileDetails.slice(0, 3).map((detail) => {
              const Icon = detail.icon;

              return (
                <div key={detail.label} className="flex items-start gap-3">
                  <div className="rounded-lg bg-[#F5F5F4] p-2.5">
                    <Icon size={17} className="text-[#737373]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-[#999999]">
                      {detail.label}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-[#262626]">
                      {detail.value || "Not provided"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Business information */}
        <div className="mb-6 overflow-hidden rounded-2xl border border-[#E7E5E4] bg-white">
          <div className="flex items-center gap-3 border-b border-[#EEEEEC] px-5 py-5 sm:px-6">
            <div className="rounded-xl bg-[#FFF3E8] p-2.5">
              <Building2 size={19} className="text-[#fd7e02]" />
            </div>

            <div>
              <h2 className="font-bold text-[#111111]">
                Business Information
              </h2>
              <p className="mt-1 text-xs text-[#888888]">
                Details submitted during wholesale membership application.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            {profileDetails.slice(3).map((detail) => {
              const Icon = detail.icon;

              return (
                <div
                  key={detail.label}
                  className="rounded-xl border border-[#EEEEEC] bg-[#FAFAF9] p-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon size={15} className="text-[#fd7e02]" />
                    <p className="text-xs font-medium text-[#888888]">
                      {detail.label}
                    </p>
                  </div>

                  <p className="mt-3 text-base font-bold text-[#262626]">
                    {detail.value || "Not provided"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Account information */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-[#F5F5F4] p-2.5">
              <FileText size={19} className="text-[#737373]" />
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#262626]">
                Keep your business details up to date
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#888888]">
                Contact the wholesale team if your registered information changes.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#111111] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#fd7e02]"
          >
            <Pencil size={15} />
            Edit profile
          </button>
        </div>

      </div>
    </motion.div>
  );
}
