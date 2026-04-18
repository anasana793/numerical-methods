import { useParams } from "react-router-dom";
import { useState } from "react";
import InputForm from "../components/InputForm";
import MatrixInputForm from "../components/MatrixInputForm";
import ResultTable from "../components/ResultTable";
import LinearResult from "../components/LinearResult";
import BackButton from "../components/BackButton";
import { bisection } from "../methods/bisection";
import { falsePosition } from "../methods/falsePosition";
import { newton } from "../methods/newton";
import { secant } from "../methods/secant";
import { fixedPoint } from "../methods/fixedPoint";
import { solveGauss } from "../methods/gauss";
import { solveLU } from "../methods/lu";
import { solveGaussJordan } from "../methods/gaussJordan";
import { solveCramer } from "../methods/cramer";

export default function MethodPage() {
  const { name } = useParams();
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSolve = (input) => {
    try {
      const defaultMaxIter = 100;

      // FIX: Always treat the input as a percentage
      // Example: User enters 0.2 -> becomes 0.002 (0.2%)
      // Example: User enters 10 -> becomes 0.1 (10%)
      const tolerance = +input.tol / 100;

      if (
        [
          "bisection",
          "false-position",
          "newton",
          "secant",
          "fixed-point",
        ].includes(name)
      ) {
        let data;
        if (name === "bisection")
          data = bisection(
            input.fx,
            +input.x0,
            +input.x1,
            tolerance,
            defaultMaxIter,
          );
        else if (name === "false-position")
          data = falsePosition(
            input.fx,
            +input.x0,
            +input.x1,
            tolerance,
            defaultMaxIter,
          );
        else if (name === "newton")
          data = newton(input.fx, +input.x0, tolerance, defaultMaxIter);
        else if (name === "secant")
          data = secant(
            input.fx,
            +input.x0,
            +input.x1,
            tolerance,
            defaultMaxIter,
          );
        else if (name === "fixed-point")
          data = fixedPoint(input.fx, +input.x0, tolerance, defaultMaxIter);

        setResult({ method: name, data });
      }
      // ... rest of the code
      else if (name === "gauss") {
        const { finalMatrix, solution } = solveGauss(input.matrixString);
        setResult({ method: "gauss", finalMatrix, solution });
      } else if (name === "lu") {
        const { L, U, solution } = solveLU(input.matrixString);
        setResult({ method: "lu", L, U, solution });
      } else if (name === "gauss-jordan") {
        const { finalMatrix, solution } = solveGaussJordan(input.matrixString);
        setResult({ method: "gauss-jordan", finalMatrix, solution });
      } else if (name === "cramer") {
        const { solution, determinants, detA } = solveCramer(
          input.matrixString,
        );
        setResult({ method: "cramer", solution, determinants, detA });
      } else {
        throw new Error(`Method '${name}' not implemented`);
      }
      setErrorMsg("");
    } catch (err) {
      setErrorMsg(err.message);
      setResult(null);
    }
  };

  const InputComponent = ["gauss", "lu", "gauss-jordan", "cramer"].includes(
    name,
  )
    ? MatrixInputForm
    : InputForm;

  return (
    <div className="corp-container">
      <div className="d-flex align-items-center mb-4 flex-wrap gap-2">
        <BackButton />
        <h3
          className="text-extruded text-capitalize"
          style={{ fontSize: "clamp(1.2rem, 5vw, 1.8rem)" }}
        >
          {name.replace("-", " ")}
        </h3>
      </div>

      <div className="panel-corp">
        <InputComponent method={name} onSolve={handleSolve} />
      </div>

      {errorMsg && (
        <div
          className="alert alert-danger mt-3"
          style={{
            background: "#DC2626",
            color: "white",
            border: "none",
            fontFamily: "var(--font-mono)",
          }}
        >
          ERROR: {errorMsg}
        </div>
      )}

      {/* Results Section */}
      {result && (
        <div className="mt-4">
          {Array.isArray(result.data) ? (
            /* ADD THE method={name} PROP HERE */
            <ResultTable data={result.data} method={name} />
          ) : (
            <LinearResult {...result} />
          )}
        </div>
      )}
    </div>
  );
}
