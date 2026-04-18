import { useState } from "react";
import { FiCheck, FiInfo } from "react-icons/fi";

export default function MatrixInputForm({ method, onSolve }) {
  const [matrixStr, setMatrixStr] = useState("");

  const normaliseInput = (raw) => {
    let txt = raw.trim();
    txt = txt.replace(/\r?\n/g, ";");
    txt = txt.replace(/[ \t]+/g, " ");
    txt = txt.replace(/^;|;$/g, "").trim();
    return txt;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!matrixStr.trim()) {
      alert("Please enter the augmented matrix.");
      return;
    }
    const normalized = normaliseInput(matrixStr);
    if (!normalized.includes(";")) {
      alert(
        "Matrix must contain at least two rows separated by ';'.\n" +
          "Example: 2,1,5; 3,4,14",
      );
      return;
    }
    onSolve({ matrixString: normalized });
  };

  const placeholderExample =
    "2,1,-1,8; -3,-1,2,-11; -2,1,2,-3\n(3 equations, 3 variables + 1 result column)";

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="mb-4">
        <label
          className="form-label d-flex align-items-center gap-2"
          style={{
            color: "var(--c-teal-highlight)",
            fontFamily: "var(--font-mono)",
            fontSize: "14px",
            marginBottom: "8px",
          }}
        >
          <FiInfo /> AUGMENTED MATRIX INPUT
        </label>

        <div style={{ position: "relative" }}>
          <textarea
            className="input-corp"
            rows={5}
            value={matrixStr}
            onChange={(e) => setMatrixStr(e.target.value)}
            placeholder={placeholderExample}
            required
            style={{ fontFamily: "var(--font-mono)", width: '100%' }}
          />
          <div
            style={{
              fontSize: 'clamp(9px, 2vw, 11px)',
              color: "var(--c-text-muted)",
              marginTop: "5px",
              fontFamily: "var(--font-mono)",
              textAlign: "right",
            }}
          >
            Format: row1; row2; row3 (values separated by commas)
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="btn-corp w-100 d-flex align-items-center justify-content-center"
      >
        {method === "gauss"
          ? "EXECUTE GAUSS-ELIMINATION"
          : method === "gauss-jordan"
            ? "EXECUTE GAUSS-JORDAN"
            : method === "cramer"
              ? "EXECUTE CRAMER'S RULE"
              : "EXECUTE LU-DECOMPOSITION"}
        <FiCheck className="ms-2" />
      </button>
    </form>
  );
}
