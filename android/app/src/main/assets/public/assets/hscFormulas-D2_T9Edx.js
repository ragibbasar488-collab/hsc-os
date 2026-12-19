// src/data/hscFormulas.ts
var HSC_FORMULAS = [
	{
		id: "phy-vec-resultant",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 2: Vector",
		title: "Parallelogram Law of Vector Addition",
		banglaTitle: "ভেক্টর যোগের সামান্তরিক সূত্র",
		formula: "R = sqrt(P^2 + Q^2 + 2PQ cos(alpha)),  tan(theta) = (Q sin(alpha)) / (P + Q cos(alpha))",
		variables: "P, Q = magnitudes of two vectors; alpha = angle between P and Q; theta = angle of resultant R with P.",
		siUnit: "Same unit as component vectors (m, N, m/s)",
		boardTip: "For river-boat crossing problems (shortest path vs shortest time), check whether v cos(theta) balances river current u."
	},
	{
		id: "phy-proj-range",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 3: Dynamics",
		title: "Projectile Range & Maximum Height",
		banglaTitle: "প্রাসের পাল্লা ও সর্বোচ্চ উচ্চতা",
		formula: "H = (v0^2 sin^2(theta)) / (2g),   R = (v0^2 sin(2*theta)) / g,   T = (2 v0 sin(theta)) / g",
		variables: "v0 = initial projection velocity, theta = angle above horizontal, g = 9.8 m/s^2, T = time of flight.",
		siUnit: "H, R in meters (m); T in seconds (s)",
		boardTip: "Maximum horizontal range occurs at theta = 45 deg; equal ranges occur for complementary angles theta and (90 - theta)."
	},
	{
		id: "phy-rot-inertia",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 4: Newtonian Mechanics",
		title: "Torque, Angular Momentum & Rotational Kinetic Energy",
		banglaTitle: "টর্ক, কৌণিক ভরবেগ ও ঘূর্ণন গতিশক্তি",
		formula: "tau = I * alpha = r x F,   L = I * omega,   Ek = (1/2) I omega^2",
		variables: "I = moment of inertia (sum m*r^2), alpha = angular acceleration, omega = angular velocity.",
		siUnit: "tau: N·m | I: kg·m^2 | L: kg·m^2/s",
		boardTip: "Always specify axis of rotation before applying Parallel Axis Theorem (I = Ig + M*d^2)."
	},
	{
		id: "phy-work-energy",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 5: Work, Energy & Power",
		title: "Work-Energy Theorem & Power",
		banglaTitle: "কাজ-শক্তি উপপাদ্য ও ক্ষমতা",
		formula: "W = F * s * cos(theta) = Delta Ek = (1/2)m(v^2 - u^2),   P = dW/dt = F * v * cos(theta)",
		variables: "F = constant force, s = displacement, m = mass, v = final speed, u = initial speed, P = power.",
		siUnit: "Work/Energy: Joule (J) | Power: Watt (W)",
		boardTip: "For variable spring force F = kx, use elastic potential energy U = (1/2)kx^2 in conservation of mechanical energy."
	},
	{
		id: "phy-grav-escape",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 6: Gravitation & Gravity",
		title: "Escape Velocity & Orbital Speed",
		banglaTitle: "মুক্তিবেগ ও উপগ্রহের কক্ষীয় বেগ",
		formula: "ve = sqrt(2GM / R) = sqrt(2gR) ~ 11.2 km/s,   vo = sqrt(GM / (R + h))",
		variables: "G = 6.674e-11 N·m^2/kg^2, M = Earth mass, R = Earth radius (~6.4e6 m), h = orbital altitude.",
		siUnit: "Velocity in m/s or km/s",
		boardTip: "Notice ve = sqrt(2) * vo near the planetary surface; escape speed does NOT depend on the projectile mass."
	},
	{
		id: "phy-shm-pendulum",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 8: Periodic Motion",
		title: "Simple Harmonic Motion & Simple Pendulum",
		banglaTitle: "সরল ছন্দিত স্পন্দন ও সরল দোলক",
		formula: "a = -omega^2 x,   T = 2*pi*sqrt(L / g) (pendulum),   T = 2*pi*sqrt(m / k) (spring)",
		variables: "omega = 2*pi/T = angular frequency, x = displacement from equilibrium, L = effective length.",
		siUnit: "T in seconds (s); omega in rad/s",
		boardTip: "For a seconds pendulum, T = 2 s so half-swing is 1 s. Watch out for pendulum clock slow/fast percentage shifts with Delta g or Delta L."
	},
	{
		id: "phy-gas-ideal",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 10: Ideal Gas & Kinetic Theory",
		title: "Ideal Gas Law & RMS Speed",
		banglaTitle: "আদর্শ গ্যাস সমীকরণ ও মূল গড় বর্গবেগ",
		formula: "PV = nRT,   Crms = sqrt(3RT / M) = sqrt(3P / rho),   Ek_avg = (3/2) kB T",
		variables: "P = pressure (Pa), V = volume (m^3), n = moles, R = 8.314 J/(mol·K), T = Kelvin temp, M = molar mass (kg/mol).",
		siUnit: "Crms in m/s; R = 8.314 J·mol^-1·K^-1",
		boardTip: "Convert Celsius to Kelvin (K = C + 273) and molar mass M from g/mol to kg/mol (e.g., O2 = 0.032 kg/mol) before taking sqrt."
	},
	{
		id: "phy2-thermo-carnot",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 1: Thermodynamics",
		title: "First Law, Carnot Efficiency & Entropy",
		banglaTitle: "তাপগতিবিদ্যার ১ম সূত্র, কার্নো কর্মদক্ষতা ও এন্ট্রপি",
		formula: "dQ = dU + dW = dU + P dV,   eta = (1 - T2/T1) x 100%,   Delta S = int(dQ / T)",
		variables: "T1 = source Kelvin temp, T2 = sink Kelvin temp, dQ = heat absorbed, dU = internal energy change.",
		siUnit: "dQ, dU, dW: Joule (J) | Delta S: J/K",
		boardTip: "In adiabatic expansion, dQ = 0 and P*V^gamma = constant; in isothermal process, dU = 0 so W = nRT ln(V2/V1)."
	},
	{
		id: "phy2-elec-gauss",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 2: Static Electricity",
		title: "Coulomb Force, Electric Potential & Capacitance",
		banglaTitle: "কুলম্বের সূত্র, তড়িৎ বিভব ও ধারকত্ব",
		formula: "F = (1/(4*pi*eps0)) * (q1*q2 / r^2),   V = k*q / r,   C = Q / V = (eps0 * A) / d,   U = (1/2)CV^2",
		variables: "eps0 = 8.854e-12 C^2/(N·m^2), k = 9e9 N·m^2/C^2, A = plate area, d = separation.",
		siUnit: "V: Volt (V) | C: Farad (F) | U: Joule (J)",
		boardTip: "In series capacitors 1/Cs = sum(1/Ci) with equal charge Q; in parallel Cp = sum(Ci) with equal voltage V."
	},
	{
		id: "phy2-curr-kirchhoff",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 3: Current Electricity",
		title: "Ohm Law, Wheatstone Bridge & Joule Heating",
		banglaTitle: "ওহমের সূত্র, হুইটস্টোন ব্রিজ ও জুলের তাপীয় সূত্র",
		formula: "E = I(R + r),   P/Q = R/S (balanced bridge),   H = I^2 R t = (V^2/R) t",
		variables: "E = EMF, r = internal resistance, P,Q,R,S = bridge arm resistances, H = heat dissipated.",
		siUnit: "R: Ohm | I: Ampere | H: Joule",
		boardTip: "Always check whether galvanometer current Ig = 0 using P/Q = R/S before simplifying resistor networks."
	},
	{
		id: "phy2-optics-ydse",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 7: Physical Optics",
		title: "Young Double-Slit Interference Fringe Width",
		banglaTitle: "ইয়ং-এর দ্বি-চিড় পরীক্ষার ডোরা প্রস্থ",
		formula: "beta = (lambda * D) / (2 * a)   [or delta_y = (lambda * D) / a]",
		variables: "lambda = wavelength (m), D = slit-to-screen distance (m), a = slit separation.",
		siUnit: "beta in meters (m) or mm",
		boardTip: "Note NCTB notation: if slit separation is written as 2a, fringe width between consecutive bright/dark fringes is (lambda*D)/(2a). Read the problem symbol carefully."
	},
	{
		id: "phy2-modern-radio",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 8 & 9: Modern Physics & Nuclear",
		title: "Photoelectric Equation & Radioactive Decay Law",
		banglaTitle: "আলোক-তড়িৎ সমীকরণ ও তেজস্ক্রিয় ক্ষয় সূত্র",
		formula: "h*f = phi0 + (1/2) m v_max^2,   N = N0 * e^(-lambda * t),   T_(1/2) = ln(2) / lambda ~ 0.693 / lambda",
		variables: "h = 6.626e-34 J·s, phi0 = work function, lambda = decay constant, T_(1/2) = half-life.",
		siUnit: "Energy: J or eV (1 eV = 1.602e-19 J) | T_(1/2): s/day/yr",
		boardTip: "Convert eV to Joules before dividing by h, and note mean life tau = 1/lambda = 1.44 * T_(1/2)."
	},
	{
		id: "phy-surface-capillary",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 7: Structural Properties of Matter",
		title: "Young Modulus, Poisson Ratio & Capillary Rise",
		banglaTitle: "ইয়ং গুণাঙ্ক, পয়সনের অনুপাত ও কৈশিক নলে আরোহণ",
		formula: "Y = (F * L) / (A * l),   sigma = (-Delta r / r) / (Delta L / L),   h = (2 T cos theta) / (r * rho * g)",
		variables: "F = stretching force, A = pi*r^2, l = elongation, T = surface tension (N/m), theta = angle of contact.",
		siUnit: "Y: N/m^2 (Pa) | T: N/m | sigma dimensionless",
		boardTip: "Theoretical Poisson ratio sigma lies between -1 and 0.5 (for metals typically 0.2 to 0.4). For clean water-glass, theta ~ 0 deg."
	},
	{
		id: "phy-fluid-stokes",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 7: Viscosity & Fluid Mechanics",
		title: "Stokes Law & Terminal Velocity of Falling Sphere",
		banglaTitle: "স্টোকসের সূত্র ও প্রান্তীয় বেগ",
		formula: "F_v = 6 * pi * eta * r * v,   v_t = (2 * r^2 * (rho - rho_f) * g) / (9 * eta)",
		variables: "eta = coefficient of viscosity (Pa·s), r = sphere radius, rho = solid density, rho_f = fluid density.",
		siUnit: "eta: N·s/m^2 (Pa·s) | v_t: m/s",
		boardTip: "Terminal velocity scales with r^2: doubling a raindrop radius multiplies its terminal speed by 4 times."
	},
	{
		id: "phy-wave-doppler",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 9: Waves & Sound Intensity",
		title: "Standing Wave, Sound Intensity Level (dB) & Beats",
		banglaTitle: "শব্দের তীব্রতা লেভেল (dB), বীট ও ডপলার ক্রিয়া",
		formula: "beta = 10 log10(I / I0) dB,   f_beat = |f1 - f2|,   f' = f * (v +- v_o) / (v -+ v_s)",
		variables: "I0 = 10^-12 W/m^2 (threshold of hearing), v = speed of sound (~332-343 m/s), v_o = observer speed, v_s = source speed.",
		siUnit: "beta: Decibel (dB) | f: Hz",
		boardTip: "Filing/waxing a tuning fork: loading wax decreases frequency, while light filing increases frequency. Use this to identify f1 vs f2!"
	},
	{
		id: "phy2-mag-shunt",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 3 & 4: Galvanometer Shunt, Biot-Savart & Lorentz Force",
		title: "Shunt Resistance, Multiplier & Magnetic Lorentz Force",
		banglaTitle: "শান্ট রোধ, মাল্টিপ্লায়ার ও চৌম্বক লরেঞ্জ বল",
		formula: "S = (I_g * G) / (I - I_g),   R_m = (V / I_g) - G,   F = q(E + v x B) = qvB sin(theta) + qE",
		variables: "G = galvanometer resistance, I_g = full-scale deflection current, S = parallel shunt to make ammeter, R_m = series multiplier for voltmeter.",
		siUnit: "S, R_m: Ohm | B: Tesla (T) | F: Newton (N)",
		boardTip: "Remember: Shunt goes in PARALLEL with small R to expand ammeter range; Multiplier goes in SERIES with large R for voltmeter."
	},
	{
		id: "phy2-emi-ac",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 5 & 6: Electromagnetic Induction & AC",
		title: "Faraday EM Induction, Transformer & AC RMS Values",
		banglaTitle: "তড়িৎচুম্বকীয় আবেশ, ট্রান্সফরমার ও AC মূল গড় বর্গ মান",
		formula: "e = -N * dPhi/dt = -L * dI/dt,   Vp/Vs = Np/Ns = Is/Ip,   I_rms = I0 / sqrt(2) ~ 0.707 I0",
		variables: "Phi = B*A*cos(theta) = magnetic flux (Wb), L = self-inductance (Henry), Np/Ns = coil turns.",
		siUnit: "Phi: Weber (Wb) | L: Henry (H) | Reactance X_L = 2*pi*f*L",
		boardTip: "Ideal transformer steps UP voltage by stepping DOWN current (Np/Ns = Is/Ip) so input power equals output power."
	},
	{
		id: "phy2-geom-optics",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 6: Geometrical Optics",
		title: "Lensmaker Equation, Lens Power & Prism Minimum Deviation",
		banglaTitle: "লেন্স নির্মাতার সমীকরণ, ক্ষমতা ও প্রিজমের ন্যূনতম বিচ্যুতি",
		formula: "1/f = (mu - 1)(1/R1 - 1/R2),   P = 1/f(m),   mu = sin((A + delta_m)/2) / sin(A/2)",
		variables: "mu = refractive index, R1/R2 = radii of curvature, A = prism refracting angle, delta_m = angle of minimum deviation.",
		siUnit: "f: m | Lens Power P: Dioptre (D = m^-1)",
		boardTip: "If submerged in water (mu_w = 1.33), use relative index mu_rel = mu_glass / mu_water; glass focal length increases ~4x in water."
	},
	{
		id: "phy2-semi-transistor",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 10: Semiconductor & Electronics",
		title: "BJT Transistor Current Gain Alpha, Beta & CE Amplification",
		banglaTitle: "ট্রানজিস্টরের প্রবাহ বিবর্ধন গুণক (Alpha, Beta)",
		formula: "I_E = I_B + I_C,   alpha = I_C / I_E,   beta = I_C / I_B = alpha / (1 - alpha)",
		variables: "I_E = emitter current, I_B = base current (uA), I_C = collector current (mA).",
		siUnit: "Current in mA or uA; alpha (<1) & beta (20-300) dimensionless",
		boardTip: "Always convert microampere base current I_B (10^-6 A) and milliampere collector current I_C (10^-3 A) to the same unit first."
	},
	{
		id: "chem-bohr-rydberg",
		stream: "Science",
		subject: "Chemistry 1st Paper",
		chapter: "Ch 2: Qualitative Chemistry",
		title: "Rydberg Hydrogen Spectrum Equation",
		banglaTitle: "হাইড্রোজেন বর্ণালির রিডবার্গ সমীকরণ",
		formula: "1 / lambda = R_H * Z^2 * (1 / n1^2 - 1 / n2^2),   E = h*c / lambda",
		variables: "R_H = 1.09678e7 m^-1 (109678 cm^-1), n1 < n2 (Lyman n1=1, Balmer n1=2, Paschen n1=3).",
		siUnit: "lambda in meters (m) or nm (1 nm = 1e-9 m)",
		boardTip: "Balmer series lines (n2 = 3,4,5,6 -> n1 = 2) fall in the visible spectrum (380-750 nm)."
	},
	{
		id: "chem-kp-kc",
		stream: "Science",
		subject: "Chemistry 1st Paper",
		chapter: "Ch 4: Chemical Changes",
		title: "Kp & Kc Relationship and Buffer pH",
		banglaTitle: "Kp-Kc সম্পর্ক ও বাফার দ্রবণের pH",
		formula: "Kp = Kc * (RT)^(Delta n),   pH = pKa + log10([Salt] / [Acid])",
		variables: "Delta n = moles gaseous products - reactants; R = 0.0821 L·atm/(mol·K) when P in atm.",
		siUnit: "pH dimensionless; Kp in (atm)^(Delta n)",
		boardTip: "Always use R = 0.0821 when concentration Kc is in mol/L and Kp is in atm."
	},
	{
		id: "chem2-ideal-real",
		stream: "Science",
		subject: "Chemistry 2nd Paper",
		chapter: "Ch 1: Environmental Chemistry",
		title: "Van der Waals Real Gas & Dalton Partial Pressure",
		banglaTitle: "ভ্যান ডার ওয়ালস বাস্তব গ্যাস ও ডাল্টনের আংশিক চাপ",
		formula: "(P + a*n^2 / V^2)(V - n*b) = nRT,   P_i = X_i * P_total",
		variables: "a = intermolecular attraction constant, b = excluded volume constant, X_i = mole fraction.",
		siUnit: "a: atm·L^2/mol^2 | b: L/mol",
		boardTip: "Higher \"a\" means gas liquefies easily (stronger intermolecular forces); compressibility factor Z = PV/(nRT) = 1 for ideal gas."
	},
	{
		id: "chem2-faraday",
		stream: "Science",
		subject: "Chemistry 2nd Paper",
		chapter: "Ch 4: Electrochemistry",
		title: "Faraday Laws & Nernst Cell EMF",
		banglaTitle: "ফ্যারাডের তড়িৎ বিশ্লেষণ ও নার্নস্ট সমীকরণ",
		formula: "W = (M * I * t) / (n * F),   E_cell = E0_cell - (0.0591 / n) log10(Q) at 25 deg C",
		variables: "F = 96500 C/mol, n = electrons transferred per ion/reaction, M = molar mass, I = current (A), t = time (s).",
		siUnit: "W in grams (g); E_cell in Volts (V)",
		boardTip: "For Cu2+ + 2e- -> Cu, n = 2; for Al3+, n = 3. Convert minutes/hours to seconds first."
	},
	{
		id: "chem-ksp-ionic",
		stream: "Science",
		subject: "Chemistry 1st Paper",
		chapter: "Ch 2: Qualitative Chemistry",
		title: "Solubility Product (Ksp) & Common-Ion Precipitation",
		banglaTitle: "দ্রাব্যতা গুণফল (Ksp) ও অধঃক্ষেপ শর্ত",
		formula: "AxBy <-> xA^(y+) + yB^(x-) => Ksp = (xS)^x (yS)^y,   Kip > Ksp => Precipitation occurs",
		variables: "S = molar solubility (mol/L), Kip = ionic product in mixed solution.",
		siUnit: "S: mol/L (M) | Ksp: (mol/L)^(x+y)",
		boardTip: "For CaF2 (1:2 salt), Ksp = 4S^3; for Al(OH)3 (1:3), Ksp = 27S^4. Always halve concentrations when equal volumes of two solutions mix!"
	},
	{
		id: "chem-thermo-arrhenius",
		stream: "Science",
		subject: "Chemistry 1st Paper",
		chapter: "Ch 4: Chemical Kinetics & Energetics",
		title: "Arrhenius Activation Energy, Rate Constant & Heat of Reaction",
		banglaTitle: "আরহেনিয়াস সক্রিয়ণ শক্তি ও বিক্রিয়া তাপ",
		formula: "ln(k2 / k1) = (Ea / R) * (1/T1 - 1/T2),   Delta H = sum(BE_reactants) - sum(BE_products)",
		variables: "Ea = activation energy (J/mol), R = 8.314 J/(mol·K), BE = average bond enthalpy.",
		siUnit: "Ea, Delta H: kJ/mol | T: Kelvin (K)",
		boardTip: "Use R = 8.314 J/(mol·K) and convert final Ea to kJ/mol by dividing by 1000."
	},
	{
		id: "chem2-titration-redox",
		stream: "Science",
		subject: "Chemistry 2nd Paper",
		chapter: "Ch 3: Quantitative Chemistry",
		title: "Redox Titration Equivalence & ppm Concentration",
		banglaTitle: "জারণ-বিজারণ টাইট্রেশন ও ppm ঘনমাত্রা",
		formula: "e1 * V1 * S1 = e2 * V2 * S2   [e.g., 2 KMnO4 = 10 FeSO4],   ppm = C(mol/L) * M(g/mol) * 1000",
		variables: "e1, e2 = mole factors/electrons exchanged per formula unit (KMnO4: 5e-, K2Cr2O7: 6e-, Fe2+: 1e-, C2O4^2-: 2e-).",
		siUnit: "S: Molar (M) | ppm: mg/L",
		boardTip: "Standard shortcut: 1 mole KMnO4 oxidizes 5 moles FeSO4 OR 2.5 moles H2C2O4 in acidic medium."
	},
	{
		id: "chem2-colligative-osmotic",
		stream: "Science",
		subject: "Chemistry 2nd Paper",
		chapter: "Ch 1 & 3: Solution Properties",
		title: "Raoult Law, Boiling Point Elevation & Osmotic Pressure",
		banglaTitle: "রাউল্টের সূত্র, স্ফুটনাঙ্ক উন্নয়ন ও অভিস্রবণ চাপ",
		formula: "Delta Tb = i * Kb * m,   Pi = i * C * R * T,   (P0 - P)/P0 = X_solute",
		variables: "m = molality (mol/kg solvent), C = molarity (mol/L), i = van 't Hoff factor (~2 for NaCl, 1 for glucose).",
		siUnit: "Pi: atm (with R = 0.0821 L·atm/(mol·K)) | m: mol/kg",
		boardTip: "Check non-electrolytes (sugar/urea: i=1) vs strong electrolytes (BaCl2: i=3) in MCQs."
	},
	{
		id: "math-line-circle",
		stream: "Science",
		subject: "Higher Math 1st Paper",
		chapter: "Ch 3 & 4: Straight Line & Circle",
		title: "Perpendicular Distance & Circle Tangent Length",
		banglaTitle: "লম্ব দূরত্ব ও বৃত্তের স্পর্শকের দৈর্ঘ্য",
		formula: "d = |ax1 + by1 + c| / sqrt(a^2 + b^2),   Center = (-g, -f), r = sqrt(g^2 + f^2 - c)",
		variables: "Circle eq: x^2 + y^2 + 2gx + 2fy + c = 0; line ax + by + c = 0.",
		siUnit: "Coordinate units",
		boardTip: "A line touches a circle if perpendicular distance from center (-g, -f) equals radius r."
	},
	{
		id: "math-calculus-diff-int",
		stream: "Science",
		subject: "Higher Math 1st Paper",
		chapter: "Ch 9 & 10: Calculus",
		title: "Fundamental Derivatives, Chain Rule & Integration by Parts",
		banglaTitle: "অন্তরীকরণ ও অংশায়ন সমাকলন সূত্র",
		formula: "d/dx(u*v) = u*v' + v*u',   int(u dv) = u*v - int(v du) [LIATE],   int_a^b f(x)dx = F(b) - F(a)",
		variables: "u, v differentiable functions of x; LIATE = Log, Inverse trig, Algebraic, Trig, Exponential.",
		siUnit: "Dimensionless / square units for area",
		boardTip: "Check domain limits before substituting definite integral boundaries, especially in trigonometric substitution x = a sin(theta)."
	},
	{
		id: "math2-complex-de-moivre",
		stream: "Science",
		subject: "Higher Math 2nd Paper",
		chapter: "Ch 3: Complex Numbers",
		title: "Modulus, Argument & De Moivre Theorem",
		banglaTitle: "জটিল সংখ্যার মডুলাস, আর্গুমেন্ট ও ডি ময়ভারের উপপাদ্য",
		formula: "z = x + iy = r(cos theta + i sin theta),   |z| = sqrt(x^2 + y^2),   [r(cos theta + i sin theta)]^n = r^n(cos n*theta + i sin n*theta)",
		variables: "x = real part, y = imaginary part, r = modulus, theta = principal argument (-pi < theta <= pi).",
		siUnit: "theta in radians",
		boardTip: "Always identify the quadrant of (x, y) before finding principal argument: 2nd quad = pi - alpha, 3rd quad = -(pi - alpha)."
	},
	{
		id: "math2-conics",
		stream: "Science",
		subject: "Higher Math 2nd Paper",
		chapter: "Ch 6: Conics",
		title: "Parabola, Ellipse & Hyperbola Standard Equations",
		banglaTitle: "পরাবৃত্ত, উপবৃত্ত ও অধিবৃত্তের প্রমিত সমীকরণ",
		formula: "Parabola: y^2 = 4ax (e=1) | Ellipse: x^2/a^2 + y^2/b^2 = 1 (e = sqrt(1 - b^2/a^2)) | Hyperbola: x^2/a^2 - y^2/b^2 = 1 (e > 1)",
		variables: "e = eccentricity, foci of ellipse at (+-ae, 0), latus rectum = 2b^2/a (for a > b).",
		siUnit: "Coordinate geometry units",
		boardTip: "For ellipse x^2/a^2 + y^2/b^2 = 1, check whether a > b (major axis along x) or b > a (major axis along y)!"
	},
	{
		id: "math-matrix-det",
		stream: "Science",
		subject: "Higher Math 1st Paper",
		chapter: "Ch 1 & 3: Matrices, Determinants & Triangle Area",
		title: "2x2 Matrix Inverse & Coordinate Triangle Area",
		banglaTitle: "ম্যাট্রিক্সের বিপরীত ও ত্রিভুজের ক্ষেত্রফল নির্ণায়ক",
		formula: "A^-1 = (1 / det(A)) * [[d, -b], [-c, a]],   Area = (1/2) |x1(y2-y3) + x2(y3-y1) + x3(y1-y2)|",
		variables: "For A = [[a, b], [c, d]], det(A) = ad - bc != 0 for invertibility (non-singular).",
		siUnit: "Square units for triangle area",
		boardTip: "Three points are collinear if determinant Area = 0. Also det(kA) = k^n * det(A) for n x n matrix A."
	},
	{
		id: "math-trig-compound",
		stream: "Science",
		subject: "Higher Math 1st Paper",
		chapter: "Ch 6 & 7: Trigonometric Ratios & Triangles",
		title: "Sine Rule, Cosine Rule & Double-Angle Identities",
		banglaTitle: "সাইন-কোসাইন সূত্র ও গুণিতক কোণ অভেদ",
		formula: "a/sinA = b/sinB = c/sinC = 2R,   a^2 = b^2 + c^2 - 2bc cosA,   cos(2x) = cos^2x - sin^2x = 1 - 2sin^2x",
		variables: "a, b, c = triangle side lengths; R = circumradius; A, B, C = opposite vertex angles.",
		siUnit: "Length units & Radians / Degrees",
		boardTip: "Use 1 - cos(2x) = 2 sin^2(x) and 1 + cos(2x) = 2 cos^2(x) constantly in limits and integration!"
	},
	{
		id: "math2-perm-binomial",
		stream: "Science",
		subject: "Higher Math 2nd Paper",
		chapter: "Ch 5: Permutations, Combinations & Binomial Theorem",
		title: "nPr, nCr Properties & General Binomial Term",
		banglaTitle: "বিন্যাস, সমাবেশ ও দ্বিপদী বিস্তৃতির সাধারণ পদ",
		formula: "nPr = n! / (n-r)!,   nCr = n! / (r!(n-r)!),   T_(r+1) = nCr * a^(n-r) * x^r",
		variables: "T_(r+1) is the (r+1)-th term in (a + x)^n; nCr + nC(r-1) = (n+1)Cr.",
		siUnit: "Discrete combinatorics integer",
		boardTip: "To find term independent of x in (x^p + k/x^q)^n, set exponent of x in T_(r+1) equal to zero to solve r."
	},
	{
		id: "math2-inv-trig-prob",
		stream: "Science",
		subject: "Higher Math 2nd Paper",
		chapter: "Ch 7 & 10: Inverse Trigonometry & Probability",
		title: "Inverse Tangent Addition & Bayes / Conditional Probability",
		banglaTitle: "বিপরীত ত্রিকোণমিতি ও শর্তাধীন সম্ভাবনা",
		formula: "tan^-1(x) + tan^-1(y) = tan^-1((x+y)/(1-xy)) [xy < 1],   P(A|B) = P(A intersect B) / P(B)",
		variables: "Independent events satisfy P(A intersect B) = P(A)*P(B); mutually exclusive satisfy P(A intersect B) = 0.",
		siUnit: "Probability in [0, 1] | Angle in radians",
		boardTip: "If xy > 1 (with x, y > 0), add pi to the tan^-1((x+y)/(1-xy)) principal branch!"
	},
	{
		id: "bio-cell-respiration",
		stream: "Science",
		subject: "Biology 1st Paper",
		chapter: "Ch 9: Plant Physiology & Cellular Respiration",
		title: "Aerobic Respiration Net ATP Yield & Respiratory Quotient (RQ)",
		banglaTitle: "সবাত শ্বসনের নিট ATP উৎপাদন ও শ্বসনিক হার (RQ)",
		formula: "C6H12O6 + 6O2 -> 6CO2 + 6H2O + 36/38 ATP,   RQ = Volume CO2 evolved / Volume O2 consumed",
		variables: "RQ values: Carbohydrates = 1.0, Fats/Lipids ~ 0.7, Organic acids > 1.0, Anaerobic = infinity.",
		siUnit: "ATP molecules per glucose; RQ dimensionless",
		boardTip: "1 NADH2 = 3 ATP (2.5 modern), 1 FADH2 = 2 ATP (1.5 modern) in ETC; Krebs cycle turns twice per glucose."
	},
	{
		id: "bio-cardiac-blood",
		stream: "Science",
		subject: "Biology 2nd Paper",
		chapter: "Ch 4: Human Circulation & Cardiac Cycle",
		title: "Cardiac Cycle Duration, Cardiac Output & Vital Capacity",
		banglaTitle: "হৃৎচক্রের সময়কাল, কার্ডিয়াক আউটপুট ও ভাইটাল ক্যাপাসিটি",
		formula: "Cardiac Output = Heart Rate x Stroke Volume (~72 x 70 mL ~ 5.0 L/min),   Cycle = 0.8 s (Systole 0.3s + Diastole 0.5s)",
		variables: "Atrial systole = 0.1 s, Ventricular systole = 0.3 s, Normal BP = 120/80 mmHg.",
		siUnit: "Output: L/min | Pressure: mmHg",
		boardTip: "Pulse pressure = Systolic - Diastolic (~40 mmHg); Vital Capacity = Tidal + IRV + ERV (~4600 mL)."
	},
	{
		id: "bio-genetics-hardy",
		stream: "Science",
		subject: "Biology 2nd Paper",
		chapter: "Ch 11: Genetics & Evolution",
		title: "Mendelian Phenotypic Ratios & Epistasis",
		banglaTitle: "মেন্ডেলের বংশগতির অনুপাত ও এপিস্ট্যাসিস",
		formula: "Monohybrid F2 = 3:1 | Dihybrid F2 = 9:3:3:1 | Dominant Epistasis = 12:3:1 | Complementary = 9:7",
		variables: "F1 = first filial generation; F2 = second filial generation from selfing heterozygous parents.",
		siUnit: "Genotypic / Phenotypic ratio",
		boardTip: "Distinguish Lethal Gene (2:1 ratio in F2 instead of 3:1) and Duplicate Recessive Epistasis (9:7) in Creative Question (c) & (d)."
	},
	{
		id: "com-acc-equation",
		stream: "Commerce",
		subject: "Accounting 1st & 2nd Paper",
		chapter: "Accounting Equation & Financial Ratios",
		title: "Expanded Accounting Equation & Liquidity Ratios",
		banglaTitle: "বর্ধিত হিসাব সমীকরণ ও তারল্য অনুপাত",
		formula: "Assets = Liabilities + Capital + Revenue - Expenses - Drawings,   Current Ratio = Current Assets / Current Liabilities",
		variables: "Standard benchmark for Current Ratio is 2:1 and Quick (Acid-Test) Ratio is 1:1.",
		siUnit: "BDT (Taka) & Ratio",
		boardTip: "Exclude closing inventory and prepaid expenses from Current Assets when computing Quick Assets."
	},
	{
		id: "com-fin-tvm",
		stream: "Commerce",
		subject: "Finance & Banking",
		chapter: "Ch 3: Time Value of Money",
		title: "Compound Future Value, Present Value & Rule of 72",
		banglaTitle: "অর্থের সময়মূল্য (FV, PV) ও বিধি-৭২",
		formula: "FV = PV * (1 + i/m)^(n*m),   EAR = (1 + i/m)^m - 1,   Doubling Years ~ 72 / r%",
		variables: "PV = present value, i = annual nominal rate (decimal), m = compounding periods/year, n = years.",
		siUnit: "BDT & % per annum",
		boardTip: "Always compare Effective Annual Rate (EAR) rather than nominal rate when compounding frequency m differs."
	},
	{
		id: "com-acc-depreciation",
		stream: "Commerce",
		subject: "Accounting 1st & 2nd Paper",
		chapter: "Depreciation & Cost Volume Profit (BEP)",
		title: "Depreciation Methods & Break-Even Point (BEP)",
		banglaTitle: "অবচয় নির্ণয় ও সমচ্ছেদ বিন্দু (BEP)",
		formula: "Straight-Line = (Cost - Salvage) / Life,   BEP (Units) = Fixed Cost / (SP per unit - VC per unit)",
		variables: "SP = Selling Price per unit, VC = Variable Cost per unit; SP - VC = Contribution Margin.",
		siUnit: "BDT (Taka) & Units",
		boardTip: "In Diminishing Balance method, multiply current book value (Cost - Accumulated Depreciation) by fixed rate each year."
	},
	{
		id: "com-fin-npv",
		stream: "Commerce",
		subject: "Finance & Banking",
		chapter: "Ch 8: Capital Budgeting (NPV & Payback)",
		title: "Net Present Value (NPV), ARR & Payback Period",
		banglaTitle: "নিট বর্তমান মূল্য (NPV), ARR ও পে-ব্যাক সময়",
		formula: "NPV = sum(CF_t / (1 + k)^t) - NCO,   ARR = (Average EAT / Average Investment) x 100%",
		variables: "CF_t = cash inflow in year t, k = cost of capital/discount rate, NCO = initial investment, EAT = profit after tax.",
		siUnit: "BDT & Percentage (%)",
		boardTip: "Accept project if NPV >= 0 or IRR > cost of capital (k). Always subtract depreciation before tax, then add back to get cash inflow!"
	},
	{
		id: "hum-econ-elasticity",
		stream: "Humanities",
		subject: "Economics 1st & 2nd Paper",
		chapter: "Demand Elasticity & National Income",
		title: "Price Elasticity of Demand & Expenditure GDP",
		banglaTitle: "চাহিদার দাম স্থিতিস্থাপকতা ও জাতীয় আয়",
		formula: "Ed = (Delta Q / Delta P) * (P / Q),   GDP = C + I + G + (X - M)",
		variables: "P = initial price, Q = initial quantity, C = consumption, I = investment, G = govt spending, X-M = net exports.",
		siUnit: "Ed dimensionless; GDP in Crore BDT",
		boardTip: "Take absolute value |Ed|: > 1 elastic (luxury goods), < 1 inelastic (essential food/medicine), = 1 unitary."
	},
	{
		id: "hum-econ-multiplier",
		stream: "Humanities",
		subject: "Economics 2nd Paper",
		chapter: "Macroeconomics: Multiplier, CPI & Quantity Theory of Money",
		title: "Keynesian Multiplier (k), GNP & Fisher Equation of Exchange",
		banglaTitle: "কেইন্সীয় গুণক, GNP ও ফিশারের মুদ্রা পরিমাণ তত্ত্ব",
		formula: "k = 1 / (1 - MPC) = 1 / MPS,   GNP = GDP + Net Factor Income Abroad,   MV = PT",
		variables: "MPC = Delta C / Delta Y, MPS = 1 - MPC, M = money supply, V = velocity, P = price level, T = transactions.",
		siUnit: "k dimensionless; GNP in Crore BDT",
		boardTip: "If MPC = 0.75, MPS = 0.25 and investment multiplier k = 4, so 100 Cr investment raises national income by 400 Cr."
	},
	{
		id: "ict-demorgan",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		chapter: "Ch 3: Digital Logic & Number Systems",
		title: "De Morgan Theorems & Base Conversion",
		banglaTitle: "ডি মরগ্যানের উপপাদ্য ও সংখ্যা পদ্ধতি রূপান্তর",
		formula: "(A + B)' = A' . B',   (A . B)' = A' + B',   Decimal = sum(digit * base^position)",
		variables: "A, B = Boolean variables (0 or 1); base = 2 (Binary), 8 (Octal), 16 (Hexadecimal).",
		siUnit: "Boolean bits (0 / 1)",
		boardTip: "Break the bar, change the sign (+ to ., . to +). Always verify universal gates (NAND and NOR) with truth tables."
	},
	{
		id: "ict-adder-twos",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		chapter: "Ch 3: 2s Complement & Adder Logic Circuits",
		title: "2s Complement Subtraction & Half/Full Adder Equations",
		banglaTitle: "২-এর পরিপূরক বিয়োগ ও হাফ/ফুল অ্যাডার সমীকরণ",
		formula: "2s_Comp(B) = 1s_Comp(B) + 1,   Half Adder: S = A XOR B, C = A.B | Full Adder: S = A XOR B XOR Cin",
		variables: "2s complement subtracts B from A by computing A + 2s_Comp(B) and discarding carry beyond bit width.",
		siUnit: "8-bit / 16-bit Signed Binary",
		boardTip: "In 8-bit 2s complement, MSB = 1 means negative number — take 2s complement again to read its decimal magnitude!"
	},
	{
		id: "ict-c-sql",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		chapter: "Ch 5 & 6: C Programming & SQL",
		title: "C Loop Syntax & Core SQL Query Pattern",
		banglaTitle: "সি (C) লুপ গঠন ও SQL কুয়েরি প্যাটার্ন",
		formula: "for(i=1; i<=n; i++) { sum += i; }   |   SELECT col1, col2 FROM Students WHERE gpa >= 4.5 ORDER BY roll ASC;",
		variables: "C loop uses initialization, condition, increment; SQL filters rows with WHERE before ORDER BY.",
		siUnit: "Syntax / Logic Structure",
		boardTip: "Never forget #include <stdio.h>, & before variables in scanf(\"%d\", &n), and semicolons in C and SQL statements."
	},
	{
		id: "ban-samas-sandhi",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "Bangla 2nd Paper",
		chapter: "ব্যাকরণ: সমাস ও সন্ধি",
		title: "Samas Classification & Vowel Sandhi Core Rules",
		banglaTitle: "সমাসের প্রকারভেদ ও স্বরসন্ধির মূল নিয়ম",
		formula: "দ্বন্দ্ব (উভয় পদ প্রধান) | কর্মধারয় (বিশেষণ+বিশেষ্য) | তৎপুরুষ (বিভক্তি লোপ) | বহুব্রীহি (অন্য পদ প্রধান)",
		variables: "ব্যাসবাক্যের মাধ্যমে পূর্বপদ ও পরপদের অর্থ প্রাধান্য নির্ণয় করে সমাস শনাক্ত করতে হয়।",
		siUnit: "Bangla Grammar Rule",
		boardTip: "বহুব্রীহি ও কর্মধারয়ের পার্থক্য: \"নীল অম্বর যার = নীলাম্বর\" (বহুব্রীহি), কিন্তু \"নীল যে অম্বর = নীলাম্বর\" (কর্মধারয়)।"
	},
	{
		id: "ban-natva-satva",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "Bangla 2nd Paper",
		chapter: "বাংলা বানানের নিয়ম ও ণ-ত্ব / ষ-ত্ব বিধান",
		title: "Bangla Academy Spelling, Natva & Satva Rules",
		banglaTitle: "বাংলা বানানে ণ-ত্ব ও ষ-ত্ব বিধানের মূল সূত্র",
		formula: "ঋ, র, ষ-এর পর তৎসম শব্দে ন -> ণ হয় | অ/আ ভিন্ন স্বর ও ক/র-এর পর স -> ষ হয় | অতৎসম শব্দে ই-কার ও স",
		variables: "তৎসম শব্দে রেফ, ঋ-কার, র-ফলা থাকলে মূর্ধন্য \"ণ\" ও \"ষ\" বসে; কিন্তু ত-বর্গে ও বিদেশি শব্দে \"ন\" ও \"স\" হয়।",
		siUnit: "প্রমিত বাংলা বানান রীতি",
		boardTip: "\"বৈয়াকরণ\" ও \"প্রণয়ন\"-এ ণ-ত্ব বিধান প্রযোজ্য হলেও \"স্টেশন\", \"পোস্ট\", \"ফটোস্ট্যাট\" বিদেশি শব্দে সবসময় দন্ত্য \"স\" বসবে।"
	},
	{
		id: "eng-right-form-verbs",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "English 2nd Paper",
		chapter: "Grammar: Right Form of Verbs & Modifiers",
		title: "Conditionals & Subjunctive Agreement Rules",
		banglaTitle: "শর্তমূলক বাক্য ও ক্রিয়ার সঠিক রূপ",
		formula: "Type 2: If + Past Indefinite -> would/could + V1  |  Type 3: If + Past Perfect -> would have + V3",
		variables: "Also after \"It is high time + subject\", use Past Indefinite (V2); after \"lest\", use \"should + V1\".",
		siUnit: "English Grammar Syntax",
		boardTip: "Check singular vs plural subject before relative pronouns (who/which/that) and watch for passive voice triggers (by/was/were + V3)."
	},
	{
		id: "eng-narration-connectors",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "English 2nd Paper",
		chapter: "Passage Narration & Sentence Connectors",
		title: "Direct-to-Indirect Tense Shift & Connector Cohesion",
		banglaTitle: "Passage Narration ও Connectors পরিবর্তনের নিয়ম",
		formula: "Direct V1 -> V2 | V2 -> had + V3 | can/will/may -> could/would/might | Yes -> replied in the affirmative",
		variables: "Universal truths stay Present Simple; contrast uses However/Whereas; cause-effect uses Therefore/Consequently.",
		siUnit: "HSC English Composition",
		boardTip: "Always identify the speaker & listener per sentence first, convert \"Sir\" to \"respectfully\", and join broken speeches with \"added that\"."
	}
];
var HSC_CONSTANTS = [
	{
		symbol: "g",
		name: "Standard Acceleration due to Gravity",
		value: "9.80665",
		unit: "m/s^2",
		usage: "Kinematics, Projectile, Pendulum"
	},
	{
		symbol: "G",
		name: "Universal Gravitational Constant",
		value: "6.674 x 10^-11",
		unit: "N·m^2/kg^2",
		usage: "Gravitation & Satellite Orbits"
	},
	{
		symbol: "c",
		name: "Speed of Light in Vacuum",
		value: "2.998 x 10^8",
		unit: "m/s",
		usage: "Optics, Relativity, Photonics"
	},
	{
		symbol: "h",
		name: "Planck Constant",
		value: "6.626 x 10^-34",
		unit: "J·s",
		usage: "Photoelectric Effect, Bohr Atom"
	},
	{
		symbol: "hc",
		name: "Photon Energy Wavelength Shortcut",
		value: "1240",
		unit: "eV·nm",
		usage: "Fast E(eV) = 1240 / lambda(nm)"
	},
	{
		symbol: "N_A",
		name: "Avogadro Constant",
		value: "6.022 x 10^23",
		unit: "mol^-1",
		usage: "Stoichiometry, Kinetic Theory"
	},
	{
		symbol: "R",
		name: "Universal Molar Gas Constant",
		value: "8.314 (0.0821 L·atm)",
		unit: "J/(mol·K)",
		usage: "Thermodynamics, Ideal Gas, Kp/Kc"
	},
	{
		symbol: "V_m",
		name: "Molar Gas Volume at STP (SATP 24.79)",
		value: "22.414",
		unit: "L/mol",
		usage: "Gas Stoichiometry at 0 deg C, 1 atm"
	},
	{
		symbol: "k_B",
		name: "Boltzmann Constant",
		value: "1.381 x 10^-23",
		unit: "J/K",
		usage: "Molecular Kinetic Energy"
	},
	{
		symbol: "e",
		name: "Elementary Electric Charge",
		value: "1.602 x 10^-19",
		unit: "C",
		usage: "Electrostatics, Electron Volt"
	},
	{
		symbol: "m_e",
		name: "Rest Mass of Electron",
		value: "9.109 x 10^-31",
		unit: "kg",
		usage: "De Broglie Wavelength, Bohr Radius"
	},
	{
		symbol: "m_p",
		name: "Rest Mass of Proton",
		value: "1.673 x 10^-27",
		unit: "kg",
		usage: "Nuclear Binding Energy, Mass Defect"
	},
	{
		symbol: "1 u",
		name: "Atomic Mass Unit Energy Equivalence",
		value: "931.5",
		unit: "MeV/c^2",
		usage: "Nuclear Fission & Fusion Q-value"
	},
	{
		symbol: "eps_0",
		name: "Permittivity of Free Space",
		value: "8.854 x 10^-12",
		unit: "C^2/(N·m^2)",
		usage: "Coulomb Law, Parallel Plate Capacitor"
	},
	{
		symbol: "k_e",
		name: "Coulomb Electrostatic Constant (1/4pieps0)",
		value: "8.988 x 10^9",
		unit: "N·m^2/C^2",
		usage: "Point Charge Force & Potential"
	},
	{
		symbol: "mu_0",
		name: "Permeability of Free Space",
		value: "4*pi x 10^-7",
		unit: "T·m/A",
		usage: "Biot-Savart Law, Ampere Law"
	},
	{
		symbol: "F",
		name: "Faraday Constant",
		value: "96,485 (~96,500)",
		unit: "C/mol",
		usage: "Electrolysis & Nernst Equation"
	},
	{
		symbol: "K_w",
		name: "Ionic Product of Water (25 deg C)",
		value: "1.0 x 10^-14",
		unit: "mol^2/L^2",
		usage: "pH + pOH = 14, Acid-Base Equilibria"
	},
	{
		symbol: "a_0",
		name: "First Bohr Radius of Hydrogen",
		value: "5.292 x 10^-11",
		unit: "m (0.529 A)",
		usage: "Atomic Structure r_n = n^2 * a_0"
	},
	{
		symbol: "R_H",
		name: "Rydberg Constant (Hydrogen)",
		value: "1.09678 x 10^7",
		unit: "m^-1",
		usage: "Atomic Hydrogen Spectral Series"
	},
	{
		symbol: "sigma",
		name: "Stefan-Boltzmann Constant",
		value: "5.670 x 10^-8",
		unit: "W/(m^2·K^4)",
		usage: "Blackbody Thermal Radiation"
	}
];
var PERIODIC_ELEMENTS = [
	{
		z: 1,
		symbol: "H",
		name: "Hydrogen",
		mass: 1.008,
		group: 1,
		period: 1,
		category: "nonmetal",
		config: "1s1"
	},
	{
		z: 2,
		symbol: "He",
		name: "Helium",
		mass: 4.0026,
		group: 18,
		period: 1,
		category: "noble",
		config: "1s2"
	},
	{
		z: 3,
		symbol: "Li",
		name: "Lithium",
		mass: 6.94,
		group: 1,
		period: 2,
		category: "alkali",
		config: "[He] 2s1"
	},
	{
		z: 4,
		symbol: "Be",
		name: "Beryllium",
		mass: 9.0122,
		group: 2,
		period: 2,
		category: "alkaline",
		config: "[He] 2s2"
	},
	{
		z: 5,
		symbol: "B",
		name: "Boron",
		mass: 10.81,
		group: 13,
		period: 2,
		category: "metalloid",
		config: "[He] 2s2 2p1"
	},
	{
		z: 6,
		symbol: "C",
		name: "Carbon",
		mass: 12.011,
		group: 14,
		period: 2,
		category: "nonmetal",
		config: "[He] 2s2 2p2"
	},
	{
		z: 7,
		symbol: "N",
		name: "Nitrogen",
		mass: 14.007,
		group: 15,
		period: 2,
		category: "nonmetal",
		config: "[He] 2s2 2p3"
	},
	{
		z: 8,
		symbol: "O",
		name: "Oxygen",
		mass: 15.999,
		group: 16,
		period: 2,
		category: "nonmetal",
		config: "[He] 2s2 2p4"
	},
	{
		z: 9,
		symbol: "F",
		name: "Fluorine",
		mass: 18.998,
		group: 17,
		period: 2,
		category: "halogen",
		config: "[He] 2s2 2p5"
	},
	{
		z: 10,
		symbol: "Ne",
		name: "Neon",
		mass: 20.18,
		group: 18,
		period: 2,
		category: "noble",
		config: "[He] 2s2 2p6"
	},
	{
		z: 11,
		symbol: "Na",
		name: "Sodium",
		mass: 22.99,
		group: 1,
		period: 3,
		category: "alkali",
		config: "[Ne] 3s1"
	},
	{
		z: 12,
		symbol: "Mg",
		name: "Magnesium",
		mass: 24.305,
		group: 2,
		period: 3,
		category: "alkaline",
		config: "[Ne] 3s2"
	},
	{
		z: 13,
		symbol: "Al",
		name: "Aluminium",
		mass: 26.982,
		group: 13,
		period: 3,
		category: "post-transition",
		config: "[Ne] 3s2 3p1"
	},
	{
		z: 14,
		symbol: "Si",
		name: "Silicon",
		mass: 28.085,
		group: 14,
		period: 3,
		category: "metalloid",
		config: "[Ne] 3s2 3p2"
	},
	{
		z: 15,
		symbol: "P",
		name: "Phosphorus",
		mass: 30.974,
		group: 15,
		period: 3,
		category: "nonmetal",
		config: "[Ne] 3s2 3p3"
	},
	{
		z: 16,
		symbol: "S",
		name: "Sulfur",
		mass: 32.06,
		group: 16,
		period: 3,
		category: "nonmetal",
		config: "[Ne] 3s2 3p4"
	},
	{
		z: 17,
		symbol: "Cl",
		name: "Chlorine",
		mass: 35.45,
		group: 17,
		period: 3,
		category: "halogen",
		config: "[Ne] 3s2 3p5"
	},
	{
		z: 18,
		symbol: "Ar",
		name: "Argon",
		mass: 39.948,
		group: 18,
		period: 3,
		category: "noble",
		config: "[Ne] 3s2 3p6"
	},
	{
		z: 19,
		symbol: "K",
		name: "Potassium",
		mass: 39.098,
		group: 1,
		period: 4,
		category: "alkali",
		config: "[Ar] 4s1"
	},
	{
		z: 20,
		symbol: "Ca",
		name: "Calcium",
		mass: 40.078,
		group: 2,
		period: 4,
		category: "alkaline",
		config: "[Ar] 4s2"
	},
	{
		z: 21,
		symbol: "Sc",
		name: "Scandium",
		mass: 44.956,
		group: 3,
		period: 4,
		category: "transition",
		config: "[Ar] 3d1 4s2"
	},
	{
		z: 22,
		symbol: "Ti",
		name: "Titanium",
		mass: 47.867,
		group: 4,
		period: 4,
		category: "transition",
		config: "[Ar] 3d2 4s2"
	},
	{
		z: 23,
		symbol: "V",
		name: "Vanadium",
		mass: 50.942,
		group: 5,
		period: 4,
		category: "transition",
		config: "[Ar] 3d3 4s2"
	},
	{
		z: 24,
		symbol: "Cr",
		name: "Chromium",
		mass: 51.996,
		group: 6,
		period: 4,
		category: "transition",
		config: "[Ar] 3d5 4s1"
	},
	{
		z: 25,
		symbol: "Mn",
		name: "Manganese",
		mass: 54.938,
		group: 7,
		period: 4,
		category: "transition",
		config: "[Ar] 3d5 4s2"
	},
	{
		z: 26,
		symbol: "Fe",
		name: "Iron",
		mass: 55.845,
		group: 8,
		period: 4,
		category: "transition",
		config: "[Ar] 3d6 4s2"
	},
	{
		z: 27,
		symbol: "Co",
		name: "Cobalt",
		mass: 58.933,
		group: 9,
		period: 4,
		category: "transition",
		config: "[Ar] 3d7 4s2"
	},
	{
		z: 28,
		symbol: "Ni",
		name: "Nickel",
		mass: 58.693,
		group: 10,
		period: 4,
		category: "transition",
		config: "[Ar] 3d8 4s2"
	},
	{
		z: 29,
		symbol: "Cu",
		name: "Copper",
		mass: 63.546,
		group: 11,
		period: 4,
		category: "transition",
		config: "[Ar] 3d10 4s1"
	},
	{
		z: 30,
		symbol: "Zn",
		name: "Zinc",
		mass: 65.38,
		group: 12,
		period: 4,
		category: "transition",
		config: "[Ar] 3d10 4s2"
	},
	{
		z: 31,
		symbol: "Ga",
		name: "Gallium",
		mass: 69.723,
		group: 13,
		period: 4,
		category: "post-transition",
		config: "[Ar] 3d10 4s2 4p1"
	},
	{
		z: 32,
		symbol: "Ge",
		name: "Germanium",
		mass: 72.63,
		group: 14,
		period: 4,
		category: "metalloid",
		config: "[Ar] 3d10 4s2 4p2"
	},
	{
		z: 33,
		symbol: "As",
		name: "Arsenic",
		mass: 74.922,
		group: 15,
		period: 4,
		category: "metalloid",
		config: "[Ar] 3d10 4s2 4p3"
	},
	{
		z: 34,
		symbol: "Se",
		name: "Selenium",
		mass: 78.971,
		group: 16,
		period: 4,
		category: "nonmetal",
		config: "[Ar] 3d10 4s2 4p4"
	},
	{
		z: 35,
		symbol: "Br",
		name: "Bromine",
		mass: 79.904,
		group: 17,
		period: 4,
		category: "halogen",
		config: "[Ar] 3d10 4s2 4p5"
	},
	{
		z: 36,
		symbol: "Kr",
		name: "Krypton",
		mass: 83.798,
		group: 18,
		period: 4,
		category: "noble",
		config: "[Ar] 3d10 4s2 4p6"
	},
	{
		z: 37,
		symbol: "Rb",
		name: "Rubidium",
		mass: 85.468,
		group: 1,
		period: 5,
		category: "alkali",
		config: "[Kr] 5s1"
	},
	{
		z: 38,
		symbol: "Sr",
		name: "Strontium",
		mass: 87.62,
		group: 2,
		period: 5,
		category: "alkaline",
		config: "[Kr] 5s2"
	},
	{
		z: 39,
		symbol: "Y",
		name: "Yttrium",
		mass: 88.906,
		group: 3,
		period: 5,
		category: "transition",
		config: "[Kr] 4d1 5s2"
	},
	{
		z: 40,
		symbol: "Zr",
		name: "Zirconium",
		mass: 91.224,
		group: 4,
		period: 5,
		category: "transition",
		config: "[Kr] 4d2 5s2"
	},
	{
		z: 41,
		symbol: "Nb",
		name: "Niobium",
		mass: 92.906,
		group: 5,
		period: 5,
		category: "transition",
		config: "[Kr] 4d4 5s1"
	},
	{
		z: 42,
		symbol: "Mo",
		name: "Molybdenum",
		mass: 95.95,
		group: 6,
		period: 5,
		category: "transition",
		config: "[Kr] 4d5 5s1"
	},
	{
		z: 43,
		symbol: "Tc",
		name: "Technetium",
		mass: 98,
		group: 7,
		period: 5,
		category: "transition",
		config: "[Kr] 4d5 5s2"
	},
	{
		z: 44,
		symbol: "Ru",
		name: "Ruthenium",
		mass: 101.07,
		group: 8,
		period: 5,
		category: "transition",
		config: "[Kr] 4d7 5s1"
	},
	{
		z: 45,
		symbol: "Rh",
		name: "Rhodium",
		mass: 102.91,
		group: 9,
		period: 5,
		category: "transition",
		config: "[Kr] 4d8 5s1"
	},
	{
		z: 46,
		symbol: "Pd",
		name: "Palladium",
		mass: 106.42,
		group: 10,
		period: 5,
		category: "transition",
		config: "[Kr] 4d10"
	},
	{
		z: 47,
		symbol: "Ag",
		name: "Silver",
		mass: 107.87,
		group: 11,
		period: 5,
		category: "transition",
		config: "[Kr] 4d10 5s1"
	},
	{
		z: 48,
		symbol: "Cd",
		name: "Cadmium",
		mass: 112.41,
		group: 12,
		period: 5,
		category: "transition",
		config: "[Kr] 4d10 5s2"
	},
	{
		z: 49,
		symbol: "In",
		name: "Indium",
		mass: 114.82,
		group: 13,
		period: 5,
		category: "post-transition",
		config: "[Kr] 4d10 5s2 5p1"
	},
	{
		z: 50,
		symbol: "Sn",
		name: "Tin",
		mass: 118.71,
		group: 14,
		period: 5,
		category: "post-transition",
		config: "[Kr] 4d10 5s2 5p2"
	},
	{
		z: 51,
		symbol: "Sb",
		name: "Antimony",
		mass: 121.76,
		group: 15,
		period: 5,
		category: "metalloid",
		config: "[Kr] 4d10 5s2 5p3"
	},
	{
		z: 52,
		symbol: "Te",
		name: "Tellurium",
		mass: 127.6,
		group: 16,
		period: 5,
		category: "metalloid",
		config: "[Kr] 4d10 5s2 5p4"
	},
	{
		z: 53,
		symbol: "I",
		name: "Iodine",
		mass: 126.9,
		group: 17,
		period: 5,
		category: "halogen",
		config: "[Kr] 4d10 5s2 5p5"
	},
	{
		z: 54,
		symbol: "Xe",
		name: "Xenon",
		mass: 131.29,
		group: 18,
		period: 5,
		category: "noble",
		config: "[Kr] 4d10 5s2 5p6"
	},
	{
		z: 55,
		symbol: "Cs",
		name: "Cesium",
		mass: 132.91,
		group: 1,
		period: 6,
		category: "alkali",
		config: "[Xe] 6s1"
	},
	{
		z: 56,
		symbol: "Ba",
		name: "Barium",
		mass: 137.33,
		group: 2,
		period: 6,
		category: "alkaline",
		config: "[Xe] 6s2"
	},
	{
		z: 57,
		symbol: "La",
		name: "Lanthanum",
		mass: 138.91,
		group: 3,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 5d1 6s2"
	},
	{
		z: 58,
		symbol: "Ce",
		name: "Cerium",
		mass: 140.12,
		group: 4,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f1 5d1 6s2"
	},
	{
		z: 59,
		symbol: "Pr",
		name: "Praseodymium",
		mass: 140.91,
		group: 5,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f3 6s2"
	},
	{
		z: 60,
		symbol: "Nd",
		name: "Neodymium",
		mass: 144.24,
		group: 6,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f4 6s2"
	},
	{
		z: 61,
		symbol: "Pm",
		name: "Promethium",
		mass: 145,
		group: 7,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f5 6s2"
	},
	{
		z: 62,
		symbol: "Sm",
		name: "Samarium",
		mass: 150.36,
		group: 8,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f6 6s2"
	},
	{
		z: 63,
		symbol: "Eu",
		name: "Europium",
		mass: 151.96,
		group: 9,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f7 6s2"
	},
	{
		z: 64,
		symbol: "Gd",
		name: "Gadolinium",
		mass: 157.25,
		group: 10,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f7 5d1 6s2"
	},
	{
		z: 65,
		symbol: "Tb",
		name: "Terbium",
		mass: 158.93,
		group: 11,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f9 6s2"
	},
	{
		z: 66,
		symbol: "Dy",
		name: "Dysprosium",
		mass: 162.5,
		group: 12,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f10 6s2"
	},
	{
		z: 67,
		symbol: "Ho",
		name: "Holmium",
		mass: 164.93,
		group: 13,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f11 6s2"
	},
	{
		z: 68,
		symbol: "Er",
		name: "Erbium",
		mass: 167.26,
		group: 14,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f12 6s2"
	},
	{
		z: 69,
		symbol: "Tm",
		name: "Thulium",
		mass: 168.93,
		group: 15,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f13 6s2"
	},
	{
		z: 70,
		symbol: "Yb",
		name: "Ytterbium",
		mass: 173.05,
		group: 16,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f14 6s2"
	},
	{
		z: 71,
		symbol: "Lu",
		name: "Lutetium",
		mass: 174.97,
		group: 17,
		period: 9,
		category: "lanthanide",
		config: "[Xe] 4f14 5d1 6s2"
	},
	{
		z: 72,
		symbol: "Hf",
		name: "Hafnium",
		mass: 178.49,
		group: 4,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d2 6s2"
	},
	{
		z: 73,
		symbol: "Ta",
		name: "Tantalum",
		mass: 180.95,
		group: 5,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d3 6s2"
	},
	{
		z: 74,
		symbol: "W",
		name: "Tungsten",
		mass: 183.84,
		group: 6,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d4 6s2"
	},
	{
		z: 75,
		symbol: "Re",
		name: "Rhenium",
		mass: 186.21,
		group: 7,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d5 6s2"
	},
	{
		z: 76,
		symbol: "Os",
		name: "Osmium",
		mass: 190.23,
		group: 8,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d6 6s2"
	},
	{
		z: 77,
		symbol: "Ir",
		name: "Iridium",
		mass: 192.22,
		group: 9,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d7 6s2"
	},
	{
		z: 78,
		symbol: "Pt",
		name: "Platinum",
		mass: 195.08,
		group: 10,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d9 6s1"
	},
	{
		z: 79,
		symbol: "Au",
		name: "Gold",
		mass: 196.97,
		group: 11,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d10 6s1"
	},
	{
		z: 80,
		symbol: "Hg",
		name: "Mercury",
		mass: 200.59,
		group: 12,
		period: 6,
		category: "transition",
		config: "[Xe] 4f14 5d10 6s2"
	},
	{
		z: 81,
		symbol: "Tl",
		name: "Thallium",
		mass: 204.38,
		group: 13,
		period: 6,
		category: "post-transition",
		config: "[Xe] 4f14 5d10 6s2 6p1"
	},
	{
		z: 82,
		symbol: "Pb",
		name: "Lead",
		mass: 207.2,
		group: 14,
		period: 6,
		category: "post-transition",
		config: "[Xe] 4f14 5d10 6s2 6p2"
	},
	{
		z: 83,
		symbol: "Bi",
		name: "Bismuth",
		mass: 208.98,
		group: 15,
		period: 6,
		category: "post-transition",
		config: "[Xe] 4f14 5d10 6s2 6p3"
	},
	{
		z: 84,
		symbol: "Po",
		name: "Polonium",
		mass: 209,
		group: 16,
		period: 6,
		category: "post-transition",
		config: "[Xe] 4f14 5d10 6s2 6p4"
	},
	{
		z: 85,
		symbol: "At",
		name: "Astatine",
		mass: 210,
		group: 17,
		period: 6,
		category: "halogen",
		config: "[Xe] 4f14 5d10 6s2 6p5"
	},
	{
		z: 86,
		symbol: "Rn",
		name: "Radon",
		mass: 222,
		group: 18,
		period: 6,
		category: "noble",
		config: "[Xe] 4f14 5d10 6s2 6p6"
	},
	{
		z: 87,
		symbol: "Fr",
		name: "Francium",
		mass: 223,
		group: 1,
		period: 7,
		category: "alkali",
		config: "[Rn] 7s1"
	},
	{
		z: 88,
		symbol: "Ra",
		name: "Radium",
		mass: 226,
		group: 2,
		period: 7,
		category: "alkaline",
		config: "[Rn] 7s2"
	},
	{
		z: 89,
		symbol: "Ac",
		name: "Actinium",
		mass: 227,
		group: 3,
		period: 10,
		category: "actinide",
		config: "[Rn] 6d1 7s2"
	},
	{
		z: 90,
		symbol: "Th",
		name: "Thorium",
		mass: 232.04,
		group: 4,
		period: 10,
		category: "actinide",
		config: "[Rn] 6d2 7s2"
	},
	{
		z: 91,
		symbol: "Pa",
		name: "Protactinium",
		mass: 231.04,
		group: 5,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f2 6d1 7s2"
	},
	{
		z: 92,
		symbol: "U",
		name: "Uranium",
		mass: 238.03,
		group: 6,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f3 6d1 7s2"
	},
	{
		z: 93,
		symbol: "Np",
		name: "Neptunium",
		mass: 237,
		group: 7,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f4 6d1 7s2"
	},
	{
		z: 94,
		symbol: "Pu",
		name: "Plutonium",
		mass: 244,
		group: 8,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f6 7s2"
	},
	{
		z: 95,
		symbol: "Am",
		name: "Americium",
		mass: 243,
		group: 9,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f7 7s2"
	},
	{
		z: 96,
		symbol: "Cm",
		name: "Curium",
		mass: 247,
		group: 10,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f7 6d1 7s2"
	},
	{
		z: 97,
		symbol: "Bk",
		name: "Berkelium",
		mass: 247,
		group: 11,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f9 7s2"
	},
	{
		z: 98,
		symbol: "Cf",
		name: "Californium",
		mass: 251,
		group: 12,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f10 7s2"
	},
	{
		z: 99,
		symbol: "Es",
		name: "Einsteinium",
		mass: 252,
		group: 13,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f11 7s2"
	},
	{
		z: 100,
		symbol: "Fm",
		name: "Fermium",
		mass: 257,
		group: 14,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f12 7s2"
	},
	{
		z: 101,
		symbol: "Md",
		name: "Mendelevium",
		mass: 258,
		group: 15,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f13 7s2"
	},
	{
		z: 102,
		symbol: "No",
		name: "Nobelium",
		mass: 259,
		group: 16,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f14 7s2"
	},
	{
		z: 103,
		symbol: "Lr",
		name: "Lawrencium",
		mass: 266,
		group: 17,
		period: 10,
		category: "actinide",
		config: "[Rn] 5f14 7s2 7p1"
	},
	{
		z: 104,
		symbol: "Rf",
		name: "Rutherfordium",
		mass: 267,
		group: 4,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d2 7s2"
	},
	{
		z: 105,
		symbol: "Db",
		name: "Dubnium",
		mass: 268,
		group: 5,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d3 7s2"
	},
	{
		z: 106,
		symbol: "Sg",
		name: "Seaborgium",
		mass: 269,
		group: 6,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d4 7s2"
	},
	{
		z: 107,
		symbol: "Bh",
		name: "Bohrium",
		mass: 270,
		group: 7,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d5 7s2"
	},
	{
		z: 108,
		symbol: "Hs",
		name: "Hassium",
		mass: 277,
		group: 8,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d6 7s2"
	},
	{
		z: 109,
		symbol: "Mt",
		name: "Meitnerium",
		mass: 278,
		group: 9,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d7 7s2"
	},
	{
		z: 110,
		symbol: "Ds",
		name: "Darmstadtium",
		mass: 281,
		group: 10,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d8 7s2"
	},
	{
		z: 111,
		symbol: "Rg",
		name: "Roentgenium",
		mass: 282,
		group: 11,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d9 7s2"
	},
	{
		z: 112,
		symbol: "Cn",
		name: "Copernicium",
		mass: 285,
		group: 12,
		period: 7,
		category: "transition",
		config: "[Rn] 5f14 6d10 7s2"
	},
	{
		z: 113,
		symbol: "Nh",
		name: "Nihonium",
		mass: 286,
		group: 13,
		period: 7,
		category: "post-transition",
		config: "[Rn] 5f14 6d10 7s2 7p1"
	},
	{
		z: 114,
		symbol: "Fl",
		name: "Flerovium",
		mass: 289,
		group: 14,
		period: 7,
		category: "post-transition",
		config: "[Rn] 5f14 6d10 7s2 7p2"
	},
	{
		z: 115,
		symbol: "Mc",
		name: "Moscovium",
		mass: 290,
		group: 15,
		period: 7,
		category: "post-transition",
		config: "[Rn] 5f14 6d10 7s2 7p3"
	},
	{
		z: 116,
		symbol: "Lv",
		name: "Livermorium",
		mass: 293,
		group: 16,
		period: 7,
		category: "post-transition",
		config: "[Rn] 5f14 6d10 7s2 7p4"
	},
	{
		z: 117,
		symbol: "Ts",
		name: "Tennessine",
		mass: 294,
		group: 17,
		period: 7,
		category: "halogen",
		config: "[Rn] 5f14 6d10 7s2 7p5"
	},
	{
		z: 118,
		symbol: "Og",
		name: "Oganesson",
		mass: 294,
		group: 18,
		period: 7,
		category: "noble",
		config: "[Rn] 5f14 6d10 7s2 7p6"
	}
];
var HSC_SYLLABUS_CHAPTERS = [
	{
		id: "syl-phy1-2",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 2: Vector (Scalar & Vector Products, River-Boat, Curl/Grad)",
		weightage: "High Yield · 1–2 CQs",
		explanation: "Master dot/cross products, projection components, and relative velocity in rain/river scenarios."
	},
	{
		id: "syl-phy1-4",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 4: Newtonian Mechanics (Torque, Banking, Conservation)",
		weightage: "Core · 1–2 CQs",
		explanation: "Focus on banked road angles, elastic/inelastic collisions, and moment of inertia of rods & discs."
	},
	{
		id: "syl-phy1-6",
		stream: "Science",
		subject: "Physics 1st Paper",
		chapter: "Ch 6 & 8: Gravitation, Satellites & Periodic Motion",
		weightage: "High Yield · 2 CQs",
		explanation: "Variation of g with altitude/depth, geostationary satellites, and compound pendulum time period."
	},
	{
		id: "syl-phy2-1",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 1: Thermodynamics & Carnot Engine",
		weightage: "High Yield · 1–2 CQs",
		explanation: "Isothermal vs adiabatic work done, Carnot efficiency modification, and entropy change in phase transitions."
	},
	{
		id: "syl-phy2-3",
		stream: "Science",
		subject: "Physics 2nd Paper",
		chapter: "Ch 3 & 7: Current Electricity & Physical Optics",
		weightage: "Core · 2 CQs",
		explanation: "Kirchhoff loop/junction laws, shunt resistance, Young double slit interference, and diffraction."
	},
	{
		id: "syl-chem1-2",
		stream: "Science",
		subject: "Chemistry 1st Paper",
		chapter: "Ch 2: Qualitative Chemistry (Quantum Numbers, Spectra, Ksp)",
		weightage: "High Yield · 2 CQs",
		explanation: "Bohr hydrogen spectrum calculations, solubility product precipitation checks, and cation/anion flame/wet tests."
	},
	{
		id: "syl-chem1-4",
		stream: "Science",
		subject: "Chemistry 1st Paper",
		chapter: "Ch 4: Chemical Changes (Kp/Kc, Le Chatelier, Buffer pH)",
		weightage: "High Yield · 2 CQs",
		explanation: "Dissociation degree alpha derivation for PCl5/N2O4 and Henderson-Hasselbalch buffer numericals."
	},
	{
		id: "syl-chem2-2",
		stream: "Science",
		subject: "Chemistry 2nd Paper",
		chapter: "Ch 2: Organic Chemistry (SN1/SN2, Aldol, Cannizzaro, Aromaticity)",
		weightage: "Top Priority · 2–3 CQs",
		explanation: "Reaction mechanisms, Markovnikov/anti-Markovnikov addition, ozonolysis, and functional group tests."
	},
	{
		id: "syl-chem2-3",
		stream: "Science",
		subject: "Chemistry 2nd Paper",
		chapter: "Ch 3 & 4: Quantitative Titration & Electrochemistry",
		weightage: "Core · 2 CQs",
		explanation: "KMnO4 vs FeSO4/oxalate redox titration stoichiometry and Nernst equation spontaneity checks."
	},
	{
		id: "syl-math1-3",
		stream: "Science",
		subject: "Higher Math 1st Paper",
		chapter: "Ch 1, 3 & 4: Matrices, Straight Lines & Circles",
		weightage: "High Yield · 3 CQs",
		explanation: "Determinant properties, area & distance formulas, angle bisectors, and circle tangents/normals."
	},
	{
		id: "syl-math1-9",
		stream: "Science",
		subject: "Higher Math 1st Paper",
		chapter: "Ch 9 & 10: Differentiation & Integration",
		weightage: "Top Priority · 3 CQs",
		explanation: "Maxima/minima applications, successive differentiation, integration by parts, and area under curves."
	},
	{
		id: "syl-math2-3",
		stream: "Science",
		subject: "Higher Math 2nd Paper",
		chapter: "Ch 3, 4 & 6: Complex Numbers, Polynomials & Conics",
		weightage: "Top Priority · 3 CQs",
		explanation: "Cube roots of unity, root-coefficient relations, parabola/ellipse/hyperbola foci and directrices."
	},
	{
		id: "syl-bio1-9",
		stream: "Science",
		subject: "Biology 1st Paper",
		chapter: "Ch 1, 2 & 9: Cell, Mitosis/Meiosis & Plant Physiology",
		weightage: "High Yield · 2–3 CQs",
		explanation: "Mitochondria/chloroplast ultrastructure, prophase-I crossing over, C3 vs C4 photosynthesis."
	},
	{
		id: "syl-bio2-11",
		stream: "Science",
		subject: "Biology 2nd Paper",
		chapter: "Ch 3, 4 & 11: Digestion, Circulation & Genetics",
		weightage: "High Yield · 3 CQs",
		explanation: "Heart pacemaker & cardiac cycle, enzyme action, blood clotting, ABO incompatibility, and Mendel exceptions."
	},
	{
		id: "syl-ict-3",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		chapter: "Ch 3: Number Systems & Digital Logic Circuits",
		weightage: "Mandatory · 2 CQs",
		explanation: "2s complement subtraction, Universal gate (NAND/NOR) circuit implementation, and adders."
	},
	{
		id: "syl-ict-456",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		chapter: "Ch 4, 5 & 6: HTML Tables/Forms, C Loops & SQL Databases",
		weightage: "Mandatory · 3 CQs",
		explanation: "Rowspan/colspan HTML tables, C flowcharts & series summation programs, and relational SQL queries."
	},
	{
		id: "syl-ban-12",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "Bangla 1st & 2nd Paper",
		chapter: "গদ্য, পদ্য, সহপাঠ (লালসালু/সিরাজউদ্দৌলা) ও বাংলা ব্যাকরণ",
		weightage: "Compulsory · 200 Marks",
		explanation: "উচ্চারণ, বানান, সমাস, উপসর্গ, বাক্য রূপান্তর ও নির্মিতি অংশে প্রমিত বাংলা ব্যবহার নিশ্চিত করুন।"
	},
	{
		id: "syl-eng-12",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "English 1st & 2nd Paper",
		chapter: "Reading Passages, Graph/Flowchart, Modifiers, Connectors & Narrration",
		weightage: "Compulsory · 200 Marks",
		explanation: "Master prepositions, right form of verbs, punctuation, formal applications, and summary writing."
	},
	{
		id: "syl-com-acc",
		stream: "Commerce",
		subject: "Accounting & Finance",
		chapter: "Bank Reconciliation, Worksheet, Financial Statements & Capital Budgeting",
		weightage: "Core · 4+ CQs",
		explanation: "Adjusting entries, depreciation (straight-line & diminishing balance), NPV/IRR and IRR decision criteria."
	},
	{
		id: "syl-hum-econ",
		stream: "Humanities",
		subject: "Economics & Civics",
		chapter: "Demand-Supply Equilibrium, Market Structures, National Income & Constitution",
		weightage: "Core · 4+ CQs",
		explanation: "Perfect competition vs monopoly equilibrium graphs, inflation controls, and governance branches."
	}
];
var HSC_MCQ_BANK = [
	{
		id: "mcq-phy-1",
		stream: "Science",
		subject: "Physics",
		question: "If two equal vectors P act at an angle of 120 deg with each other, what is the magnitude of their resultant?",
		options: [
			"P",
			"2P",
			"sqrt(2) P",
			"0"
		],
		correctIndex: 0,
		explanation: "R = sqrt(P^2 + P^2 + 2P^2 cos(120 deg)) = sqrt(2P^2 - P^2) = P."
	},
	{
		id: "mcq-phy-2",
		stream: "Science",
		subject: "Physics",
		question: "At what angle of projection is the maximum height H of a projectile equal to one-fourth of its horizontal range R?",
		options: [
			"30 deg",
			"45 deg",
			"60 deg",
			"90 deg"
		],
		correctIndex: 1,
		explanation: "H/R = (sin^2 theta / 2g) / (2 sin theta cos theta / g) = (1/4) tan theta. Setting H = R/4 gives tan theta = 1, so theta = 45 deg."
	},
	{
		id: "mcq-phy-3",
		stream: "Science",
		subject: "Physics",
		question: "A Carnot engine operates between 227 deg C and 27 deg C. What is its efficiency?",
		options: [
			"30%",
			"40%",
			"50%",
			"88%"
		],
		correctIndex: 1,
		explanation: "T1 = 227 + 273 = 500 K, T2 = 27 + 273 = 300 K. Efficiency eta = (1 - 300/500) x 100% = 40%."
	},
	{
		id: "mcq-phy-4",
		stream: "Science",
		subject: "Physics",
		question: "What is the equivalent capacitance when three 6 uF capacitors are connected in series?",
		options: [
			"18 uF",
			"6 uF",
			"3 uF",
			"2 uF"
		],
		correctIndex: 3,
		explanation: "1/Cs = 1/6 + 1/6 + 1/6 = 3/6 = 1/2, hence Cs = 2 uF."
	},
	{
		id: "mcq-chem-1",
		stream: "Science",
		subject: "Chemistry",
		question: "Which quantum number set is valid for a 3d orbital electron?",
		options: [
			"n=3, l=3, m=0, s=+1/2",
			"n=3, l=2, m=-2, s=+1/2",
			"n=3, l=2, m=+3, s=-1/2",
			"n=2, l=2, m=0, s=+1/2"
		],
		correctIndex: 1,
		explanation: "For a 3d subshell, n = 3 and l = 2; magnetic quantum number m can range from -2 to +2."
	},
	{
		id: "mcq-chem-2",
		stream: "Science",
		subject: "Chemistry",
		question: "What is the pH of a 0.005 M aqueous H2SO4 solution assuming complete dissociation?",
		options: [
			"1.70",
			"2.00",
			"2.30",
			"3.00"
		],
		correctIndex: 1,
		explanation: "Each H2SO4 yields 2 H+ ions, so [H+] = 2 x 0.005 = 0.01 M = 10^-2 M, giving pH = -log10(10^-2) = 2.00."
	},
	{
		id: "mcq-chem-3",
		stream: "Science",
		subject: "Chemistry",
		question: "Which reagent distinguishes an aldehyde (R-CHO) from a ketone (R-CO-R) with a silver mirror?",
		options: [
			"Lucas reagent",
			"Tollen reagent ([Ag(NH3)2]+)",
			"Grignard reagent",
			"Baeyer reagent"
		],
		correctIndex: 1,
		explanation: "Tollen reagent (ammoniacal silver nitrate) oxidizes aldehydes to carboxylate ions and deposits metallic silver."
	},
	{
		id: "mcq-chem-4",
		stream: "Science",
		subject: "Chemistry",
		question: "How many Faraday of charge are required to deposit 1 mole of Al from molten Al2O3?",
		options: [
			"1 F",
			"2 F",
			"3 F",
			"6 F"
		],
		correctIndex: 2,
		explanation: "Al3+ + 3e- -> Al(s), so 3 moles of electrons (3 Faraday) are required per mole of Al."
	},
	{
		id: "mcq-math-1",
		stream: "Science",
		subject: "Higher Math",
		question: "What is the value of d/dx [ ln(sin x) ]?",
		options: [
			"tan x",
			"cot x",
			"sec^2 x",
			"cos x / sin^2 x"
		],
		correctIndex: 1,
		explanation: "By chain rule: (1 / sin x) * d/dx(sin x) = cos x / sin x = cot x."
	},
	{
		id: "mcq-math-2",
		stream: "Science",
		subject: "Higher Math",
		question: "What is the center and radius of the circle x^2 + y^2 - 6x + 8y - 11 = 0?",
		options: [
			"Center (3, -4), r = 6",
			"Center (-3, 4), r = 6",
			"Center (3, -4), r = 5",
			"Center (6, -8), r = 11"
		],
		correctIndex: 0,
		explanation: "2g = -6 => g = -3; 2f = 8 => f = 4. Center (-g, -f) = (3, -4), r = sqrt(9 + 16 - (-11)) = sqrt(36) = 6."
	},
	{
		id: "mcq-math-3",
		stream: "Science",
		subject: "Higher Math",
		question: "If omega is an imaginary cube root of unity, what is the value of (1 + omega - omega^2)(1 - omega + omega^2)?",
		options: [
			"0",
			"1",
			"2",
			"4"
		],
		correctIndex: 3,
		explanation: "Since 1 + omega + omega^2 = 0, (1 + omega - omega^2) = -2*omega^2 and (1 - omega + omega^2) = -2*omega. Their product is 4*omega^3 = 4."
	},
	{
		id: "mcq-bio-1",
		stream: "Science",
		subject: "Biology",
		question: "During which sub-stage of Prophase-I of meiosis does crossing over occur?",
		options: [
			"Leptotene",
			"Zygotene",
			"Pachytene",
			"Diakinesis"
		],
		correctIndex: 2,
		explanation: "Crossing over and chiasma exchange between non-sister chromatids of homologous chromosomes occur in Pachytene."
	},
	{
		id: "mcq-bio-2",
		stream: "Science",
		subject: "Biology",
		question: "Which enzyme synthesizes RNA primers or adds nucleotides in DNA replication 5-prime to 3-prime?",
		options: [
			"DNA Ligase",
			"Helicase",
			"DNA Polymerase III",
			"Restriction Endonuclease"
		],
		correctIndex: 2,
		explanation: "DNA Polymerase III elongates both leading and lagging strands strictly in the 5-prime -> 3-prime direction."
	},
	{
		id: "mcq-ict-1",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		question: "What is the hexadecimal equivalent of the decimal number 255?",
		options: [
			"FE",
			"FF",
			"EF",
			"100"
		],
		correctIndex: 1,
		explanation: "255 / 16 = 15 (F) remainder 15 (F), so (255)_10 = (FF)_16."
	},
	{
		id: "mcq-ict-2",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		question: "Which pair of logic gates are known as Universal Gates?",
		options: [
			"AND and OR",
			"XOR and XNOR",
			"NAND and NOR",
			"NOT and Buffer"
		],
		correctIndex: 2,
		explanation: "Any Boolean logic function (AND, OR, NOT, XOR) can be constructed using only NAND gates or only NOR gates."
	},
	{
		id: "mcq-ict-3",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "HSC ICT",
		question: "In HTML, which tag is used to create a table data cell?",
		options: [
			"<tr>",
			"<td>",
			"<table>",
			"<tc>"
		],
		correctIndex: 1,
		explanation: "<tr> creates a table row while <td> defines a standard table data cell (<th> is header cell)."
	},
	{
		id: "mcq-com-1",
		stream: "Commerce",
		subject: "Accounting & Finance",
		question: "If Current Assets = 120,000 BDT, Closing Stock = 40,000 BDT, and Current Liabilities = 40,000 BDT, what is the Quick Ratio?",
		options: [
			"3:1",
			"2:1",
			"1.5:1",
			"1:1"
		],
		correctIndex: 1,
		explanation: "Quick Assets = Current Assets - Closing Stock = 120,000 - 40,000 = 80,000. Quick Ratio = 80,000 / 40,000 = 2:1."
	},
	{
		id: "mcq-hum-1",
		stream: "Humanities",
		subject: "Economics",
		question: "When percentage change in quantity demanded is less than percentage change in price, demand is:",
		options: [
			"Elastic (Ed > 1)",
			"Inelastic (Ed < 1)",
			"Unitary Elastic (Ed = 1)",
			"Perfectly Elastic"
		],
		correctIndex: 1,
		explanation: "Ed = (% change in Qd) / (% change in P) < 1 indicates inelastic demand (typical for essential staples)."
	},
	{
		id: "mcq-ban-1",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "Bangla",
		question: "\"সিংহাসন\" শব্দটি কোন সমাসের উদাহরণ?",
		options: [
			"দ্বন্দ্ব সমাস",
			"মধ্যপদলোপী কর্মধারয় সমাস",
			"দ্বিগু সমাস",
			"অব্যয়ীভাব সমাস"
		],
		correctIndex: 1,
		explanation: "\"সিংহ চিহ্নিত আসন = সিংহাসন\" — মধ্যপদ \"চিহ্নিত\" লোপ পেয়েছে বলে এটি মধ্যপদলোপী কর্মধারয় সমাস।"
	},
	{
		id: "mcq-eng-1",
		stream: "Common (Bangla/Eng/ICT)",
		subject: "English",
		question: "Choose the correct sentence following HSC 2nd Paper Grammar rules:",
		options: [
			"It is high time we change our study habits.",
			"It is high time we changed our study habits.",
			"It is high time we have changed our study habits.",
			"It is high time we will change our study habits."
		],
		correctIndex: 1,
		explanation: "The structure \"It is high time + Subject\" takes the Past Indefinite tense (V2) to express urgency."
	},
	{
		id: "mcq-phy-5",
		stream: "Science",
		subject: "Physics",
		question: "What is the maximum range of a projectile launched at 20 m/s taking g = 10 m/s^2?",
		options: [
			"20 m",
			"40 m",
			"60 m",
			"80 m"
		],
		correctIndex: 1,
		explanation: "R_max = v0^2 / g (at 45 deg) = 400 / 10 = 40 m."
	},
	{
		id: "mcq-phy-6",
		stream: "Science",
		subject: "Physics",
		question: "A 100 W - 220 V electric bulb runs for 10 hours. How many units (kWh) of electricity does it consume?",
		options: [
			"0.1 kWh",
			"1.0 kWh",
			"2.2 kWh",
			"10 kWh"
		],
		correctIndex: 1,
		explanation: "Energy = (100 W x 10 h) / 1000 = 1.0 kWh (1 Board of Trade unit)."
	},
	{
		id: "mcq-chem-5",
		stream: "Science",
		subject: "Chemistry",
		question: "What is the solubility product (Ksp) expression for sparingly soluble Ca3(PO4)2 with molar solubility S?",
		options: [
			"4S^3",
			"27S^4",
			"108S^5",
			"S^2"
		],
		correctIndex: 2,
		explanation: "Ca3(PO4)2 -> 3 Ca2+ (3S) + 2 PO4^3- (2S). Ksp = (3S)^3 (2S)^2 = 27S^3 * 4S^2 = 108S^5."
	},
	{
		id: "mcq-chem-6",
		stream: "Science",
		subject: "Chemistry",
		question: "How many moles of FeSO4 are oxidized completely by 1 mole of KMnO4 in acidic solution?",
		options: [
			"1 mole",
			"2 moles",
			"5 moles",
			"10 moles"
		],
		correctIndex: 2,
		explanation: "MnO4- gains 5 electrons to become Mn2+ while Fe2+ loses 1 electron to Fe3+, so ratio is 1:5."
	},
	{
		id: "mcq-math-4",
		stream: "Science",
		subject: "Higher Math",
		question: "For which value of k is the matrix [[k, 4], [3, 6]] singular (non-invertible)?",
		options: [
			"1",
			"2",
			"3",
			"8"
		],
		correctIndex: 1,
		explanation: "A matrix is singular when determinant = 0: 6k - 12 = 0 => k = 2."
	},
	{
		id: "mcq-math-5",
		stream: "Science",
		subject: "Higher Math",
		question: "What is the eccentricity e of a standard rectangular hyperbola x^2 - y^2 = a^2?",
		options: [
			"1",
			"sqrt(2)",
			"1/sqrt(2)",
			"2"
		],
		correctIndex: 1,
		explanation: "For x^2/a^2 - y^2/a^2 = 1, e = sqrt(1 + b^2/a^2) = sqrt(1 + 1) = sqrt(2)."
	},
	{
		id: "mcq-com-2",
		stream: "Commerce",
		subject: "Accounting & Finance",
		question: "Fixed Cost = 40,000 BDT, Selling Price = 100 BDT, Variable Cost = 60 BDT. What is the Break-Even Point in units?",
		options: [
			"400 units",
			"667 units",
			"1,000 units",
			"1,600 units"
		],
		correctIndex: 2,
		explanation: "BEP = Fixed Cost / (SP - VC) = 40,000 / (100 - 60) = 40,000 / 40 = 1,000 units."
	},
	{
		id: "mcq-hum-2",
		stream: "Humanities",
		subject: "Economics",
		question: "If Marginal Propensity to Consume (MPC) is 0.80, what is the value of the Keynesian investment multiplier k?",
		options: [
			"1.25",
			"2.0",
			"4.0",
			"5.0"
		],
		correctIndex: 3,
		explanation: "k = 1 / (1 - MPC) = 1 / (1 - 0.80) = 1 / 0.20 = 5.0."
	}
];
export { PERIODIC_ELEMENTS as a, HSC_SYLLABUS_CHAPTERS as i, HSC_FORMULAS as n, HSC_MCQ_BANK as r, HSC_CONSTANTS as t };
