import React from "react";
import MatrixTable from "./MatrixTable";

export default function LinearResult({ method, solution, finalMatrix, L, U, detA, determinants, isPdf }) {
  if (!solution) return null;

  // If isPdf is true, we use a simple div. If false, we use the "corp" design.
  const containerClass = isPdf ? "pdf-result-container" : "mt-4 panel-corp";
  const titleClass = isPdf ? "pdf-title" : "text-extruded";
  const textClass = isPdf ? "pdf-text" : "solution-text";

  return (
    <div className={containerClass}>
      <h5 className={titleClass} style={isPdf ? { fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '10px' } : { fontSize: '1.2rem' }}>
        FINAL SOLUTION
      </h5>
      
      <p style={{ 
        fontFamily: 'var(--font-mono)', 
        color: isPdf ? 'black' : 'var(--c-teal-highlight)', 
        fontSize: '1.1rem',
        fontWeight: 'bold',
        marginBottom: '20px'
      }}>
        X = [ {solution.map((v) => v.toFixed(4)).join(", ")} ]
      </p>

      {method === "cramer" && (
        <div className="mb-4">
          <h6 className="pdf-subtitle" style={{ color: isPdf ? 'black' : 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; DETERMINANTS
          </h6>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: isPdf ? 'black' : 'white' }}>
            <p>Main Determinant (A) = {detA.toFixed(4)}</p>
            {determinants.map((d, i) => (
              <p key={i}>A{i+1} = {d.toFixed(4)}</p>
            ))}
          </div>
        </div>
      )}

      {method === "gauss" && (
        <div className="mb-4">
          <h6 className="pdf-subtitle" style={{ color: isPdf ? 'black' : 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; UPPER-TRIANGULAR AUGMENTED MATRIX
          </h6>
          <MatrixTable matrix={finalMatrix} isPdf={isPdf} />
        </div>
      )}

      {method === "gauss-jordan" && (
        <div className="mb-4">
          <h6 className="pdf-subtitle" style={{ color: isPdf ? 'black' : 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; REDUCED ROW-ECHELON FORM (RREF)
          </h6>
          <MatrixTable matrix={finalMatrix} isPdf={isPdf} />
        </div>
      )}

      {method === "lu" && (
        <div className="mb-4">
          <h6 className="pdf-subtitle" style={{ color: isPdf ? 'black' : 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; MATRIX L (LOWER TRIANGULAR)
          </h6>
          <MatrixTable matrix={L} isPdf={isPdf} />

          <h6 className="pdf-subtitle mt-3" style={{ color: isPdf ? 'black' : 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; MATRIX U (UPPER TRIANGULAR)
          </h6>
          <MatrixTable matrix={U} isPdf={isPdf} />
        </div>
      )}
    </div>
  );
}
