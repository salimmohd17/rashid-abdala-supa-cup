import { useEffect, useState } from "react";
import { FaFutbol, FaTimes } from "react-icons/fa";

import { Button, Card } from "../../Shared";

export const TeamRegistrationModal = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    teamName: "",
    manager: "",
    phone: "",
    email: "",
    county: "",
    subCounty: "",
    homeGround: "",
    ageCategory: "",
    players: "",
    description: "",
    agree: false,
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
    const {
      name,
      value,
      checked,
      type,
    } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log(formData);

    alert("Registration submitted successfully!");

    setFormData({
      teamName: "",
      manager: "",
      phone: "",
      email: "",
      county: "",
      subCounty: "",
      homeGround: "",
      ageCategory: "",
      players: "",
      description: "",
      agree: false,
    });

    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-5"
    >
      <Card
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl overflow-hidden rounded-3xl"
      >
        {/* Header */}

        <div className="flex items-center justify-between bg-slate-900 px-8 py-6 text-white">

          <div className="flex items-center gap-4">

            <div className="rounded-full bg-amber-500 p-3">
              <FaFutbol className="text-xl" />
            </div>

            <div>

              <h2 className="text-3xl font-black">
                Register Your Team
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

          <div className="mb-8 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5">

            <h3 className="mb-2 text-lg font-bold">
              Before You Register
            </h3>

            <p className="leading-7 text-slate-600">
              Thank you for your interest in participating in the
              Rashid Abdalla Super Cup. Kindly complete the form below.
              Our organizing committee will review your application
              and contact you regarding tournament requirements,
              fixtures and tournament rules.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-7"
          >
                        {/* Team Details */}

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold">
                  Team Name
                </label>

                <input
                  type="text"
                  name="teamName"
                  value={formData.teamName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">
                  Team Manager
                </label>

                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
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

            </div>

            {/* Location */}

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold">
                  County
                </label>

                <input
                  type="text"
                  name="county"
                  value={formData.county}
                  onChange={handleChange}
                  placeholder="Kwale"
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">
                  Sub County
                </label>

                <input
                  type="text"
                  name="subCounty"
                  value={formData.subCounty}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

            </div>

            {/* Ground & Category */}

            <div className="grid gap-6 md:grid-cols-2">

              <div>

                <label className="mb-2 block font-semibold">
                  Home Ground
                </label>

                <input
                  type="text"
                  name="homeGround"
                  value={formData.homeGround}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3"
                />

              </div>

              <div>

                <label className="mb-2 block font-semibold">
                  Age Category
                </label>

                <select
                  name="ageCategory"
                  value={formData.ageCategory}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border px-4 py-3"
                >
                  <option value="">Select</option>
                  <option>Women U25</option>
                  <option>Men U20</option>
                  <option>Men U25</option>
                </select>

              </div>

            </div>

            {/* Players */}

            <div>

              <label className="mb-2 block font-semibold">
                Number of Players
              </label>

              <select
                name="players"
                value={formData.players}
                onChange={handleChange}
                required
                className="w-full rounded-xl border px-4 py-3"
              >
                <option value="">Choose</option>
                <option>18</option>
                <option>20</option>
                <option>23</option>
                <option>25</option>
              </select>

            </div>

            {/* Description */}

            <div>

              <label className="mb-2 block font-semibold">
                Team Description
              </label>

              <textarea
                rows="5"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about your team..."
                className="w-full rounded-xl border px-4 py-3"
              />

            </div>

            {/* Agreement */}

            <div className="flex items-start gap-3">

              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                required
                className="mt-1"
              />

              <p className="text-slate-600">
                I agree to abide by all tournament rules and regulations.
              </p>

            </div>
                        {/* Buttons */}

            <div className="flex justify-end gap-4 pt-6">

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
                Submit Registration
              </Button>

            </div>

          </form>

        </div>

      </Card>

    </div>
  );
};