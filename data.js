// Material data. Values are typical/nominal at ~20-25 °C unless noted.
// A property can be a number or a [min, max] range.
// Always verify against supplier datasheets before design decisions.
const CATEGORIES = [
  {
    id: "fluids",
    name: "Cooling Fluids",
    blurb: "Single-phase liquid coolants and dielectric fluids used in cold-plate loops and immersion cooling. Properties at ~25 °C.",
    columns: [
      { key: "rho", label: "Density", unit: "kg/m³" },
      { key: "cp", label: "Specific heat", unit: "J/(kg·K)" },
      { key: "k", label: "Thermal cond.", unit: "W/(m·K)", chart: true },
      { key: "mu", label: "Dyn. viscosity", unit: "mPa·s" },
      { key: "rhocp", label: "ρ·cp", unit: "MJ/(m³·K)", derived: true, chart: true },
      { key: "pr", label: "Prandtl no.", unit: "–", derived: true },
      { key: "range", label: "Freeze / boil", unit: "°C", text: true }
    ],
    items: [
      { name: "Water (DI)", type: "Water", rho: 997, cp: 4181, k: 0.607, mu: 0.89, range: "0 / 100", note: "Best thermal performance; conductive & corrosive if not treated." },
      { name: "EG/water 50/50 (vol.)", type: "Glycol", rho: 1065, cp: 3300, k: 0.40, mu: 3.9, range: "≈ −37 / 107", note: "Ethylene glycol; toxic. Good freeze protection." },
      { name: "PG25 (25% PG / water, vol.)", type: "Glycol", rho: 1012, cp: 3900, k: 0.49, mu: 2.5, range: "≈ −10 / 101", note: "Common in liquid-cooled servers (e.g. PG25 loops); approximate, varies by inhibitor package." },
      { name: "PG35 (35% PG / water, vol.)", type: "Glycol", rho: 1022, cp: 3800, k: 0.45, mu: 3.6, range: "≈ −16 / 102", note: "More freeze margin than PG25, with slightly worse heat transfer; approximate." },
      { name: "PG/water 50/50 (vol.)", type: "Glycol", rho: 1040, cp: 3600, k: 0.39, mu: 5.5, range: "≈ −33 / 106", note: "Propylene glycol; low toxicity, viscous when cold." },
      { name: "3M Novec 7100 (HFE-7100)", type: "Dielectric", rho: 1510, cp: 1183, k: 0.069, mu: 0.58, range: "−135 / 61", note: "Low-GWP dielectric; used in 2-phase & single-phase cooling." },
      { name: "3M Fluorinert FC-72", type: "Dielectric", rho: 1680, cp: 1100, k: 0.057, mu: 0.64, range: "−90 / 56", note: "Perfluorocarbon; high GWP, being phased out by 3M." },
      { name: "Mineral oil (transformer)", type: "Dielectric", rho: 850, cp: 1900, k: 0.13, mu: 20, range: "≈ −40 / >140", note: "Cheap immersion coolant; viscous. Values vary by grade." },
      { name: "Galinstan (Ga-In-Sn)", type: "Liquid metal", rho: 6440, cp: 296, k: 16.5, mu: 2.4, range: "−19 / >1300", note: "Very high k; attacks aluminum. Needs compatible loop materials." }
    ]
  },
  {
    id: "coldplate",
    name: "Cold Plate & Heat Sink Materials",
    blurb: "Structural/thermal metals and spreaders used for cold plates, heat sinks and lids. Properties at ~20–25 °C.",
    columns: [
      { key: "rho", label: "Density", unit: "kg/m³" },
      { key: "cp", label: "Specific heat", unit: "J/(kg·K)" },
      { key: "k", label: "Thermal cond.", unit: "W/(m·K)", chart: true },
      { key: "cte", label: "CTE", unit: "ppm/K" },
      { key: "alpha", label: "Diffusivity", unit: "mm²/s", derived: true },
      { key: "kd", label: "k / ρ (specific)", unit: "W·m²/(kg·K)", derived: true }
    ],
    items: [
      { name: "Copper C11000 (ETP)", type: "Metal", rho: 8960, cp: 385, k: 391, cte: 17, note: "Standard for high-performance cold plates; heavy; corrodes with some fluids." },
      { name: "Aluminum 6061-T6", type: "Metal", rho: 2700, cp: 896, k: 167, cte: 23.6, note: "Light, machinable, cheap; galvanic corrosion with copper in loops." },
      { name: "Aluminum 6063-T5", type: "Metal", rho: 2700, cp: 900, k: 200, cte: 23.4, note: "Common extrusion alloy for heat sinks." },
      { name: "Stainless steel 316L", type: "Metal", rho: 8000, cp: 500, k: 16.3, cte: 16, note: "Excellent corrosion resistance; poor conductivity." },
      { name: "Titanium Ti-6Al-4V", type: "Metal", rho: 4430, cp: 526, k: 6.7, cte: 8.6, note: "Strong, corrosion-proof; very low k." },
      { name: "Thermal pyrolytic graphite (TPG, in-plane)", type: "Spreader", rho: 2300, cp: 710, k: [1500, 1700], cte: -1, note: "Anisotropic: through-thickness k only ~10 W/m·K. Usually encapsulated." },
      { name: "Copper-Molybdenum 85/15", type: "Composite", rho: 9900, cp: 330, k: [160, 200], cte: [6.5, 7], note: "CTE-matched to ceramics/semiconductors." }
    ]
  },
  {
    id: "tim",
    name: "Thermal Interface Materials (TIM)",
    blurb: "Materials filling the microscopic gaps between die/lid/cold plate. Values are typical datasheet ranges for each class; effective performance depends heavily on bond-line thickness (BLT), pressure and contact resistance.",
    columns: [
      { key: "k", label: "Thermal cond.", unit: "W/(m·K)", chart: true },
      { key: "rho", label: "Density", unit: "kg/m³" },
      { key: "cp", label: "Specific heat", unit: "J/(kg·K)" },
      { key: "blt", label: "Typical BLT", unit: "µm", text: true },
      { key: "temp", label: "Op. temp", unit: "°C", text: true }
    ],
    items: [
      { name: "Silicone thermal grease", type: "Grease", k: [1, 5], rho: [2500, 3300], cp: null, blt: "20–50", temp: "−40 to 150", note: "Low BLT, cheap; may pump out / dry out over thermal cycling." },
      { name: "Phase-change pad (e.g. Honeywell PTM7950)", type: "Phase change", k: 8.5, rho: 2650, cp: null, blt: "25–50", temp: "−40 to 125", note: "Datasheet bulk k; softens above ~45 °C, resists pump-out." },
      { name: "Silicone gap pad", type: "Gap pad", k: [1, 8], rho: [2000, 3200], cp: [800, 1100], blt: "500–5000", temp: "−40 to 200", note: "Compliant, easy to assemble; higher thermal resistance than grease." },
      { name: "Thermal Grizzly Conductonaut", type: "Liquid metal", k: 73, rho: 6250, cp: null, blt: "20–50", temp: "10 to 140", note: "Datasheet k; Ga-In-Sn based, electrically conductive, attacks aluminum." },
      { name: "Coollaboratory Liquid Ultra", type: "Liquid metal", k: 38.4, rho: null, cp: null, blt: "20–50", temp: "to 200+", note: "Datasheet k; Ga-based, electrically conductive, not for aluminum." },
      { name: "EGaIn (eutectic Ga-In, 75.5/24.5 wt%)", type: "Liquid metal", k: 26.6, rho: 6250, cp: null, blt: "20–100", temp: "15.5 (melt) to >2000", note: "Literature k; forms an oxide skin; corrodes aluminum." },
      { name: "Galinstan (Ga-In-Sn)", type: "Liquid metal", k: 16.5, rho: 6440, cp: 296, blt: "20–100", temp: "−19 (melt) to >1300", note: "Handbook-type value; vendor TIMs claim higher k due to formulation." },
      { name: "Indium foil / solder", type: "Metal", k: 86, rho: 7310, cp: 233, blt: "50–250", temp: "to 157 (melt)", note: "Low-resistance metallic TIM; needs wetting surfaces." },
      { name: "Thermal epoxy / adhesive", type: "Adhesive", k: [1, 3], rho: [2200, 3000], cp: null, blt: "30–100", temp: "−40 to 150", note: "Bonds and conducts; not reworkable." },
      { name: "Graphite sheet (e.g. PGS, in-plane)", type: "Graphite", k: [700, 1950], rho: [850, 2100], cp: 850, blt: "10–100", temp: "−40 to 400", note: "Very anisotropic: through-plane k only ~15–20 W/m·K." }
    ]
  },
  {
    id: "ceramic",
    name: "Substrates, Ceramics & Semiconductors",
    blurb: "Die, substrate and insulator materials found in the heat path of power electronics and chips. Properties at ~25 °C.",
    columns: [
      { key: "rho", label: "Density", unit: "kg/m³" },
      { key: "cp", label: "Specific heat", unit: "J/(kg·K)" },
      { key: "k", label: "Thermal cond.", unit: "W/(m·K)", chart: true },
      { key: "cte", label: "CTE", unit: "ppm/K" },
      { key: "alpha", label: "Diffusivity", unit: "mm²/s", derived: true }
    ],
    items: [
      { name: "Silicon (Si)", type: "Semiconductor", rho: 2330, cp: 705, k: 148, cte: 2.6, note: "k drops with temperature (~100 W/m·K at 125 °C)." },
      { name: "Silicon carbide (SiC)", type: "Semiconductor", rho: 3210, cp: 690, k: [120, 370], cte: 4.0, note: "4H-SiC single crystal ~370 (c-axis ~390); sintered grades lower." },
      { name: "Aluminum nitride (AlN)", type: "Ceramic", rho: 3260, cp: 740, k: [170, 180], cte: 4.5, note: "High-k electrical insulator; DBC/AMB substrates." },
      { name: "Alumina (Al₂O₃, 96%)", type: "Ceramic", rho: 3750, cp: 775, k: [24, 28], cte: 7.1, note: "Cheap standard substrate." },
      { name: "Silicon nitride (Si₃N₄)", type: "Ceramic", rho: 3200, cp: 680, k: [60, 90], cte: 3.0, note: "Tough; used in AMB substrates for EV power modules." },
      { name: "Diamond (CVD, polycrystalline)", type: "Carbon", rho: 3510, cp: 509, k: [1000, 2200], cte: 1.0, note: "Highest k of bulk materials; expensive." }
    ]
  }
];
