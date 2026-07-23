import { useEffect, useState } from "react";
import { FaTimes, FaFutbol } from "react-icons/fa";

export default function TeamRegistrationModal({ isOpen, onClose }) {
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

    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEsc);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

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
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-5"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden animate-[fadeIn_.3s_ease]"
      >
        {/* Header */}

        <div className="bg-slate-900 text-white px-8 py-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-amber-500 p-3 rounded-full">
              <FaFutbol className="text-xl text-white" />
            </div>

            <div>
              <h2 className="text-3xl font-black">
                Register Your Team
              </h2>

              <p className="text-slate-300 mt-1">
                Rashid Abdalla Super Cup
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-2xl hover:text-amber-400 transition"
          >
            <FaTimes />
          </button>
        </div>

        {/* Body */}

        <div className="p-8 max-h-[80vh] overflow-y-auto">

          <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-xl mb-8">
            <h3 className="font-bold text-lg mb-2">
              Before You Register
            </h3>

            <p className="text-slate-600 leading-relaxed">
              Thank you for your interest in participating in the Rashid Abdalla
              Super Cup. Kindly complete the registration form below.
              Our organizing committee will review your application and
              contact you regarding tournament requirements, fixtures,
              registration fees (if applicable) and tournament rules.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-semibold block mb-2">
                  Team Name
                </label>

                <input
                  type="text"
                  name="teamName"
                  value={formData.teamName}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <label className="font-semibold block mb-2">
                  Team Manager
                </label>

                <input
                  type="text"
                  name="manager"
                  value={formData.manager}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-semibold block mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <label className="font-semibold block mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-semibold block mb-2">
                  County
                </label>

                <input
                  type="text"
                  name="county"
                  value={formData.county}
                  onChange={handleChange}
                  placeholder="Kwale"
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <label className="font-semibold block mb-2">
                  Sub County
                </label>

                <input
                  type="text"
                  name="subCounty"
                  value={formData.subCounty}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-6">

              <div>
                <label className="font-semibold block mb-2">
                  Home Ground
                </label>

                <input
                  type="text"
                  name="homeGround"
                  value={formData.homeGround}
                  onChange={handleChange}
                  className="w-full border rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <label className="font-semibold block mb-2">
                  Age Category
                </label>

                <select
                  name="ageCategory"
                  value={formData.ageCategory}
                  onChange={handleChange}
                  required
                  className="w-full border rounded-xl px-4 py-3"
                >
                  <option value="">Select</option>
                   <option>women U25</option>
                    <option>Women U25</option>
                    <option>Men U20</option>
                  <option>Men U25</option>
                </select>
              </div>
            </div>
            <div>
              <label className="font-semibold block mb-2">
                Number of Players
              </label>
              <select
                name="players"
                value={formData.players}
                onChange={handleChange}
                required
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value="">Choose</option>
                <option>18</option>
                <option>20</option>
                <option>23</option>
                <option>25</option>
              </select>
            </div>
            <div>
              <label className="font-semibold block mb-2">
                Team Description
              </label>
              <textarea
                rows="5"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Tell us about your team..."
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>
            <div className="flex gap-3">
              <input
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                required
              />
              <p className="text-slate-600">
                I agree to abide by all tournament rules and regulations.
              </p>
            </div>
            <div className="flex justify-end gap-4 pt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-7 py-3 rounded-xl border border-slate-300 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-bold transition"
              >
                Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}