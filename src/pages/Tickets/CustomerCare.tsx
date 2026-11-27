
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Ticket,
  MessageCircle,
  Clock,
  ShieldCheck,
  ArrowRight,
  Headphones,
  CheckCircle2,
  Send,
  Package,
  Truck,
  CreditCard,
  ShoppingBag,
  ChevronRight,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useTicketStore } from "../../components/ZustandShare/TicketZuts";

type TicketFormType = {
  fullName: string;
  email: string;
  subject: string;
  orderNumber?: string;
  message: string;
};

const enquiryTypes = [
  "General Enquiry",
  "Product Enquiry",
  "Order Issue",
  "Delivery Issue",
  "Payment Issue",
  "Other",
];

const supportTopics = [
  {
    icon: ShoppingBag,
    title: "Product Enquiries",
    description: "Questions about our shoes, bags and availability.",
  },
  {
    icon: Package,
    title: "Order Support",
    description: "Get assistance with an existing order.",
  },
  {
    icon: Truck,
    title: "Delivery Assistance",
    description: "Questions about delivery and order arrival.",
  },
  {
    icon: CreditCard,
    title: "Payment Support",
    description: "Help with payment and transaction enquiries.",
  },
];

const TicketPortal = () => {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TicketFormType>({
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
    },
  });


  const {CreateTicket} = useTicketStore()

  const onSubmit = async (data: TicketFormType) => {
    try {


      // console.log("MACHLUXE SUPPORT TICKET:", {
      //   ...data,
      //   submittedAt: new Date().toISOString(),
      // });

      console.log(data)

      await CreateTicket(data)


      // toast.success("Your enquiry has been submitted successfully.");

      setSubmitted(true);
      reset();
    } catch (error) {
      console.error("Ticket submission error:", error);
      toast.error("Unable to submit your enquiry.");
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#171717]">

      {/* Top Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-black text-amber-500">
              <ShoppingBag size={19} />
            </div>

            <div>
              <h1 className="text-lg font-black tracking-tight">
                MACH<span className="text-amber-600">LUXE</span>
              </h1>
              <p className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-400">
                Customer Support
              </p>
            </div>
          </div>

          <a
            href="/"
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-amber-600"
          >
            Back to Store
            <ArrowRight size={15} />
          </a>
        </div>
      </nav>

      {/* Welcome Section */}
      <section className="relative overflow-hidden bg-[#111111]">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-amber-500/10" />
        <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-amber-500/10" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-[1.3fr_0.7fr] md:py-20 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400">
              <Sparkles size={13} />
              We're here to help
            </div>

            <h2 className="max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Welcome to
              <span className="block text-amber-500">
                MachLuxe Support.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
              Have a question about an order, product or delivery?
              We're ready to help. Tell us what you need and our
              support team will be happy to assist.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#submit-ticket"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-black transition hover:bg-amber-400"
              >
                Submit an Enquiry
                <ArrowRight size={16} />
              </a>

              <a
                href="#support-services"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-amber-500 hover:text-amber-400"
              >
                Explore Support
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden md:block"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500 text-black">
                <Headphones size={24} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">
                How can we help you?
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Our support portal makes it easy to send your enquiry
                and get the assistance you need.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Tell us about your enquiry",
                  "Our team reviews your request",
                  "We get back to you with assistance",
                ].map((item, index) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-xs font-bold text-amber-500">
                      {index + 1}
                    </span>
                    <p className="text-sm text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Support Overview */}
      <section
        id="support-services"
        className="mx-auto max-w-7xl px-5 py-12 lg:px-8"
      >
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[2px] text-amber-600">
            Support Categories
          </p>

          <h2 className="mt-2 text-2xl font-black text-gray-900">
            What can we help you with?
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Choose the area that best describes your enquiry.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {supportTopics.map((topic, index) => {
            const Icon = topic.icon;

            return (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-xl border border-gray-200 bg-white p-5 transition hover:border-amber-400 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600 transition group-hover:bg-black group-hover:text-amber-500">
                  <Icon size={19} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-gray-900">
                  {topic.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-gray-500">
                  {topic.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Ticket Form and Contact Information */}
      <section
        id="submit-ticket"
        className="mx-auto max-w-7xl px-5 pb-16 lg:px-8"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[0.75fr_1.25fr]">

          {/* Left Information */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[2px] text-amber-600">
              Contact Our Team
            </p>

            <h2 className="mt-2 text-2xl font-black text-gray-900">
              Let's get your issue resolved.
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-500">
              Complete the enquiry form with the relevant details.
              Providing accurate information helps us understand
              your request better.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black text-amber-500">
                  <ShieldCheck size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Your information matters
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Your submitted details help us identify and
                    understand your enquiry.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black text-amber-500">
                  <Clock size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Support follow-up
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Our team will review your enquiry and follow up
                    using the contact details you provide.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-black text-amber-500">
                  <MessageCircle size={19} />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    Need direct assistance?
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    You can also reach MachLuxe through our contact
                    channels.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl bg-black p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-500">
                Contact MachLuxe
              </p>

              <div className="mt-4 space-y-3">
                <a
                  href="tel:0599873039"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-amber-400"
                >
                  <Phone size={15} className="text-amber-500" />
                  059 987 3039
                </a>

                <a
                  href="tel:0504196692"
                  className="flex items-center gap-3 text-sm text-gray-300 hover:text-amber-400"
                >
                  <Phone size={15} className="text-amber-500" />
                  050 419 6692
                </a>

                <a
                  href="mailto:sales@machluxeshoesandbags.com"
                  className="flex items-center gap-3 break-all text-sm text-gray-300 hover:text-amber-400"
                >
                  <Mail size={15} className="shrink-0 text-amber-500" />
                  sales@machluxe.com
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7"
          >
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <CheckCircle2 size={34} />
                </div>

                <h3 className="mt-5 text-xl font-black text-gray-900">
                  Thank you for contacting us!
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                  Your enquiry details have been captured. Our team
                  will review your request and get back to you.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 flex items-center gap-2 rounded-lg bg-black px-5 py-3 text-sm font-semibold text-amber-500 transition hover:bg-gray-800"
                >
                  Submit Another Enquiry
                  <ArrowRight size={15} />
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6 flex items-center justify-between border-b border-gray-100 pb-5">
                  <div>
                    <h3 className="text-lg font-black text-gray-900">
                      Submit a Support Ticket
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Fill in the details below to get started.
                    </p>
                  </div>

                  <div className="hidden h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600 sm:flex">
                    <Ticket size={20} />
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  {/* Full Name */}
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Full Name *
                    </label>

                    <input
                      {...register("fullName", {
                        required: "Your name is required",
                        minLength: {
                          value: 2,
                          message: "Enter at least 2 characters",
                        },
                      })}
                      placeholder="Enter your full name"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    />

                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      {...register("email", {
                        required: "Your email address is required",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Enter a valid email address",
                        },
                      })}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    />

                    {errors.email && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      Enquiry Subject *
                    </label>

                    <select
                      {...register("subject", {
                        required: "Please select an enquiry category",
                      })}
                      className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-sm text-gray-700 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    >
                      <option value="">Select enquiry category</option>

                      {enquiryTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>

                    {errors.subject && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.subject.message}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-gray-700">
                      How can we help you? *
                    </label>

                    <textarea
                      rows={5}
                      {...register("message", {
                        required: "Please describe your enquiry",
                        minLength: {
                          value: 10,
                          message: "Please provide at least 10 characters",
                        },
                        maxLength: {
                          value: 2000,
                          message: "Message cannot exceed 2000 characters",
                        },
                      })}
                      placeholder="Describe your enquiry in detail..."
                      className="w-full resize-none rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    />

                    {errors.message && (
                      <p className="mt-1 text-xs text-red-500">
                        {errors.message.message}
                      </p>
                    )}
                  </div>


{/* Order Number */}
<div>
  <label className="mb-1.5 block text-xs font-bold text-gray-700">
    Order Number <span className="font-normal text-gray-400">(Optional)</span>
  </label>

  <input
    {...register("orderNumber")}
    placeholder="e.g. MLX-2026-001"
    className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
  />

  <p className="mt-1 text-[11px] text-gray-400">
    If your enquiry relates to an existing order, enter its order number.
  </p>
</div>




                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-black px-5 py-3.5 text-sm font-bold text-amber-500 transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      "Submitting..."
                    ) : (
                      <>
                        Submit Enquiry
                        <Send size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-gray-400">
                    Please ensure your contact details are correct.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row sm:text-left lg:px-8">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} MachLuxe Shoes and Bags. All rights reserved.
          </p>

          <a
            href="/"
            className="flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-amber-600"
          >
            Return to MachLuxe
            <ChevronRight size={14} />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default TicketPortal;
