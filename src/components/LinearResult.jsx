import MatrixTable from "./MatrixTable";

export default function LinearResult({ method, solution, finalMatrix, L, U, detA, determinants }) {
  if (!solution) return null;

  return (
    <div className="mt-4 panel-corp">
      <h5 className="text-extruded" style={{ fontSize: '1.2rem' }}>
        FINAL SOLUTION
      </h5>
      <p style={{ 
        fontFamily: 'var(--font-mono)', 
        color: 'var(--c-teal-highlight)', 
        fontSize: 'clamp(0.9rem, 4vw, 1.1rem)',
        fontWeight: 'bold',
        wordBreak: 'break-all'
      }}>
        X = [ {solution.map((v) => v.toFixed(4)).join(", ")} ]
      </p>

      {method === "cramer" && (
        <>
          <h6 className="mt-4" style={{ color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; DETERMINANTS
          </h6>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '14px', color: 'white' }}>
            <p>Main Determinant (A) = {detA.toFixed(4)}</p>
            {determinants.map((d, i) => (
              <p key={i}>A{i+1} = {d.toFixed(4)}</p>
            ))}
          </div>
        </>
      )}

       {method === "gauss" && (
        <>
          <h6 className="mt-4" style={{ color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; UPPER-TRIANGULAR AUGMENTED MATRIX
          </h6>
          <div className="table-responsive">
            <MatrixTable matrix={finalMatrix} />
          </div>
        </>
      )}

      {method === "gauss-jordan" && (
        <>
          <h6 className="mt-4" style={{ color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; REDUCED ROW-ECHELON FORM (RREF)
          </h6>
          <div className="table-responsive">
            <MatrixTable matrix={finalMatrix} />
          </div>
        </>
      )}

      {method === "lu" && (
        <>
          <h6 className="mt-4" style={{ color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; MATRIX L (LOWER TRIANGULAR)
          </h6>
          <div className="table-responsive">
            <MatrixTable matrix={L} />
          </div>

          <h6 className="mt-3" style={{ color: 'var(--c-text-muted)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            &gt; MATRIX U (UPPER TRIANGULAR)
          </h6>
          <div className="table-responsive">
            <MatrixTable matrix={U} />
          </div>
        </>
      )}
    </div>
  );
}
