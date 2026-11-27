
import { useEffect } from "react";
import {
  Truck,
  MapPin,
  CreditCard,
  ShieldCheck,
  RefreshCcw,
  Ruler,
  ArrowRight,
  Headset,
  Clock3,
  PackageCheck,
} from "lucide-react";
import { useDeliveryPolicyStore } from "../../components/ZustandShare/DeliveryZuts";
useDeliveryPolicyStore

export default function GlobalDeliveryPolicy() {
  const { Policy, loading, GetDeliveryPolicy } =
    useDeliveryPolicyStore();

  useEffect(() => {
    GetDeliveryPolicy();
  }, [GetDeliveryPolicy]);

  if (loading && !Policy) {
    return (
      <div className="min-h-[400px] flex items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#FD7E02]" />
          <p className="text-sm text-gray-500">
            Loading delivery information...
          </p>
        </div>
      </div>
    );
  }

  if (!Policy) {
    return (
      <div className="bg-[#F8FAFC] px-5 py-20 text-center">
        <PackageCheck className="mx-auto mb-4 text-gray-400" size={40} />
        <h2 className="text-xl font-bold text-[#14213D]">
          Information currently unavailable
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Please check back shortly or contact our support team.
        </p>
      </div>
    );
  }

  return (
    <main className="bg-[#F8FAFC]">
      {/* WELCOME HERO */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border-[45px] border-white/[0.04]" />
        <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-[#FD7E02]/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white">
              <ShieldCheck size={15} className="text-[#FD7E02]" />
              THE MACHLUXE SHOPPING EXPERIENCE
            </div>

            <h1 className="text-3xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Your order matters.
              <span className="block text-[#FD7E02]">
                So does your experience.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base sm:leading-8">
              We want every MachLuxe purchase to be simple and
              enjoyable. Here is everything you need to know about
              delivery, payment, returns and choosing the right size
              before placing your order.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FD7E02] px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                Explore our collection
                <ArrowRight size={17} />
              </a>

              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Contact us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK OVERVIEW */}
      <section className="relative z-10 mx-auto -mt-7 max-w-7xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-xl border border-gray-100 bg-white shadow-lg shadow-[#14213D]/5 sm:grid-cols-3">
          <div className="flex items-center gap-4 border-b border-gray-100 p-5 sm:border-b-0 sm:border-r">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FD7E02]">
              <Truck size={23} />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500">
                Delivery
              </p>
              <p className="mt-1 text-sm font-bold text-[#14213D]">
                Convenient delivery
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-gray-100 p-5 sm:border-b-0 sm:border-r">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <CreditCard size={23} />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500">
                Payment
              </p>
              <p className="mt-1 text-sm font-bold text-[#14213D]">
                Clear payment arrangements
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-700">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500">
                Customer care
              </p>
              <p className="mt-1 text-sm font-bold text-[#14213D]">
                Support you can reach
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY SECTION */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FD7E02]">
            Getting your order
          </p>
          <h2 className="mt-3 text-2xl font-bold text-[#14213D] sm:text-3xl">
            Delivery information
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-500">
            We make getting your favourite shoes and bags as
            straightforward as possible. Here is what to expect
            after placing your order.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-2xl bg-black p-7 text-white sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/10 text-[#FD7E02]">
              <Clock3 size={28} />
            </div>

            <p className="mt-7 text-sm font-medium text-blue-200">
              Our delivery arrangement
            </p>

            <p className="mt-3 text-xl font-semibold leading-9 sm:text-2xl">
              {Policy.deliveryTime}
            </p>

            <div className="mt-8 border-t border-white/15 pt-5">
              <div className="flex items-center gap-2 text-sm text-blue-100">
                <PackageCheck size={18} className="text-[#FD7E02]" />
                Your order is important to us.
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-7 sm:p-9">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-orange-50 text-[#FD7E02]">
              <MapPin size={28} />
            </div>

            <h3 className="mt-6 text-lg font-bold text-[#14213D]">
              Payment within Accra
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              {Policy.accraPayment}
            </p>

            <div className="my-7 border-t border-gray-100" />

            <h3 className="text-lg font-bold text-[#14213D]">
              Payment outside Accra
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              {Policy.outsideAccraPayment}
            </p>
          </div>
        </div>
      </section>

      {/* RETURNS SECTION */}
      <section className="border-y border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-9 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FD7E02]">
              Shopping with confidence
            </p>
            <h2 className="mt-3 text-2xl font-bold text-[#14213D] sm:text-3xl">
              Returns, exchanges & size guidance
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-500">
              Please take a moment to understand our guidelines
              before confirming your purchase.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 p-7 transition hover:border-[#FD7E02]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#FD7E02]">
                <RefreshCcw size={24} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#14213D]">
                Returns & exchanges
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {Policy.returnCondition}
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 p-7 transition hover:border-[#FD7E02]/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Ruler size={24} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#14213D]">
                Choosing your size
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {Policy.sizePolicy}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER SUPPORT */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col justify-between gap-7 rounded-2xl bg-black p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#FD7E02]">
              <Headset size={25} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                Need a little more help?
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-blue-100">
                Have a question about your delivery, payment or
                order? Our team is ready to assist you.
              </p>
            </div>
          </div>

          <a
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#FD7E02] px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Talk to our team
            <ArrowRight size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}
