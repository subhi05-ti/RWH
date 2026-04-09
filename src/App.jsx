import { useEffect, useMemo, useRef, useState } from "react";
import Chart from "chart.js/auto";

const ROUTES = {
  "/welcome": { topbar: false, label: "In progress", pct: 0, nav: "" },
  "/assessment/initial": { topbar: true, label: "In progress", pct: 0, nav: "assessment" },
  "/assessment/water": { topbar: true, label: "In progress", pct: 0, nav: "assessment" },
  "/assessment/rainfall": { topbar: true, label: "Location", pct: 33, nav: "assessment" },
  "/roof/upload": { topbar: true, label: "Roof Analysis", pct: 50, nav: "roof" },
  "/roof/analysis": { topbar: true, label: "Roof Analysis", pct: 50, nav: "roof" },
  "/assessment/harvest": { topbar: true, label: "Roof Analysis", pct: 50, nav: "roof" },
  "/assessment/feasibility": { topbar: true, label: "Recommendations", pct: 83, nav: "assessment" },
  "/assessment/recommendations": { topbar: true, label: "Recommendations", pct: 83, nav: "assessment" },
};

const journeySteps = [
  { title: "Step 1: Site Assessment", desc: "Enter project location and analyze rainfall and climate patterns." },
  { title: "Step 2: Roof Analysis", desc: "Upload roof photos so AI can estimate dimensions and collection points." },
  { title: "Step 3: Water Assessment", desc: "Estimate harvestable water based on roof, rainfall, and usage patterns." },
  { title: "Step 4: System Design", desc: "Get system recommendations based on budget, storage, and quality." },
  { title: "Step 5: Implementation Plan", desc: "Receive a practical rollout plan, timeline, and maintenance guide." },
  { title: "Premium Features", desc: "Unlock financial analysis, 3D visualization, and advanced monitoring." },
];

function Topbar({ route, navigate }) {
  const cfg = ROUTES[route] ?? ROUTES["/welcome"];
  if (!cfg.topbar) return null;
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand btn-link" onClick={() => navigate("/welcome")}>
          <div className="brand-icon">O</div>
          <div>
            <div className="brand-title">RWH Prototype</div>
            <div className="brand-sub">Smart India Hackathon</div>
          </div>
        </button>
        <nav className="topnav">
          <button className={cfg.nav === "" ? "btn-link active" : "btn-link"} onClick={() => navigate("/welcome")}>Dashboard</button>
          <button className={cfg.nav === "assessment" ? "btn-link active" : "btn-link"} onClick={() => navigate("/assessment/initial")}>Site Assessment</button>
          <button className="btn-link">Rainwater Guides</button>
          <button className={cfg.nav === "roof" ? "btn-link active" : "btn-link"} onClick={() => navigate("/roof/upload")}>Roof Analysis</button>
        </nav>
        <div className="progress">
          <span>{cfg.label}</span>
          <div className="bar"><div style={{ width: `${cfg.pct}%` }} /></div>
          <strong>{cfg.pct}%</strong>
        </div>
      </div>
    </header>
  );
}

