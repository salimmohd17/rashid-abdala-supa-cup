export const ModalFooter = ({ onClose }) => {
  return (
    <div className="flex justify-end">

      <button
        onClick={onClose}
        className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold transition"
      >
        Close
      </button>

    </div>
  );
};