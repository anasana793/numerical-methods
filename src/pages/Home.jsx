import MethodCard from "../components/MethodCard";

export default function Home() {
  const methods = ["bisection", "false-position", "newton", "secant", "fixed-point", "gauss", "lu", "gauss-jordan", "cramer"];

  return (
    <div className="corp-container text-center">
      <h2 className="text-extruded mb-5" style={{ fontSize: 'clamp(2rem, 8vw, 3.5rem)' }}>
       Numerical Methods Solver
      </h2>

      <div className="row g-4 justify-content-center">
        {methods.map((method) => (

          <div className="col-12 col-sm-6 col-lg-4" key={method}>
            <MethodCard method={method} />
          </div>
        ))}
      </div>
    </div>
  );
}
