import {
  Definition, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Prerequisites, Takeaways, LearningGoals, InlineMath
} from '@/components/textbook';

export default function MagnetismPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Modern Physics · Advanced Topics</div>
      <h1>Magnetism in Condensed Matter</h1>
      <p className="subtitle">
        Magnetism arises from spin — quantum mechanical angular momentum with no classical
        analog. From ferromagnetism to frustrated magnets to quantum spin liquids, magnetic
        materials display a rich variety of quantum phases driven by exchange interactions.
      </p>

      <Prerequisites items={['Solid-state physics (Ch. SS)', 'Statistical mechanics (Ch. S)', 'Quantum mechanics (Ch. 22)', 'Group theory (Ch. GT)']} />

      <LearningGoals items={[
        'Derive the Brillouin function and Curie law for a paramagnet and identify when saturation occurs.',
        'Explain the origin of the exchange interaction and use mean-field theory to compute the Curie temperature T_C.',
        'Derive the magnon dispersion ω_k ∝ k² for a Heisenberg ferromagnet and predict the Bloch T^(3/2) heat capacity.',
        'Distinguish ferromagnetic, antiferromagnetic, and frustrated geometries and explain how frustration produces spin liquids.',
        'Apply Larmor precession to describe NMR signal generation and spatial encoding in MRI.',
      ]} />

      <h2>MG.1 Paramagnetism and Diamagnetism</h2>

      <p>
        In an external field H, a free spin-J atom acquires energy <InlineMath latex="-g_J \mu_B m_J H" />.
        The partition function <InlineMath latex="Z = \sum e^{g_J \mu_B m_J H/k_B T}" /> gives the magnetization (H is written in tesla here, so it stands for μ₀H):
      </p>

      <EqNumbered number="MG.1" latex="M = N g_J \mu_B J\, B_J(x) \qquad \text{where } x = \frac{g_J \mu_B J H}{k_B T} \text{ and } B_J \text{ is the Brillouin function}" />

      <p>
        At high T (x ≪ 1): <InlineMath latex="M \approx N g_J^2 \mu_B^2 J(J+1) H/(3k_B T)" /> — <strong>Curie law</strong>:
        χ = C/T. At low T (x ≫ 1): <InlineMath latex="M \to N g_J \mu_B J" /> (saturation).
      </p>

      <p>
        <strong>Diamagnetism</strong>: all materials have a weak diamagnetic response. The orbital
        response of closed shells to H gives <InlineMath latex="\chi_{\text{dia}} = -\mu_0 n Z e^2\langle r^2\rangle/(6m_e)" /> for n atoms per unit volume (Langevin).
        Negative susceptibility: induced magnetization opposes applied field. Superconductors
        are perfect diamagnets (Meissner effect): χ = −1.
      </p>

      <h2>MG.2 Exchange Interaction and the Heisenberg Model</h2>

      <p>
        Magnetism in solids comes from the <strong>exchange interaction</strong> — a purely
        quantum mechanical effect arising from the overlap of wavefunctions and the Pauli
        exclusion principle. For two electrons on adjacent atoms:
      </p>

      <EqNumbered number="MG.2" latex="H_{\text{ex}} = -2J\, \mathbf{S}_1 \cdot \mathbf{S}_2 \qquad \text{(Heisenberg exchange Hamiltonian)}" />

      <p>
        J &gt; 0: ferromagnetic exchange (parallel spins lower energy — triplet state preferred).
        J &lt; 0: antiferromagnetic exchange (antiparallel spins — singlet preferred).
        Exchange integral: <InlineMath latex="J \sim \left\langle ab\left|\frac{e^2}{4\pi\varepsilon_0 r_{12}}\right|ba\right\rangle" /> (the Coulomb energy with orbitals a and b swapped between the two electrons).
      </p>

      <p>
        The full <strong>Heisenberg model</strong> on a lattice:{' '}
        <InlineMath latex="H = -J\sum_{ij} \mathbf{S}_i \cdot \mathbf{S}_j - g\mu_B H \sum_i S_i^z" />. For J &gt; 0: ferromagnet.
        For J &lt; 0: antiferromagnet. The Ising model (1D solvable): <InlineMath latex="H = -J\sum_i \sigma_i \sigma_{i+1}" />.
      </p>

      <h2>MG.3 Ferromagnetism — Mean-Field Theory</h2>

      <p>
        In mean-field theory, replace <InlineMath latex="\mathbf{S}_j \cdot \mathbf{S}_i \to \langle \mathbf{S}_j\rangle \cdot \mathbf{S}_i = m S_i^z" /> (Weiss molecular
        field approximation). Each spin sees an effective field <InlineMath latex="H_{\text{eff}} = H + \lambda m" /> where{' '}
        <InlineMath latex="\lambda = 2zJ/(g\mu_B)^2" /> is the Weiss constant (z = coordination number).
      </p>

      <p>
        Self-consistency equation: <InlineMath latex="m = B_J\!\left(g\mu_B J H_{\text{eff}}/k_B T\right)" />.
        Curie temperature: <InlineMath latex="T_C = 2zJ\, S(S+1)/(3k_B)" /> (for spin ½: <InlineMath latex="T_C = zJ/(2k_B)" />).
      </p>

      <EqNumbered number="MG.3" latex="T_C = \frac{2zJ\, S(S+1)}{3k_B} \qquad \text{(Curie temperature, mean field)}" />

      <p>
        Below <InlineMath latex="T_C" />: spontaneous magnetization m ≠ 0. Near <InlineMath latex="T_C" />: <InlineMath latex="m \propto (T_C - T)^\beta" /> with mean-field
        β = 1/2. Actual 3D Ising: β ≈ 0.326 (fluctuations matter). Curie-Weiss law above <InlineMath latex="T_C" />:{' '}
        <InlineMath latex="\chi = C/(T - T_C)" />.
      </p>

      <WorkedExample number="MG.1" title="Iron Ferromagnetism — Curie Temperature">
        <p>
          Iron has T_C = 1043 K, spin S = 1, g ≈ 2.2, BCC lattice (z = 8).
          Estimate J from mean-field theory and compare to the actual exchange energy.
        </p>
        <Step label="Mean-field:">T_C = 2zJ S(S+1)/(3k_B). With S=1, z=8: T_C = 2×8×J×2/(3×1.38×10⁻²³).</Step>
        <Step label="Solve for J:">J = 3k_B T_C/(2zS(S+1)) = 3×1.38×10⁻²³×1043/(2×8×1×2) = 4.31×10⁻²⁰/32 = 1.35×10⁻²¹ J = 0.0084 eV.</Step>
        <Step label="Compare:">This is the effective exchange per bond. Mean-field theory ignores fluctuations, so for a given J it predicts too high a T_C. Working backward from the measured T_C therefore gives a J that is somewhat too small. Iron&apos;s electrons are also not fully localized, so a single nearest-neighbor J is only a rough description.</Step>
        <Step label="Spin waves:">The low-T excitations of a ferromagnet are magnons — collective spin-wave modes with dispersion ω_k ∝ k² (quadratic, unlike phonons which are linear). Magnon contribution to heat capacity: C_V ∝ T^(3/2) (Bloch T^(3/2) law).</Step>
      </WorkedExample>

      <h2>MG.4 Antiferromagnetism and Frustration</h2>

      <p>
        For J &lt; 0 on a bipartite lattice (two sublattices A and B), the ground state has
        spins on A pointing up and B pointing down — <strong>antiferromagnetism</strong>.
        Néel temperature <InlineMath latex="T_N = 2z|J|S(S+1)/(3k_B)" /> (same formula as <InlineMath latex="T_C" />).
        Neutron scattering (magnetic Bragg peaks) detects the antiferromagnetic order.
      </p>

      <p>
        <strong>Geometric frustration</strong>: on a triangular or kagome lattice, you cannot
        simultaneously satisfy all antiferromagnetic bonds. For three spins on a triangle:
        two can be antiparallel but the third cannot be antiparallel to both. Often the spins compromise (on the triangular lattice they settle 120° apart), but strong frustration can suppress order altogether and give rise to:
      </p>

      <p>
        <strong>Spin liquid</strong>: highly entangled state with no long-range order even at
        T = 0. Ground state is a superposition of many configurations (resonating valence bonds,
        proposed by Anderson in 1973 and applied to high-<InlineMath latex="T_c" /> superconductors in 1987). Characterized by fractional excitations
        (spinons) and topological order. Candidate materials: herbertsmithite (ZnCu₃(OH)₆Cl₂),
        RVB models of cuprate superconductors.
      </p>

      <h2>MG.5 Spin Dynamics and NMR</h2>

      <p>
        A spin in a magnetic field H precesses (Larmor precession):
      </p>

      <EqNumbered number="MG.4" latex="\frac{d\mathbf{S}}{dt} = \gamma\, \mathbf{S} \times \mathbf{H} \qquad \text{(Larmor precession, } \gamma = \text{gyromagnetic ratio)}" />

      <p>
        For protons: γ = 2.675×10⁸ rad/(s·T) → Larmor frequency <InlineMath latex="\nu_L = \gamma H/(2\pi)" />.
        At H = 3 T (clinical MRI): <InlineMath latex="\nu_L = 127" /> MHz (RF range).
      </p>

      <p>
        <strong>NMR (Nuclear Magnetic Resonance):</strong> RF pulse at <InlineMath latex="\nu_L" /> tips the magnetization.
        Relaxation times T₁ (longitudinal, spin-lattice) and T₂ (transverse, spin-spin) encode
        local chemical environment. <strong>MRI</strong> adds a gradient field to encode spatial
        position in the Larmor frequency: frequency encodes location. Fourier transform of FID
        (free induction decay) → image. Nobel Prizes: Bloch & Purcell 1952, Lauterbur &
        Mansfield 2003.
      </p>

      <Definition number="MG.1" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Magnetization is material response:</strong> it is not the same quantity as applied H or total B.</li>
          <li><strong>Exchange is quantum mechanical:</strong> ferromagnetism is not caused by classical dipole alignment alone.</li>
          <li><strong>Domains reduce magnetic energy:</strong> a demagnetized sample can still have ordered domains.</li>
          <li><strong>Curie temperature marks collective order:</strong> above it, thermal disorder destroys spontaneous magnetization.</li>
        </ul>
      </Definition>

      <PracticeProblems section="MG.1–MG.5 Magnetism">
        <InteractiveProblem n={1}
          ask="the exchange integral J" difficulty="easy"
          answer={0.2} unit="meV" tolerance={0.1}
          hints={['From mean-field: T_C = 2zJS(S+1)/(3k_B), solve for J with z=12, S=7/2, T_C=292 K', 'J = 3k_B T_C / (2 × 12 × (7/2) × (9/2)); convert joules to eV by dividing by 1.6×10⁻¹⁹']}
          problemText="Gadolinium (J = 7/2, g = 2) has T_C = 292 K. Use the mean-field Curie-Weiss formula T_C = 2zJS(S+1)/(3k_B) with z = 12 to estimate the exchange integral J in meV."
          solution={<>Curie-Weiss law: χ = C/(T−T_C) above T_C. Plot 1/χ vs T → straight line with x-intercept at T_C and slope 1/C. Curie constant C = Nμ₀g²μ_B²J(J+1)/(3k_B) per mole. For Gd (S=7/2, L=0, J=7/2, g=2): C = 6.02×10²³×4π×10⁻⁷×4×(9.274×10⁻²⁴)²×(7/2)(9/2)/(3×1.38×10⁻²³) ≈ 9.9×10⁻⁵ m³·K/mol (7.9 emu·K/mol). T_C(Gd) = 292 K (measured). From Curie-Weiss: T_C = 2zJS(S+1)/(3k_B). For HCP Gd (z=12): J = 3×1.38×10⁻²³×292/(2×12×7/2×9/2) = 1.21×10⁻²⁰/378 = 3.2×10⁻²³ J = 0.2 meV. This is the nearest-neighbor RKKY exchange (itinerant electrons mediate the 4f-4f interaction): J_RKKY ∝ cos(2k_F r)/(k_F r)³ — oscillatory with distance. Measurements: χ vs T measured by SQUID (superconducting quantum interference device), sensitive to 10⁻¹² emu.</>}>
          Gadolinium (Gd³⁺, J = 7/2, g = 2) has T_C = 292 K. Use the Curie-Weiss law to estimate the exchange integral J for a z = 12 lattice. What is the Curie constant?
        </InteractiveProblem>

        <Problem n={2} difficulty="medium"
          solution={<>Spin wave (magnon) dispersion for Heisenberg ferromagnet H = −J Σ S_i·S_j. Linear spin-wave theory: expand around classical ferromagnetic ground state |↑↑...↑⟩. Holstein-Primakoff: S+ = √(2S) a (for S=1/2: S+ = a, Sz = 1/2 − a†a). Magnon dispersion: ℏω_k = 2zSJ(1−γ_k) where γ_k = (1/z)Σ_δ e^(ik·δ) (structure factor, δ=nearest neighbor vectors). At small k (long wavelength): γ_k ≈ 1 − (ka)²/6 (for simple cubic, z = 6) → ℏω_k = 2SJ(ka)². Quadratic dispersion ω ∝ k² (contrast phonons: ω = ck, linear). Magnon density of states: g(ω) ∝ ω^(1/2) (in 3D, from ω ∝ k²). Heat capacity: C = dU/dT where U = ∫ℏω g(ω) n_B(ω) dω, n_B = 1/(e^(ℏω/k_B T)−1). For ω ∝ k²: C ∝ T^(3/2) (Bloch T^(3/2) law). For k → 0: ω_k → 0 (Goldstone mode from broken O(3) symmetry). This is why ferromagnets have T^(3/2) heat capacity at low T, unlike antiferromagnets (linear dispersion → T³).</>}>
          Derive the magnon dispersion ω_k ∝ k² for a Heisenberg ferromagnet and show that the low-temperature heat capacity is C ∝ T^(3/2).
        </Problem>

        <InteractiveProblem n={3}
          ask="the proton Larmor frequency at 3 T, for γ = 2.675×10⁸ rad/(s·T)" difficulty="medium"
          answer={127.7} unit="MHz" tolerance={0.02}
          hints={['Larmor frequency: ν_L = γH₀/(2π) with γ = 2.675×10⁸ rad/(s·T)', 'At H₀ = 3 T: ν_L = 2.675×10⁸ × 3 / (2π)']}
          problemText="Calculate the proton Larmor frequency (in MHz) at a clinical MRI field of H₀ = 3 T, given γ = 2.675×10⁸ rad/(s·T)."
          solution={<>MRI signal: magnetization M₀ = χ H₀ ∝ H₀/T. At H₀ = 3 T: ν_L = γ H₀/(2π) = 2.675×10⁸×3/(2π) = 127.7 MHz. Signal (from Faraday induction): V ∝ ω_L M₀ ∝ H₀². SNR ∝ H₀^(7/4) (including noise from coil resistance). At H₀=7T (research): SNR ∝ (7/3)^(7/4) = 2.33^(7/4) ≈ 4.4× better than 3T. Spatial encoding: gradient G_z applied → ν(z) = γ(H₀+G_z z)/(2π). RF pulse at ν(z₀) → selects slice at z₀. Phase encoding: gradient G_y for time τ → phase = γ G_y y τ. Frequency encoding: G_x during readout → ν(x) = γ(H₀+G_x x)/(2π). FID signal: S(t) = ∫∫ ρ(x,y) e^(iγG_x x t) e^(iφ_y(y)) e^(−t/T₂*) dx dy. 2D Fourier transform → image. Resolution: Δx = 2π/(γ G_x T_acq). For G_x = 10 mT/m, T_acq = 10 ms: Δx = 2π/(2.675×10⁸×0.01×0.01) = 0.23 mm.</>}>
          Explain the physics of MRI. How does spatial encoding work? Why does the signal scale as H₀²? What is achievable resolution at 3 T?
        </InteractiveProblem>

        <Problem n={4} difficulty="hard"
          solution={<>Kitaev honeycomb model: spin-1/2 on a honeycomb lattice. H = −J_x Σ_x σ^x_j σ^x_k − J_y Σ_y σ^y_j σ^y_k − J_z Σ_z σ^z_j σ^z_k. Each bond has a direction-dependent Ising-like coupling. Exact solution: write each spin with four Majorana fermions b^x, b^y, b^z and c, as σ^α_j = i b^α_j c_j. Define link variables u_(jk) = i b^α_j b^α_k for each α-type bond (conserved quantities, Z₂ gauge field). In the flux-free sector (u=+1): H_Majorana = free Majorana fermion hopping. Dispersion: for J_x=J_y=J_z=J: Dirac cones at K, K' points (gapless). For J_z ≫ J_x,J_y: gapped phase. When a magnetic field opens a gap in the gapless phase, its vortices become non-Abelian anyons. Candidate materials: α-RuCl₃, Na₂IrO₃ (strong spin-orbit, honeycomb), although both order magnetically at low temperature. Signatures: fractionalization of neutron scattering response (no magnon peak), spin-1/2 continuum. The model is due to Kitaev (2006).</>}>
          Describe the Kitaev honeycomb model and its exact solution via Majorana fermions. Why is this a quantum spin liquid and which materials come close to it?
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Paramagnetism: M = N gμ_B J B_J(x). Curie law χ = C/T at high T. Saturation at low T.',
        'Exchange interaction J: J>0 ferromagnet, J<0 antiferromagnet. From wavefunction overlap + Pauli.',
        'Curie temperature: T_C = 2zJS(S+1)/(3k_B) from mean field. Curie-Weiss: χ = C/(T−T_C).',
        'Magnon dispersion: ω ∝ k² (ferromagnet). Low-T heat capacity C ∝ T^(3/2) (Bloch).',
        'Frustration (triangular/kagome): can suppress long-range order → quantum spin liquid, fractional excitations.',
        'Larmor precession: dS/dt = γS×H. NMR/MRI uses ω_L = γH to probe matter.',
      ]} />
    </div>
  );
}