function ChartsPanel() {
  const barRef = useRef(null);
  const lineRef = useRef(null);
  const pieRef = useRef(null);
  useEffect(() => {
    const bar = new Chart(barRef.current, {
      type: "bar",
      data: { labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], datasets: [{ data: [15,25,35,45,85,165,225,195,145,75,35,20], backgroundColor: "#2b7de9", borderRadius: 5 }] },
      options: { plugins: { legend: { display: false } } },
    });
    const line = new Chart(lineRef.current, {
      type: "line",
      data: { labels: ["2019","2020","2021","2022","2023","2024"], datasets: [{ data: [900,930,860,1000,920,950], borderColor: "#2b7de9", tension: 0.35 }] },
      options: { plugins: { legend: { display: false } } },
    });
    const pie = new Chart(pieRef.current, {
      type: "pie",
      data: { labels: ["Monsoon 65%","Post-Monsoon 20%","Winter 8%","Summer 7%"], datasets: [{ data: [65,20,8,7], backgroundColor: ["#2b7de9","#4ade80","#f59e0b","#ef4444"] }] },
      options: { plugins: { legend: { position: "bottom" } } },
    });
    return () => {
      bar.destroy();
      line.destroy();
      pie.destroy();
    };
  }, []);
  return (
    <div className="grid">
      <div className="card"><h3>Monthly Rainfall Distribution</h3><canvas ref={barRef} /></div>
      <div className="card"><h3>6-Year Rainfall Trend</h3><canvas ref={lineRef} /></div>
      <div className="card"><h3>Seasonal Distribution</h3><canvas ref={pieRef} /></div>
      <div className="card">
        <h3>Harvest Potential Assessment</h3>
        <p className="badge">Overall Potential: High</p>
        <ul>
          <li>Monsoon Season (Jun-Sep): Excellent</li>
          <li>Post-Monsoon (Oct-Nov): Good</li>
          <li>Winter (Dec-Feb): Low</li>
          <li>Summer (Mar-May): Moderate</li>
        </ul>
      </div>
    </div>
  );
}

