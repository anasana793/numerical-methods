export default function MatrixTable({ matrix, isPdf }) {
  if (!matrix || !Array.isArray(matrix)) {
    return (
      <div style={{ 
        color: 'var(--c-text-muted)', 
        fontFamily: 'var(--font-mono)', 
        fontSize: '12px', 
        padding: '10px',
        border: '1px dashed var(--c-teal-highlight)',
        marginBottom: '20px' 
      }}>
        [!] MATRIX DATA UNAVAILABLE
      </div>
    );
  }

  // If isPdf is true, we render the table WITHOUT the overflow div
  if (isPdf) {
    return (
      <table className="table-corp mt-2 mb-4">
        <tbody style={{ fontSize: 'clamp(10px, 3vw, 14px)' }}>
          {matrix.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  {typeof cell === 'number' ? cell.toFixed(4) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  // Normal view for the app
  return (
    <div style={{ overflowX: 'auto', width: '100%' }}>
      <table className="table-corp mt-2 mb-4" style={{ minWidth: 'max-content' }}>
        <tbody style={{ fontSize: 'clamp(10px, 3vw, 14px)' }}>
          {matrix.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>
                  {typeof cell === 'number' ? cell.toFixed(4) : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
