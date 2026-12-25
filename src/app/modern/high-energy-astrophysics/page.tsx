import {
  Definition, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Prerequisites, Takeaways, LearningGoals, InlineMath
} from '@/components/textbook';

export default function HighEnergyAstrophysicsPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Modern Physics · Advanced Topics</div>
      <h1>High-Energy Astrophysics & Compact Objects</h1>
      <p className="subtitle">
        Neutron stars, black holes, gamma-ray bursts, and cosmic rays are laboratories
        for extreme physics — densities beyond nuclear, magnetic fields 10¹⁵ G,
        relativistic jets, and particle energies 10²⁰ eV. These objects probe GR,
        nuclear physics, plasma physics, and particle physics simultaneously.
      </p>

      <Prerequisites items={['General relativity (Ch. GR)', 'Nuclear physics (Ch. N)', 'Astrophysics (Ch. AS)', 'Statistical mechanics (Ch. S)']} />

      <LearningGoals items={[
        'Apply the TOV equation to neutron stars and explain how the nuclear equation of state determines M_max.',
        'Compute the surface magnetic field, characteristic age, and spindown luminosity of a pulsar from P and Ṗ.',
        'Derive the Eddington luminosity and compute the Eddington accretion rate for a compact object.',
        'Describe the Kerr metric, the ergosphere, and the Penrose process for extracting black hole rotational energy.',
        'Derive the GZK cutoff energy and estimate the maximum distance from which UHECR can reach Earth.',
      ]} />

      <h2>HEA.1 Neutron Stars</h2>

      <p>
        Neutron stars (NS): stellar remnants with <InlineMath latex="M \sim 1.4\,M_\odot" /> compressed to R ~ 12 km.
        Central density <InlineMath latex="\rho \sim 5\text{–}10\,\rho_{\text{nuc}}" /> (<InlineMath latex="\rho_{\text{nuc}} = 2.7\times 10^{14}\ \text{g/cm}^3" />). Supported by neutron
        degeneracy pressure (Fermi pressure of neutrons + nuclear interactions).
      </p>

      <p>
        <strong>Tolman-Oppenheimer-Volkoff (TOV) equation</strong>: the GR analog of hydrostatic equilibrium:
      </p>

      <EqNumbered number="HEA.1" latex="\frac{dP}{dr} = -\frac{G}{r^2}\,\frac{\left(\rho + P/c^2\right)\left(M + 4\pi r^3 P/c^2\right)}{1 - 2GM/(rc^2)} \qquad \text{(TOV)}" />

      <p>
        The factors (ρ + P/c²) and (1 − 2GM/(rc²)) are GR corrections — absent in Newtonian gravity.
        Maximum NS mass (Oppenheimer-Volkoff limit): <InlineMath latex="M_{\text{max}}" /> depends on the nuclear equation of state (EOS).
        Observed: J0348+0432, <InlineMath latex="M = 2.01\,M_\odot" />; PSR J0952-0607, <InlineMath latex="M \approx 2.35\,M_\odot" /> — constrains EOS.
        Minimum mass for a black hole (after NS collapse): <InlineMath latex="M > M_{\text{max}} \sim 2.3\,M_\odot" />.
      </p>

      <Definition number="HEA.1" title="Pulsar">
        A rapidly rotating NS with a strong magnetic field B ~ 10⁸–10¹⁵ G.
        Rotation frequency: up to f = 716 Hz (PSR J1748-2446ad). Lighthouse model:
        a misaligned rotating magnetic dipole radiates and sweeps a beam across Earth.
        Pulsar period derivative Ṗ gives the spindown luminosity:
        L_sd = 4π²IṖ/P³ (I = NS moment of inertia ~ 10⁴⁵ g·cm²).
        Surface magnetic field: B = 3.2×10¹⁹ √(PṖ) Gauss. Pulsars are the most accurate
        clocks in nature (stability 10⁻¹⁴ — rivaling atomic clocks at long timescales).
      </Definition>

      <h2>HEA.2 Accretion and X-ray Binaries</h2>

      <p>
        Accretion onto compact objects converts gravitational potential energy to radiation.
        Efficiency η = ΔE/Mc²:
      </p>

      <EqNumbered number="HEA.2" latex="L = \eta \dot M c^2 \qquad \eta_{\text{NS}} \approx \frac{GM}{Rc^2} \approx 0.2, \quad \eta_{\text{BH}} \approx 0.06\text{–}0.42\ \text{(depends on spin)}" />

      <p>
        For a 1.4 M☉ NS (R = 10 km): η ≈ 0.2 — 20% mass-to-energy conversion.
        Compare: nuclear fusion <InlineMath latex="\eta_{\text{nuc}} \approx 0.007" /> (0.7%). Accretion is the most efficient
        known energy source (after matter-antimatter annihilation η = 1).
      </p>

      <p>
        <strong>Eddington luminosity</strong>: maximum luminosity before radiation pressure
        exceeds gravity (for electron scattering opacity):{' '}
        <InlineMath latex="L_{\text{Edd}} = 4\pi G M m_p c/\sigma_T = 1.26\times 10^{38}\ \text{erg/s} \times (M/M_\odot)" />. Above <InlineMath latex="L_{\text{Edd}}" />: super-Eddington
        accretion (jets, winds). ULX sources (ultra-luminous X-ray): <InlineMath latex="L > L_{\text{Edd}}" /> for M = 1 M☉ —
        either super-Eddington accretion or intermediate-mass BHs.
      </p>

      <WorkedExample number="HEA.1" title="Crab Pulsar Energy Budget">
        <p>
          The Crab pulsar (PSR B0531+21): P = 33.1 ms, Ṗ = 4.22×10⁻¹³ s/s.
          Calculate B_surface, age, and spindown luminosity. Compare to the Crab Nebula luminosity.
        </p>
        <Step label="Magnetic field:">B = 3.2×10¹⁹ √(PṖ) G = 3.2×10¹⁹ √(33.1×10⁻³ × 4.22×10⁻¹³) G = 3.2×10¹⁹ √(1.40×10⁻¹⁴) G = 3.2×10¹⁹ × 1.18×10⁻⁷ G ≈ 3.8×10¹² G. Magnetar range: B ~ 10¹⁴–10¹⁵ G (1000× stronger). The Crab is a normal young pulsar.</Step>
        <Step label="Characteristic age:">τ_c = P/(2Ṗ) = 33.1×10⁻³/(2 × 4.22×10⁻¹³) s = 3.92×10¹⁰ s ≈ 1240 yr. Actual age: SN1054 → age = 971 yr (as of 2025). Good agreement (the formula assumes the pulsar was born spinning much faster than now; it was not quite, so the estimate comes out too old).</Step>
        <Step label="Spindown luminosity:">L_sd = 4π²I Ṗ/P³ = 4π² × 10⁴⁵ g·cm² × 4.22×10⁻¹³ / (33.1×10⁻³)³ = 4π² × 4.22×10³² / 3.63×10⁻⁵ erg/s ≈ 4.5×10³⁸ erg/s = 1.2×10⁵ L_☉. This is the rotational kinetic energy being radiated.</Step>
        <Step label="Nebula luminosity:">Crab Nebula: L_Neb ≈ 1.3×10³⁸ erg/s (synchrotron + optical + X-ray). L_sd/L_Neb ≈ 3.5 — the pulsar wind carries about 3× the radiated nebula luminosity (rest goes into accelerating the remnant). The Crab pulsar is the engine of the Crab Nebula — confirmed by the pulsar-powered nebula (PWN) model. Discovery (1968): first identified pulsar inside a supernova remnant, establishing NS as SN remnants.</Step>
      </WorkedExample>

      <h2>HEA.3 Black Hole Physics</h2>

      <p>
        <strong>Schwarzschild BH</strong>: <InlineMath latex="ds^2 = -(1 - r_s/r)c^2dt^2 + dr^2/(1 - r_s/r) + r^2 d\Omega^2" />.
        Event horizon at <InlineMath latex="r = r_s = 2GM/c^2" />. Last stable circular orbit (ISCO): <InlineMath latex="r_{\text{ISCO}} = 3r_s = 6GM/c^2" />{' '}
        (Schwarzschild). Efficiency of accretion: <InlineMath latex="\eta = 1 - E_{\text{ISCO}}/mc^2 = 1 - \sqrt{8/9} \approx 5.7\%" />.
      </p>

      <p>
        <strong>Kerr BH</strong> (rotating): ergosphere at <InlineMath latex="r = r_s" /> (equator), ISCO shrinks.
        Penrose process: extract energy from BH by splitting particle in ergosphere —
        one fragment falls in, the other escapes with more energy than the original.
        Maximum extractable rotational energy: 29% of <InlineMath latex="M_{\text{BH}} c^2" />. Blandford-Znajek mechanism:
        magnetic field threading a spinning BH drives relativistic jets.
      </p>

      <p>
        <strong>Supermassive BHs</strong>: M = 10⁶–10¹⁰ M☉ in galactic nuclei (AGN, quasars).
        M87* image (Event Horizon Telescope, 2019): M = 6.5×10⁹ M☉, <InlineMath latex="r_s" /> = 19 billion km,
        shadow diameter ≈ 40 μas — resolved at radio wavelengths.
        Sgr A* (Milky Way center): M = 4.15×10⁶ M☉, image released 2022.
      </p>

      <h2>HEA.4 Gamma-Ray Bursts and Cosmic Rays</h2>

      <p>
        <strong>Gamma-ray bursts (GRBs)</strong>: brightest electromagnetic events in the universe.
        E ~ 10⁵¹–10⁵³ erg (isotropic equivalent), duration 0.1–1000 s.
        Short GRBs (&lt; 2 s): binary NS/NS or NS/BH mergers — confirmed by GW170817.
        Long GRBs (&gt; 2 s): collapsar model — rapidly rotating massive star core collapse,
        forming a BH + accretion disk + relativistic jet (Lorentz factor Γ ~ 300).
        Internal shocks: variability in jet → shocks → γ-ray emission (prompt).
        External shock (afterglow): jet decelerates in ISM → X-ray/optical/radio.
      </p>

      <p>
        <strong>Fireball model</strong>: opacity problem solved if jet is ultra-relativistic (Γ &gt; 100):
        comoving photon energy E' = E/Γ drops below pair-production threshold.
        Compactness parameter: <InlineMath latex="\ell = \sigma_T L/(4\pi R\, m_e c^3)" /> — requires Γ ≥ 100 to give ℓ &lt; 1 (transparent).
      </p>

      <p>
        <strong>Ultra-high-energy cosmic rays</strong> (UHECR): E &gt; 10¹⁸ eV (EeV).
        GZK cutoff (Greisen-Zatsepin-Kuzmin, 1966): protons above 5×10¹⁹ eV interact with CMB
        photons: <InlineMath latex="p + \gamma_{\text{CMB}} \to \Delta^+ \to n + \pi^+" /> — lose energy over ~50 Mpc.
        Sources: AGN, magnetars, NS mergers (uncertain). Air shower experiments:
        Auger Observatory (Argentina), Telescope Array (Utah).
        Maximum energy from acceleration: <InlineMath latex="E_{\text{max}} = ZeBR" /> (Hillas criterion, B = field, R = size).
      </p>

      <Definition number="HEA.2" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Nonthermal spectra are common:</strong> high-energy sources often need synchrotron or inverse-Compton models.</li>
          <li><strong>Compactness sets timescales:</strong> rapid variability implies small emitting regions.</li>
          <li><strong>Accretion efficiency can exceed fusion:</strong> gravity near compact objects is an enormous energy source.</li>
          <li><strong>Jets are relativistic:</strong> beaming can make luminosities appear much larger along the line of sight.</li>
        </ul>
      </Definition>

      <PracticeProblems section="HEA.1–HEA.4 High-Energy Astrophysics">
        <InteractiveProblem n={1}
          ask="the Eddington luminosity" difficulty="easy"
          answer={1.26e32} unit="W" tolerance={0.05}
          hints={[
            'L_Edd = 4πGMm_pc/σ_T. A convenient form: L_Edd = 1.26×10³¹ × (M/M_☉) W.',
            'For M = 10 M_☉, multiply 1.26×10³¹ W by 10 to get L_Edd in watts.',
          ]}
          problemText="Derive the Eddington luminosity for a 10 M☉ black hole. Express your answer in watts. Then estimate the Eddington accretion rate for η = 0.1 and how long it would take to grow a 10⁹ M☉ quasar starting from 1 M☉."
          solution={<>Eddington luminosity and accretion. L_Edd = 4πGMm_pc/σ_T. A useful form is L_Edd = 1.26×10³⁸ (M/M_☉) erg/s = 1.26×10³¹ (M/M_☉) W. For M = 10 M_☉: L_Edd = 1.26×10³² W = 1.26×10³⁹ erg/s. Maximum Eddington accretion rate for η=0.1: Ṁ_Edd = L_Edd/(ηc²) = 1.26×10³²/(0.1×9×10¹⁶) = 1.4×10¹⁶ kg/s ≈ 2.2×10⁻⁷ M_☉/yr for a 10 M_☉ black hole. Because Ṁ_Edd ∝ M, exponential growth has a Salpeter e-folding time of about 4.5×10⁷ yr for η=0.1. Growing by 10⁹ in mass needs ln(10⁹)=20.7 e-folds, roughly 9×10⁸ yr, implying early quasars need large seeds, sustained near-Eddington accretion, or super-Eddington phases.</>}>
          Derive the Eddington luminosity for a 10 M_☉ black hole. What accretion rate does this imply? How long would it take to grow a 10⁹ M_☉ quasar starting from 1 M_☉?
        </InteractiveProblem>

        <Problem n={2} difficulty="medium"
          solution={<>TOV equation for neutron star mass limit. At the center (r→0): M(r) ≈ 4πρ_c r³/3. For a uniform-density star (ρ = const, P varying), TOV gives: P(r) = ρc²[(1-2GM r²/(R³c²))^(1/2) - (1-2GM/Rc²)^(1/2)] / [3(1-2GM/Rc²)^(1/2) - (1-2GM r²/(R³c²))^(1/2)]. Central pressure diverges when denominator → 0: (1-2GM/Rc²)^(1/2) = 1/3 → 2GM/Rc² = 8/9 → R = 9GM/(4c²) = 9r_s/8. This is the Buchdahl limit: any self-gravitating star must have R &gt; 9GM/(4c²) = 1.125r_s. For NS: Oppenheimer and Volkoff found M_max ~ 0.7 M_☉ for neutrons that do not interact, but realistic EOS with nuclear repulsion give 2-3 M_☉. For stiff EOS (high P at high ρ): larger M_max. For soft EOS: smaller M_max. GW170817 neutron star merger: chirp mass + tidal deformability parameter Λ (ratio of induced quadrupole to tidal field) constrain R ≈ 11-13 km and M_max ≲ 2.2 M_☉ (the merger remnant collapsed to a black hole). This rules out very soft EOS (like free quark matter with no interaction).</>}>
          Discuss the Tolman-Oppenheimer-Volkoff equation and the neutron star maximum mass. What is the Buchdahl limit and how do GW observations constrain the nuclear equation of state?
        </Problem>

        <InteractiveProblem n={3}
          ask="the cutoff energy, for M_Δ = 1.232 GeV, m_p = 0.938 GeV and T = 2.725 K" difficulty="medium"
          answer={2.5e20} unit="eV" tolerance={0.10}
          hints={[
            'Use threshold condition E_p E_γ = (M_Δ² - m_p²)c⁴/4 for head-on collision. M_Δ = 1.232 GeV, m_p = 0.938 GeV.',
            'CMB photon energy: E_γ ~ 2.7 k_B T_CMB ≈ 6.3×10⁻⁴ eV. Compute (M_Δ²-m_p²)×10¹⁸ eV² and divide by 4E_γ.',
          ]}
          problemText="Derive the GZK cutoff energy for cosmic ray protons interacting with CMB photons via p + γ → Δ⁺(1232). Use M_Δ = 1.232 GeV, m_p = 0.938 GeV, and CMB temperature 2.725 K. Express your answer in eV."
          solution={<>GZK cutoff calculation: CMB photons at T = 2.725 K have energy E_CMB ~ 2.7k_B T ~ 6.3×10⁻⁴ eV. Pion production threshold: p + γ → Δ⁺(1232) → p + π⁰ or n + π⁺. Delta resonance mass M_Δ = 1.232 GeV. Threshold condition in CM frame: s = (M_Δc²)² = (E_p + E_γ)² - (p_p + p_γ)²c² ≈ 2E_p E_γ(1-cosθ) + m_p²c⁴. Head-on collision (cosθ=-1): 2E_p E_γ × 2 = M_Δ²c⁴ - m_p²c⁴. E_p^(GZK) = (M_Δ²-m_p²)c⁴/(4E_γ) = ((1.232)²-(0.938)²)×10¹⁸ eV² / (4 × 6.3×10⁻⁴ eV) = (1.518-0.880)×10¹⁸ / (2.52×10⁻³) eV = 6.38×10¹⁷/2.52×10⁻³ eV ≈ 2.5×10²⁰ eV. Above this energy, the proton loses ~20% energy per interaction. Mean free path ~ 1/(n_CMB σ_Δ) ~ 6 Mpc. The CMB also has rarer photons of higher energy, so losses already set in near 5×10¹⁹ eV, the value usually quoted for the cutoff. Sources above 5×10¹⁹ eV must be within ~50 Mpc — the GZK horizon. Auger and Telescope Array both see the flux drop steeply near this energy, although the sources running out of accelerating power could also contribute. There are hints of an excess around the nearby AGN Centaurus A (3.8 Mpc).</>}>
          Derive the GZK cutoff energy for cosmic ray protons interacting with CMB photons. What is the &quot;GZK horizon&quot; — the maximum distance from which UHECR can reach Earth?
        </InteractiveProblem>

        <Problem n={4} difficulty="hard"
          solution={<>Pulsar timing and gravitational wave background: millisecond pulsars (MSP) have P ~ 1-10 ms, Ṗ ~ 10⁻²⁰ s/s (recycled by accretion). Timing residual: deviation of pulse arrival time from the model. A GW background h(t,Ω̂) causes correlated timing residuals between pulsars i,j. Cross-correlation: C(ζ_ij) depends on the angular separation ζ_ij between pulsars — the Hellings-Downs curve: Γ(ζ) = ½ + (3/2)x[ln x − 1/6] + δ(ζ)/2, with x = (1 − cos ζ)/2. GW background spectrum: h_c(f) (characteristic strain). NANOGrav 15-year dataset (2023): 68 pulsars, baseline 15 yr, cadence ~monthly. Detected GWB: h_c ~ 2.4×10⁻¹⁵ at f = 1/yr, spectral index consistent with SMBH binary background (h_c ~ f^(-2/3)). Significance: Hellings-Downs angular correlation measured at 3σ → 4σ, strong evidence of GW origin. Signal consistent with population of SMBH binaries at z=1-3. Possible contributions: cosmic strings, inflation, phase transitions. Future with SKA (Square Kilometer Array): 10× more pulsars, 100× better sensitivity → identify individual SMBH binaries above the confusion noise.</>}>
          Explain pulsar timing arrays as gravitational wave detectors. What is the Hellings-Downs correlation? Describe the NANOGrav 2023 detection of the gravitational wave background.
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'TOV equation: GR hydrostatic equilibrium. NS mass limit ~ 2-3 M_☉ (EOS dependent). Tidal deformability constrains EOS.',
        'Pulsars: rotating magnetized NS. B = 3.2×10¹⁹√(PṖ) G. L_sd = 4π²IṖ/P³. Most accurate natural clocks.',
        'Accretion efficiency: η ~ 6-42% for BH (vs 0.7% for fusion). L_Edd = 1.26×10³⁸(M/M_☉) erg/s.',
        'Kerr BH: ergosphere, Penrose process (29% rotational energy extractable), Blandford-Znajek jet mechanism.',
        'GRBs: short = NS mergers (GW170817 confirmed). Long = collapsars, Γ ~ 300, E ~ 10⁵² erg. Internal shock model.',
        'GZK cutoff: E_GZK ~ 5×10¹⁹ eV. UHECR from >10²⁰ eV must originate within ~50 Mpc (GZK horizon).',
      ]} />
    </div>
  );
}
