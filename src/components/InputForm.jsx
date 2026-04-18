import { FiCheck } from "react-icons/fi";

export default function InputForm({ method, onSolve }) {
  const placeholder = (name) => {
    switch (method) {
      case "bisection":
      case "false-position":
        return name === "x0" ? "Lower bound (a)" : "Upper bound (b)";
      case "secant":
        return name === "x0" ? "x0 (first guess)" : "x1 (second guess)";
      default:
        return "Initial guess";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      fx: e.target.fx.value,
      x0: e.target.x0?.value,
      x1: e.target.x1?.value,
      tol: e.target.tol.value,
    
    };
    onSolve(data);
  };

  return (
    <form className="row g-3" onSubmit={handleSubmit}>
      <div className="col-12 mb-3">
        <input name="fx" type="text" className="input-corp" placeholder="f(x) = ..." required />
      </div>

      {(method === "bisection" || method === "false-position" || method === "secant") && (
        <>
          <div className="col-sm-6 col-12 mb-3">
            <input name="x0" type="number" step="any" className="input-corp" placeholder={placeholder("x0")} required />
          </div>
          <div className="col-sm-6 col-12 mb-3">
            <input name="x1" type="number" step="any" className="input-corp" placeholder={placeholder("x1")} required />
          </div>
        </>
      )}


      {(method === "newton" || method === "fixed-point") && (
        <div className="col-sm-6 col-12 mb-3">
          <input name="x0" type="number" step="any" className="input-corp" placeholder={placeholder("x0")} required />
        </div>
      )}

      {method === "false-position" && (
  <div style={{ fontSize: '11px', color: 'var(--c-teal-highlight)', marginBottom: '10px' }}>
    💡 Tip: Ensure f(x0) and f(x1) have opposite signs (one positive, one negative).
  </div>
)}


      <div className="col-sm-6 col-12 mb-3">
        <input name="tol" type="number" step="any" className="input-corp" placeholder="Tolerance (e.g., 1e-6)" required />
      </div>

      {/* Max Iteration Div removed from here */}

      <div className="col-12">
        <button type="submit" className="btn-corp w-100 d-flex align-items-center justify-content-center">
          Solve <FiCheck className="ms-2" />
        </button>
      </div>
    </form>
  );
}
