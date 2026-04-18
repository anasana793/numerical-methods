import { useNavigate } from "react-router-dom";
import { FiChevronRight } from "react-icons/fi";

export default function MethodCard({ method }) {
  const navigate = useNavigate();

  return (
    <div className="panel-corp h-100 d-flex flex-column justify-content-between">
      <h5 className="text-extruded text-capitalize" style={{ fontSize: '1.5rem' }}>
        {method.replace("-", " ")}
      </h5>
      <button
        className="btn-corp mt-3 align-self-center d-flex align-items-center"
        onClick={() => navigate(`/method/${method}`)}
      >
        Open <FiChevronRight className="ms-2" />
      </button>
    </div>
  );
}
