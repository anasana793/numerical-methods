import { useNavigate } from "react-router-dom";

const methods = [
  "bisection", 
  "false-position", 
  "newton", 
  "secant", 
  "fixed-point", 
  "gauss", 
  "lu", 
  "gauss-jordan", 
  "cramer" 
];

export default function MethodSelector() {
  const navigate = useNavigate();

  return (
    <div className="selector-grid">
      {methods.map((m) => (
        <button
          key={m}
          className="btn-corp"
          onClick={() => navigate(`/method/${m}`)}
        >
          {m}
        </button>
      ))}
    </div>
  );
}
