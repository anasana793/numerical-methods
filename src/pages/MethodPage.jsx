import { useParams } from "react-router-dom";
import { useState } from "react";
import html2pdf from "html2pdf.js";
import { FiDownload, FiEye, FiX } from "react-icons/fi"; // Added FiEye and FiX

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
  const [showPreview, setShowPreview] = useState(false); // State for preview modal

  const handleSolve = (input) => {
    try {
      const defaultMaxIter = 100;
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
      } else if (name === "gauss") {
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

  const downloadPDF = async () => {
    const element = document.getElementById("pdf-preview-content");
    if (!element) return;

    const opt = {
      margin: 0.5,
      filename: `${name}_result.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, logging: false },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    try {
      await html2pdf().set(opt).from(element).save();
      setShowPreview(false); // Close modal after download
    } catch (err) {
      alert("PDF Generation failed.");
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

      {result && (
        <div className="mt-4">
          <div className="d-flex justify-content-end mb-2 gap-2">
            <button
              onClick={() => setShowPreview(true)}
              className="btn-corp btn-sm d-flex align-items-center gap-2"
              style={{ width: "auto", fontSize: "12px" }}
            >
              <FiEye /> PREVIEW PDF
            </button>
          </div>

          {/* This is the actual result on the page */}
          <div className="p-3">
            {Array.isArray(result.data) ? (
              <ResultTable data={result.data} method={name} />
            ) : (
              <LinearResult {...result} />
            )}
          </div>
        </div>
      )}

      {/* --- PREVIEW MODAL --- */}
      {showPreview && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.9)",
            zIndex: 1000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "20px",
          }}
        >
          <div
            className="panel-corp"
            style={{
              width: "100%",
              maxWidth: "900px",
              maxHeight: "95vh",
              overflowY: "auto",
              position: "relative",
              backgroundColor: "#1a1a1a",
            }}
          >
            <button
              onClick={() => setShowPreview(false)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "none",
                border: "none",
                color: "white",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              <FiX size={24} />
            </button>

            <div className="p-4 text-center mb-3">
              <h4 className="text-extruded">PDF PREVIEW</h4>
              <p style={{ color: "var(--c-text-muted)", fontSize: "12px" }}>
                The area below is a white-background preview. This is exactly
                what will be downloaded.
              </p>
            </div>

            {/* Inside the PREVIEW MODAL in MethodPage.jsx */}
            <div
              id="pdf-preview-content"
              className="pdf-paper-container pdf-style-override"
              style={{
                backgroundColor: "white",
                color: "black",
                padding: "40px",
              }}
            >
              <h2
                style={{
                  textAlign: "center",
                  marginBottom: "30px",
                  color: "black",
                }}
              >
                Numerical Method Result: {name.replace("-", " ")}
              </h2>

              {Array.isArray(result.data) ? (
                <ResultTable data={result.data} method={name} />
              ) : (
                /* ADD isPdf={true} HERE */
                <LinearResult {...result} isPdf={true} />
              )}
            </div>

            <div className="d-flex justify-content-center mt-4 mb-4">
              <button
                onClick={downloadPDF}
                className="btn-corp d-flex align-items-center gap-2"
              >
                <FiDownload /> CONFIRM & DOWNLOAD PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
