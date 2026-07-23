import { useEffect, useState } from "react";
import {
  FaTimes,
  FaHandshake,
  FaBus,
  FaTshirt,
  FaFutbol,
  FaMoneyBillWave,
  FaMedal,
  FaBullhorn,
  FaUtensils,
  FaHotel,
} from "react-icons/fa";

export default function SponsorsModal({ isOpen, onClose }) {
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
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    alert("Thank you for your sponsorship interest.");

    onClose();
  };

  const sponsorships = [
    {
      icon: <FaBus />,
      title: "Transport",
      text: "Provide buses or transport for teams and supporters.",
    },
    {
      icon: <FaTshirt />,
      title: "Team Jerseys",
      text: "Sponsor official playing kits for participating teams.",
    },
    {
      icon: <FaFutbol />,
      title: "Football Equipment",
      text: "Balls, cones, bibs, nets and training equipment.",
    },
    {
      icon: <FaMoneyBillWave />,
      title: "Cash Sponsorship",
      text: "Support tournament operations financially.",
    },
    {
      icon: <FaMedal />,
      title: "Trophies & Awards",
      text: "Sponsor medals, trophies and MVP awards.",
    },
    {
      icon: <FaBullhorn />,
      title: "Media Coverage",
      text: "Photography, livestreaming, branding and publicity.",
    },
    {
      icon: <FaUtensils />,
      title: "Food & Refreshments",
      text: "Meals and drinks for players and officials.",
    },
    {
      icon: <FaHotel />,
      title: "Accommodation",
      text: "Hotel support for invited guests or teams.",
    },
  ];

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-center items-center p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-6xl shadow-2xl overflow-hidden"
      >
        {/* Header */}

        <div className="bg-slate-900 text-white p-7 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-amber-500 p-3 rounded-full">
              <FaHandshake className="text-xl" />
            </div>

            <div>
              <h2 className="text-3xl font-black">
                Become A Partner
              </h2>

              <p className="text-slate-300">
                Rashid Abdalla Super Cup
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-2xl hover:text-amber-400"
          >
            <FaTimes />
          </button>
        </div>

        {/* Content */}

        <div className="max-h-[80vh] overflow-y-auto p-8">

          <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-6 mb-10">
            <h3 className="text-xl font-bold mb-3">
              Why Sponsor Us?
            </h3>

            <p className="text-slate-600 leading-7">
              The Rashid Abdalla Super Cup brings together young football
              talent from across the region. Your sponsorship helps create
              opportunities for youth while giving your organization valuable
              community visibility.
            </p>
          </div>

          {/* Sponsorship Options */}

          <h3 className="text-2xl font-bold text-slate-800 mb-6">
            Sponsorship Opportunities
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {sponsorships.map((item, index) => (
              <div
                key={index}
                className="border rounded-2xl p-6 hover:border-amber-500 hover:shadow-xl transition"
              >
                <div className="text-3xl text-amber-500 mb-4">
                  {item.icon}
                </div>

                <h4 className="font-bold text-lg mb-2">
                  {item.title}
                </h4>

                <p className="text-slate-500 text-sm">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* FORM */}

          <h3 className="text-2xl font-bold mb-6">
            Sponsorship Application
          </h3>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <input
                name="organization"
                value={formData.organization}
                onChange={handleChange}
                placeholder="Company / Organization"
                required
                className="border rounded-xl px-4 py-3"
              />

              <input
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="Contact Person"
                required
                className="border rounded-xl px-4 py-3"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="border rounded-xl px-4 py-3"
              />

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                required
                className="border rounded-xl px-4 py-3"
              />
            </div>

            <select
              name="sponsorship"
              value={formData.sponsorship}
              onChange={handleChange}
              required
              className="border rounded-xl px-4 py-3 w-full"
            >
              <option value="">Choose Sponsorship Type</option>

              <option>Cash Sponsorship</option>
              <option>Transport</option>
              <option>Team Jerseys</option>
              <option>Football Equipment</option>
              <option>Accommodation</option>
              <option>Food & Refreshments</option>
              <option>Media Coverage</option>
              <option>Trophies & Awards</option>
              <option>Other</option>
            </select>

            <input
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="Estimated Budget (Optional)"
              className="border rounded-xl px-4 py-3 w-full"
            />

            <textarea
              rows="5"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us how you would like to support the tournament..."
              className="border rounded-xl px-4 py-3 w-full"
            />

            <div className="flex justify-end gap-4 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="border px-7 py-3 rounded-xl"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-bold transition"
              >
                Submit Sponsorship
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}