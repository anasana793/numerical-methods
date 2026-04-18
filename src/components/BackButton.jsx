import { useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function BackButton() {
  const navigate = useNavigate();

  return (
    <button
      className="btn-corp d-flex align-items-center gap-2"
      onClick={() => navigate(-1)}
    >
      <FiArrowLeft />
      Back
    </button>
  );
}
