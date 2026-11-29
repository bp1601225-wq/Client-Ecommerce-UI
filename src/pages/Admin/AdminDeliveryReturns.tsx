
import { useEffect, useState } from "react";
import {
  Pencil,
  Save,
  X,
  Truck,
  CreditCard,
  RotateCcw,
} from "lucide-react";
// import { toast } from "sonner";
import { useDeliveryPolicyStore } from "../../components/ZustandShare/DeliveryZuts";
import type { PolicyType } from "../../GlobalTypes";




const defaultPolicy: PolicyType = {
  deliveryTime: "Delivery takes 1 to 2 days.",
  accraPayment: "Customers within Accra: Payment on delivery.",
  outsideAccraPayment:
    "Customers outside Accra: Payment must be made before delivery.",
  returnCondition:
    "We check all goods before delivery. If there is a factory fault, we will change it for you.",
  sizePolicy:
    "If you choose your size without our advice and it does not fit you, we will not change it.",
};

export default function AdminDeliveryReturns() {
  const {
    Policy,
    loading,
    updating,
    GetDeliveryPolicy,
    UpdateDeliveryPolicy,
  } = useDeliveryPolicyStore();

  const [editing, setEditing] = useState(false);
  const [policy, setPolicy] = useState<PolicyType>(defaultPolicy);
  const [formData, setFormData] = useState<PolicyType>(defaultPolicy);

  // FETCH POLICY
  useEffect(() => {
    GetDeliveryPolicy();
  }, [GetDeliveryPolicy]);

  // UPDATE LOCAL STATE WHEN POLICY IS FETCHED
  useEffect(() => {
    if (Policy) {
      setPolicy(Policy);
      setFormData(Policy);
    }
  }, [Policy]);

  const handleEdit = () => {
    setFormData(policy);
    setEditing(true);
  };

  // SAVE POLICY
  const handleSave = async () => {
    try {

      console.log(`form data is`, formData)

      await UpdateDeliveryPolicy(formData);

      setPolicy(formData);
      setEditing(false);

      // toast.success("Policy updated successfully");
    } catch (error) {
      console.error("Unable to update delivery policy:", error);
    }
  };

  const handleCancel = () => {
    setFormData(policy);
    setEditing(false);
  };

  const updateField = (field: keyof PolicyType, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const sections = [
    {
      title: "Delivery",
      icon: Truck,
      fields: [
        { key: "deliveryTime" as const, label: "Delivery period" },
      ],
    },
    {
      title: "Payment Arrangements",
      icon: CreditCard,
      fields: [
        { key: "accraPayment" as const, label: "Within Accra" },
        { key: "outsideAccraPayment" as const, label: "Outside Accra" },
      ],
    },
    {
      title: "Returns & Exchanges",
      icon: RotateCcw,
      fields: [
        { key: "returnCondition" as const, label: "Factory faults" },
        { key: "sizePolicy" as const, label: "Size selection" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-6">
      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Delivery & Returns
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage MachLuxe customer policies.
            </p>
          </div>

          {!editing ? (
            <button
              onClick={handleEdit}
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-[#111] px-4 py-2.5 text-sm font-semibold text-amber-400 hover:bg-amber-500 hover:text-black disabled:opacity-50"
            >
              <Pencil size={15} />
              Edit Policy
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                disabled={updating}
                className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-600 hover:bg-gray-50"
              >
                <X size={15} />
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={updating}
                className="flex items-center gap-2 rounded-lg bg-[#111] px-4 py-2 text-sm font-semibold text-amber-400 hover:bg-amber-500 hover:text-black disabled:opacity-50"
              >
                <Save size={15} />
                {updating ? "Saving..." : "Save Changes"}
              </button>
            </div>
          )}
        </div>

        {/* LOADING */}
        {loading ? (
          <p className="py-8 text-center text-sm text-gray-500">
            Loading delivery policy...
          </p>
        ) : (
          <div className="divide-y divide-gray-200 border-y border-gray-200 bg-white">
            {sections.map((section) => {
              const Icon = section.icon;

              return (
                <section key={section.title} className="p-4 md:p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Icon size={18} className="text-amber-600" />
                    <h2 className="text-sm font-bold text-gray-900">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-4 pl-1 md:pl-7">
                    {section.fields.map((field) => (
                      <div key={field.key}>
                        <label className="mb-1.5 block text-xs font-semibold text-gray-500">
                          {field.label}
                        </label>

                        {editing ? (
                          <textarea
                            rows={2}
                            value={formData[field.key]}
                            onChange={(e) =>
                              updateField(field.key, e.currentTarget.value)
                            }
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-amber-500"
                          />
                        ) : (
                          <p className="text-sm leading-6 text-gray-700">
                            {policy[field.key]}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <p className="mt-4 text-xs text-gray-400">
          Changes to this policy should be reflected on the customer-facing
          Delivery & Returns page.
        </p>
      </div>
    </div>
  );
}
