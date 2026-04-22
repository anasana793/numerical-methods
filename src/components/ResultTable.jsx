export default function ResultTable({ data, method }) {
  const isSecant = data.length > 0 && 'x_prev' in data[0];
  const isNewton = data.length > 0 && 'fxi' in data[0];
  const isBracketed = data.length > 0 && 'fxl' in data[0];

  // Change class based on whether it's a PDF export or app view
  // We can detect this by checking if the method is passed from a PDF context
  // but for now, let's just use a simple class that works for both.
  const tableClass = "table-corp mt-4"; 

  return (
    <div className="table-responsive">
      <table className={tableClass}>
        <thead style={{ textAlign: 'center' }}>
          <tr>
            <th>#</th>
            {isBracketed ? (
              <><th>XL</th><th>F(XL)</th><th>XU</th><th>F(XU)</th><th>XR</th><th>F(XR)</th></>
            ) : isSecant ? (
              <><th>Xᵢ₋₁</th><th>F(Xᵢ₋₁)</th><th>Xᵢ</th><th>F(Xᵢ)</th></>
            ) : isNewton ? (
              <><th>xᵢ</th><th>F(xᵢ)</th><th>F'(xᵢ)</th></>
            ) : (
              <th>XR</th>
            )}
            <th>ERROR</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.i}>
              <td>{row.i}</td>
              {isBracketed ? (
                <>
                  <td>{row.xl.toFixed(4)}</td><td>{row.fxl.toFixed(4)}</td>
                  <td>{row.xu.toFixed(4)}</td><td>{row.fxu.toFixed(4)}</td>
                  <td>{row.xr.toFixed(4)}</td><td>{row.fxr.toFixed(4)}</td>
                </>
              ) : isSecant ? (
                <>
                  <td>{row.x_prev.toFixed(4)}</td><td>{row.f_prev.toFixed(4)}</td>
                  <td>{row.x_curr.toFixed(4)}</td><td>{row.f_curr.toFixed(4)}</td>
                </>
              ) : isNewton ? (
                <>
                  <td>{row.xi.toFixed(4)}</td><td>{row.fxi.toFixed(4)}</td><td>{row.dfxi.toFixed(4)}</td>
                </>
              ) : (
                <td>{row.xr?.toFixed(4)}</td>
              )}
              <td>{row.error != null ? (row.error * 100).toFixed(2) + "%" : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
