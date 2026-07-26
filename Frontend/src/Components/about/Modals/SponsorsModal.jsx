import { useState } from "react";
import { FaHandshake } from "react-icons/fa";

import {
  Button,
} from "../../Shared";
import { Modal } from "./Modals";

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

    setFormData({
      organization: "",
      contact: "",
      email: "",
      phone: "",
      sponsorship: "",
      amount: "",
      message: "",
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      icon={<FaHandshake />}
      title="Become A Partner"
      subtitle="Rashid Abdalla Super Cup"
      maxWidth="max-w-6xl"
    >
      {/* Intro */}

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

      {/* Sponsorship Packages */}

      <h3 className="mb-6 text-2xl font-bold text-slate-800">
        Sponsorship Opportunities
      </h3>

      <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

        {sponsorshipOptions.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="
                rounded-2xl
                border
                border-slate-200
                p-6
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-amber-500
                hover:shadow-xl
              "
            >
              <Icon className="mb-4 text-3xl text-amber-500" />

              <h4 className="mb-2 text-lg font-bold">
                {item.title}
              </h4>

              <p className="text-sm leading-6 text-slate-500">
                {item.description}
              </p>

            </div>
          );
        })}

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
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
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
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
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
            />

          </div>

        </div>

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
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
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
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
            />

          </div>

        </div>

        <div>

          <label className="mb-2 block font-semibold">
            Sponsorship Type
          </label>

          <select
            name="sponsorship"
            value={formData.sponsorship}
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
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
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
          />

        </div>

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
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500"
          />

        </div>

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
            variant="primary"
          >
            Submit Sponsorship
          </Button>

        </div>

      </form>

    </Modal>
  );
};