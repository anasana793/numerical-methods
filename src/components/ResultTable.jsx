import React from "react";


const METHOD_CONFIGS = {
  "bisection": {
    columns: [
      { header: "XL", key: "xl" },
      { header: "F(XL)", key: "fxl" },
      { header: "XU", key: "xu" },
      { header: "F(XU)", key: "fxu" },
      { header: "XR", key: "xr" },
      { header: "F(XR)", key: "fxr" },
    ]
  },
  "false-position": {
    columns: [
      { header: "XL", key: "xl" },
      { header: "F(XL)", key: "fxl" },
      { header: "XU", key: "xu" },
      { header: "F(XU)", key: "fxu" },
      { header: "XR", key: "xr" },
      { header: "F(XR)", key: "fxr" },
    ]
  },
  "newton": {
    columns: [
      { header: "xᵢ", key: "xi" },
      { header: "F(xᵢ)", key: "fxi" },
      { header: "F'(xᵢ)", key: "dfxi" },
    ]
  },
  "secant": {
    columns: [
      { header: "Xᵢ₋₁", key: "x_prev" },
      { header: "F(Xᵢ₋₁)", key: "f_prev" },
      { header: "Xᵢ", key: "x_curr" },
      { header: "F(Xᵢ)", key: "f_curr" },
    ]
  },
  "fixed-point": {
    columns: [
      { header: "xᵢ", key: "xi" },
      { header: "g(xᵢ)", key: "xr" },
    ]
  }
};

export default function ResultTable({ data, method }) {
  if (!data || data.length === 0) return null;


  const config = METHOD_CONFIGS[method] || { 
    columns: [{ header: "XR", key: "xr" }] 
  };

  return (
    <div className="table-responsive">
      <table className="table-corp mt-4">
        <thead style={{ textAlign: 'center' }}>
          <tr>
            <th>#</th>
            {config.columns.map((col, idx) => (
              <th key={idx}>{col.header}</th>
            ))}
            <th>ERROR</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td>{row.i}</td>
              

              {config.columns.map((col, idx) => (
                <td key={idx}>
                  {typeof row[col.key] === 'number' 
                    ? row[col.key].toFixed(4) 
                    : row[col.key] ?? "—"}
                </td>
              ))}


              <td>
                {row.error != null 
                  ? (row.error * 100).toFixed(2) + "%" 
                  : "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