function App() {
  const [route, setRoute] = useState("/welcome");
  const [openJourney, setOpenJourney] = useState(true);
  const [journeyIndex, setJourneyIndex] = useState(0);
  const [uses, setUses] = useState([]);
  const [selectedReco, setSelectedReco] = useState(1);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && ROUTES[hash]) setRoute(hash);
  }, []);

  const toggleUse = (v) => setUses((prev) => (prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]));
  const journey = useMemo(() => journeySteps[journeyIndex], [journeyIndex]);
  const navigate = (next) => {
    setRoute(next);
    window.location.hash = next;
  };

  return (
    <div>
      <Topbar route={route} navigate={navigate} />
      {route === "/welcome" && (
        <section className="welcome">
          <div className="welcome-card">
            <img src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80" alt="House" />
            <h1>Welcome to AquaHarvest</h1>
            <p>Assess your property's rainwater harvesting potential with ease.</p>
            <button className="btn primary" onClick={() => navigate("/assessment/initial")}>Start New Assessment</button>
          </div>
        </section>
      )}

      {route === "/assessment/initial" && (
        <section className="page">
          <div className="panel narrow">
            <h2>Initial Assessment</h2>
            <label>Project Name<input defaultValue="My Home Project" /></label>
            <label>Location<input placeholder="Current Location (GPS)" /></label>
            <div className="row">
              <button className="btn" onClick={() => navigate("/welcome")}>Back</button>
              <button className="btn primary" onClick={() => navigate("/assessment/water")}>Proceed</button>
            </div>
          </div>
        </section>
      )}

      {route === "/assessment/water" && (
        <section className="page">
          <div className="panel narrow">
            <h2>Water Assessment</h2>
            <div className="pills">
              {["Irrigation","Toilet flushing","Laundry","Drinking & cooking","Cleaning","Garden","Car wash","Other"].map((x) => (
                <button key={x} className={`pill ${uses.includes(x) ? "on" : ""}`} onClick={() => toggleUse(x)}>{x}</button>
              ))}
            </div>
            <label>Typical monthly water use<input placeholder="e.g., 8,000 liters" /></label>
            <div className="two">
              <label>Number of Residents<input placeholder="e.g., 4" /></label>
              <label>Roof Type<select><option>Flat concrete</option><option>Tiles</option><option>Metal sheet</option></select></label>
            </div>
            <div className="row">
              <button className="btn" onClick={() => navigate("/assessment/initial")}>Back</button>
              <button className="btn primary" onClick={() => navigate("/assessment/rainfall")}>Proceed to Rainfall Analysis</button>
            </div>
          </div>
        </section>
      )}

      {route === "/assessment/rainfall" && <section className="page"><ChartsPanel /><div className="row"><button className="btn" onClick={() => navigate("/assessment/water")}>Back</button><button className="btn primary" onClick={() => navigate("/roof/upload")}>Proceed to Rooftop Analysis</button></div></section>}
      {route === "/roof/upload" && <section className="page"><div className="panel narrow center"><h2>Upload Photos</h2><p>Upload clear photos of your rooftop for analysis.</p><div className="uploadBox">Take 3-5 photos from different angles</div><div className="row"><button className="btn" onClick={() => navigate("/assessment/rainfall")}>Back</button><button className="btn primary" onClick={() => navigate("/roof/analysis")}>Continue</button></div></div></section>}
      {route === "/roof/analysis" && <section className="page"><div className="panel"><h2>Analysis Complete!</h2><div className="stats"><div><h3>1,484 ft²</h3><span>Total Roof Area</span></div><div><h3>1,989 ft²</h3><span>Usable Area</span></div></div><div className="row"><button className="btn" onClick={() => navigate("/roof/upload")}>Back</button><button className="btn primary" onClick={() => navigate("/assessment/harvest")}>Proceed</button></div></div></section>}
      {route === "/assessment/harvest" && <section className="page"><div className="panel narrow"><h2>Harvestable Volume (demo)</h2><p>Estimated Harvestable Volume: <strong>88,236 L/year</strong></p><div className="row"><button className="btn" onClick={() => navigate("/roof/analysis")}>Back</button><button className="btn primary" onClick={() => navigate("/assessment/feasibility")}>Proceed to Feasibility & Design</button></div></div></section>}

      {route === "/assessment/feasibility" && (
        <section className="page">
          <div className="panel">
            <h2>Step 4: Feasibility & Design</h2>
            <div className="cards3">
              <article className="mini-card"><h3>EcoSaver Basic</h3><p>Storage: 5,000L</p><ul><li>Basic filtration system</li><li>2-year warranty</li></ul></article>
              <article className="mini-card recommended"><h3>AquaHarvest Pro</h3><p>Storage: 15,000L</p><ul><li>Advanced filtration</li><li>5-year warranty</li></ul></article>
              <article className="mini-card"><h3>HydroMax Elite</h3><p>Storage: 25,000L</p><ul><li>AI-powered management</li><li>10-year warranty</li></ul></article>
            </div>
            <div className="row"><button className="btn" onClick={() => navigate("/assessment/harvest")}>Back</button><button className="btn primary" onClick={() => navigate("/assessment/recommendations")}>Proceed to Recommendations</button></div>
          </div>
        </section>
      )}

      {route === "/assessment/recommendations" && (
        <section className="page">
          <div className="panel">
            <h2>Recommended Recharge Structure Sizes (demo)</h2>
            <div className="cards3">
              {[{ s: "18,000", y: "4.7 years" }, { s: "32,000", y: "7.0 years" }, { s: "45,000", y: "10.0 years" }].map((x, i) => (
                <article key={x.s} className={`mini-card ${selectedReco === i ? "recommended" : ""}`}>
                  <h3>Annual Savings</h3><p className="money">₹{x.s}/year</p><p>Payback {x.y}</p>
                  <button className="btn" onClick={() => setSelectedReco(i)}>Select This System</button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {openJourney && (
        <div className="overlay" onClick={() => setOpenJourney(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modalHead"><h3>RWH Journey Guide</h3><span>{journeyIndex + 1} of 6</span></div>
            <div className="line"><div style={{ width: `${((journeyIndex + 1) / 6) * 100}%` }} /></div>
            <div className="modalBody"><h2>{journey.title}</h2><p>{journey.desc}</p></div>
            <div className="row">
              <button className="btn" onClick={() => setOpenJourney(false)}>Skip Tutorial</button>
              <button className="btn" disabled={journeyIndex === 0} onClick={() => setJourneyIndex((x) => x - 1)}>Prev</button>
              {journeyIndex < 5 ? <button className="btn primary" onClick={() => setJourneyIndex((x) => x + 1)}>Next</button> : <button className="btn primary" onClick={() => { setOpenJourney(false); navigate("/assessment/initial"); }}>Start Assessment</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
