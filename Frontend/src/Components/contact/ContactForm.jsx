import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa";

export const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [alert, setAlert] = useState({
    show: false,
    type: "",
    message: "",
  });

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) =>
    /^(?:254|\+254|0)?(7|1)\d{8}$/.test(
      phone.replace(/\s+/g, "")
    );

  const handleChange = (e) => {
    const { id, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const showAlert = (type, message) => {
    setAlert({
      show: true,
      type,
      message,
    });

    setTimeout(() => {
      setAlert((prev) => ({
        ...prev,
        show: false,
      }));
    }, 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      name,
      email,
      phone,
      subject,
      message,
    } = formData;

    if (
      !name ||
      !email ||
      !phone ||
      !subject ||
      !message
    ) {
      return showAlert(
        "error",
        "Please complete all required fields."
      );
    }

    if (!validateEmail(email)) {
      return showAlert(
        "error",
        "Please enter a valid email address."
      );
    }

    if (!validatePhone(phone)) {
      return showAlert(
        "error",
        "Please enter a valid Kenyan phone number."
      );
    }

    showAlert(
      "success",
      "Your message has been sent successfully. We'll contact you soon."
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
      className="rounded-3xl bg-white p-8 shadow-xl"
    >
      <h2 className="text-3xl font-bold text-slate-900">
        Send Us a Message
      </h2>

      <p className="mt-3 text-slate-500">
        Fill in the form below and our team will
        respond as soon as possible.
      </p>

      <AnimatePresence>
        {alert.show && (
          <motion.div
            initial={{
              opacity: 0,
              y: -15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -15,
            }}
            className={`mt-8 flex items-center gap-3 rounded-2xl border p-4 ${
              alert.type === "success"
                ? "border-green-300 bg-green-50 text-green-700"
                : "border-red-300 bg-red-50 text-red-700"
            }`}
          >
            {alert.type === "success" ? (
              <FaCheckCircle />
            ) : (
              <FaExclamationCircle />
            )}

            {alert.message}
          </motion.div>
        )}
      </AnimatePresence>

      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-6"
      >
        <div>
          <label
            htmlFor="name"
            className="mb-2 block font-semibold text-slate-700"
          >
            Full Name
          </label>

          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="george ojwaya"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div>
            <label
              htmlFor="email"
              className="mb-2 block font-semibold text-slate-700"
            >
              Email
            </label>

            <input
              id="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="mb-2 block font-semibold text-slate-700"
            >
              Phone
            </label>

            <input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+2547XXXXXXXX"
              className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
            />
          </div>

        </div>

        <div>
          <label
            htmlFor="subject"
            className="mb-2 block font-semibold text-slate-700"
          >
            Inquiry Type
          </label>

          <select
            id="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
          >
            <option value="">
              Select Inquiry
            </option>

            <option value="fixture">
              Fixture Enquiry
            </option>

            <option value="registration">
              Team Registration
            </option>

            <option value="player">
              Player Registration
            </option>

            <option value="media">
              Media Accreditation
            </option>

            <option value="sponsorship">
              Sponsorship
            </option>

            <option value="volunteer">
              Volunteer
            </option>

            <option value="general">
              General Enquiry
            </option>
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block font-semibold text-slate-700"
          >
            Message
          </label>

          <textarea
            id="message"
            rows={6}
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-amber-500 focus:ring-4 focus:ring-amber-100"
          />
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-amber-500 py-4 font-bold text-white transition hover:bg-amber-600 hover:shadow-lg"
        >
          <FaPaperPlane />
          Send Message
        </button>
      </form>
    </motion.div>
  );
};