import { useEffect, useState } from "react";
import { FaHandshake, FaTimes } from "react-icons/fa";

import { Button, Card } from "../../Shared";
import { sponsorshipOptions } from "../Data/sponsorshipOptions";

export const SponsorsModal = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    organization: "",
    contact: "",
    email: "",
    phone: "",
    sponsorship: "",
    amount: "",
    message: "",
  });

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleEsc = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);

    alert("Thank you for your sponsorship interest.");

    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-5"
    >
      <Card
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl overflow-hidden rounded-3xl"
      >
        {/* Header */}

        <div className="flex items-center justify-between bg-slate-900 px-8 py-6 text-white">

          <div className="flex items-center gap-4">

            <div className="rounded-full bg-amber-500 p-3">
              <FaHandshake className="text-xl" />
            </div>

            <div>

              <h2 className="text-3xl font-black">
                Become A Partner
              </h2>

              <p className="mt-1 text-slate-300">
                Rashid Abdalla Super Cup
              </p>

            </div>

          </div>

          <button
            onClick={onClose}
            className="text-2xl transition hover:text-amber-400"
          >
            <FaTimes />
          </button>

        </div>

        <div className="max-h-[80vh] overflow-y-auto p-8">

          <div className="mb-10 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-6">

            <h3 className="mb-3 text-xl font-bold">
              Why Sponsor Us?
            </h3>

            <p className="leading-7 text-slate-600">
              The Rashid Abdalla Super Cup brings together young football
              talent from across the region. Your sponsorship helps create
              opportunities for youth while giving your organization
              valuable community visibility.
            </p>

          </div>

          <h3 className="mb-6 text-2xl font-bold text-slate-800">
            Sponsorship Opportunities
          </h3>

          <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

            {sponsorshipOptions.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border p-6 transition hover:border-amber-500 hover:shadow-xl"
                >
                  <Icon className="mb-4 text-3xl text-amber-500" />

                  <h4 className="mb-2 text-lg font-bold">
                    {item.title}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {item.description}
                  </p>

                </div>
              );
            })}

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
                        {/* Organization */}

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold">
                  Company / Organization
                </label>

                <input
                  type="text"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">
                  Contact Person
                </label>

                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

            </div>

            {/* Contact */}

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

            </div>

            {/* Sponsorship */}

            <div>

              <label className="mb-2 block font-semibold">
                Sponsorship Type
              </label>

              <select
                name="sponsorship"
                value={formData.sponsorship}
                onChange={handleChange}
                required
                className="w-full rounded-xl border px-4 py-3"
              >
                <option value="">
                  Choose Sponsorship Type
                </option>

                {sponsorshipOptions.map((item) => (
                  <option
                    key={item.id}
                    value={item.title}
                  >
                    {item.title}
                  </option>
                ))}

              </select>

            </div>

            {/* Budget */}

            <div>

              <label className="mb-2 block font-semibold">
                Estimated Budget (Optional)
              </label>

              <input
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="KES"
                className="w-full rounded-xl border px-4 py-3"
              />

            </div>

            {/* Message */}

            <div>

              <label className="mb-2 block font-semibold">
                Message
              </label>

              <textarea
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how you would like to support the tournament..."
                className="w-full rounded-xl border px-4 py-3"
              />

            </div>
                        {/* Buttons */}

            <div className="flex justify-end gap-4 pt-4">

              <Button
                type="button"
                variant="secondary"
                onClick={onClose}
              >
                Cancel
              </Button>

              <Button
                type="submit"
              >
                Submit Sponsorship
              </Button>

            </div>

          </form>

        </div>

      </Card>

    </div>
  );
};