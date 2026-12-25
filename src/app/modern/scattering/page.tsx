import {
  Definition, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Prerequisites, Takeaways, LearningGoals, InlineMath
} from '@/components/textbook';

export default function ScatteringPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Modern Physics · Upper Division</div>
      <h1>Scattering Theory</h1>
      <p className="subtitle">
        Scattering is how we probe the structure of matter — from Rutherford discovering the
        nucleus to the LHC discovering the Higgs. The formal theory of quantum scattering
        connects asymptotic states to the S-matrix, and produces Feynman diagrams in the
        relativistic limit.
      </p>

      <Prerequisites items={['Quantum mechanics (Ch. 22)', 'Green\'s functions (Ch. GF)', 'Angular momentum (Ch. SP)']} />

      <LearningGoals items={[
        'Define the scattering amplitude f(θ) and relate it to the differential cross section dσ/dΩ = |f|².',
        'Apply the Born approximation to compute scattering amplitudes as Fourier transforms of the potential.',
        'Expand the scattering amplitude in partial waves, extract phase shifts δₗ, and apply the optical theorem.',
        'Derive the Breit-Wigner resonance formula and explain why nuclear resonances can have σ ≫ πR².',
        'Write down the Lippmann-Schwinger equation for the T-matrix and relate its Born expansion to Feynman diagrams.',
      ]} />

      <h2>SC.1 Scattering Formalism</h2>

      <p>
        A particle of momentum ℏk is scattered by a potential V(r), localized near the origin.
        Far from the target, the wavefunction is:
      </p>

      <EqNumbered number="SC.1" latex="\psi(\mathbf{r}) \to e^{i\mathbf{k}\cdot\mathbf{r}} + f(\mathbf{k}, \mathbf{k}')\, \frac{e^{ikr}}{r} \qquad \text{(asymptotic scattered wave)}" />

      <p>
        where f(k, k&apos;) is the <strong>scattering amplitude</strong> (k&apos; = k r̂). The differential
        cross section is:
      </p>

      <EqNumbered number="SC.2" latex="\frac{d\sigma}{d\Omega} = |f(\theta, \phi)|^2 \qquad \text{(differential cross section)}" />

      <p>
        Total cross section: <InlineMath latex="\sigma_{\text{total}} = \int |f|^2\, d\Omega" />. The optical theorem relates <InlineMath latex="\sigma_{\text{total}}" /> to the
        forward scattering amplitude:
      </p>

      <EqNumbered number="SC.3" latex="\sigma_{\text{total}} = \frac{4\pi}{k}\, \operatorname{Im} f(\theta = 0) \qquad \text{(optical theorem)}" />

      <p>
        This is exact — it follows from unitarity of the S-matrix: probability is conserved.
        Physically: the forward scattered wave must interfere destructively with the incident
        wave to remove probability from the forward beam (shadow scattering).
      </p>

      <h2>SC.2 Born Approximation</h2>

      <p>
        For a weak potential V ≪ typical kinetic energies, the Born approximation gives:
      </p>

      <EqNumbered number="SC.4" latex="f(\mathbf{q}) = -\frac{m}{2\pi\hbar^2} \int e^{-i\mathbf{q}\cdot\mathbf{r}}\, V(\mathbf{r})\, d^3r = -\frac{m}{2\pi\hbar^2}\, \tilde{V}(\mathbf{q})" />

      <p>
        where q = k&apos; − k is the momentum transfer (|q| = 2k sin(θ/2)).
        The scattering amplitude is the Fourier transform of V at the momentum transfer.
      </p>

      <p>
        For Coulomb potential <InlineMath latex="V = Ze^2/(4\pi\varepsilon_0 r)" />: <InlineMath latex="\tilde{V}(q) = Ze^2/(\varepsilon_0 q^2)" />.
        Born cross section: <InlineMath latex="\dfrac{d\sigma}{d\Omega} = \dfrac{\left(\frac{2mZe^2}{4\pi\varepsilon_0\hbar^2}\right)^2}{(2k\sin(\theta/2))^4} = \left(\dfrac{Ze^2}{16\pi\varepsilon_0 E}\right)^2 \dfrac{1}{\sin^4(\theta/2)}" />.
        This is the <strong>Rutherford formula</strong> — and it happens to be exact for Coulomb scattering: summing all the higher-order terms changes only the phase of f, not |f|².
      </p>

      <h2>SC.3 Partial Waves</h2>

      <p>
        For a spherically symmetric potential V(r), expand in angular momentum eigenstates.
        The scattering amplitude:
      </p>

      <EqNumbered number="SC.5" latex="f(\theta) = \frac{1}{k} \sum_l (2l+1)\, e^{i\delta_l} \sin\delta_l\, P_l(\cos\theta) \qquad \text{(partial wave expansion)}" />

      <p>
        where δₗ is the <strong>phase shift</strong> of the l-th partial wave — the phase
        acquired relative to free propagation. The partial wave cross section:
      </p>

      <EqNumbered number="SC.6" latex="\sigma_l = \frac{4\pi}{k^2}(2l+1) \sin^2\delta_l \le \frac{4\pi}{k^2}(2l+1) \qquad \text{(unitarity bound)}" />

      <p>
        <strong>Resonances</strong>: when δₗ passes through π/2, the partial wave cross section
        reaches its maximum (unitarity limit). A Breit-Wigner resonance at energy <InlineMath latex="E_r" /> with
        width Γ:
      </p>

      <EqNumbered number="SC.7" latex="\sigma_l(E) \approx \frac{4\pi}{k^2}(2l+1)\, \frac{\Gamma^2/4}{(E - E_r)^2 + \Gamma^2/4} \qquad \text{(Breit-Wigner resonance)}" />

      <WorkedExample number="SC.1" title="S-wave Scattering from a Hard Sphere">
        <p>
          Find the s-wave phase shift and cross section for a hard sphere of radius a
          (V = ∞ for r &lt; a, 0 for r &gt; a) at low energy ka ≪ 1.
        </p>
        <Step label="Radial equation:">For l=0, the radial equation gives u(r) = r ψ_0(r). Outside: u = A sin(kr + δ₀). At r=a: u(a) = 0 → ka + δ₀ = nπ → δ₀ = −ka (for small ka).</Step>
        <Step label="Scattering length:">Define the scattering length <InlineMath latex="a_s = -\lim_{k\to 0} \delta_0/k = a" /> (positive for hard sphere). Low-energy limit: f ≈ −a_s = −a. σ_total = 4πa² (at low energy, four times the geometric cross section!).</Step>
        <Step label="Physical:">The factor of 4 arises because quantum diffraction occurs in all directions, not just the shadow. At ka ≫ 1 (high energy): σ → 2πa² (πa² reflected off the sphere + πa² diffracted to cast its shadow).</Step>
        <Step label="Universality:">All short-range potentials with the same scattering length a_s have the same low-energy cross section σ → 4πa_s². The scattering length fully characterizes low-energy scattering — this is why ultracold atoms can be described by just a_s regardless of the microscopic potential details.</Step>
      </WorkedExample>

      <h2>SC.4 The S-Matrix</h2>

      <p>
        The <strong>S-matrix</strong> (scattering matrix) maps incoming asymptotic states to
        outgoing asymptotic states: |out⟩ = S|in⟩. For elastic scattering:{' '}
        <InlineMath latex="S_l = e^{2i\delta_l}" /> — a pure phase (unitarity: <InlineMath latex="S^\dagger S = 1 \to |S_l| = 1" />).
      </p>

      <p>
        The T-matrix: S = 1 + 2iT. The cross section: <InlineMath latex="d\sigma/d\Omega \propto |\langle k'|T|k\rangle|^2" />. Lippmann-Schwinger
        equation:
      </p>

      <EqNumbered number="SC.8" latex="T = V + V\, G_0(E + i\varepsilon)\, T \qquad \text{(Lippmann-Schwinger for the } T\text{-matrix)}" />

      <p>
        where G₀ = 1/(E − H₀ + iε) is the free-particle Green&apos;s function. Iterating:
        T = V + VG₀V + VG₀VG₀V + ... — the Born series. Each term is a Feynman diagram
        in position-space (non-relativistic).
      </p>

      <h2>SC.5 Inelastic Scattering and Form Factors</h2>

      <p>
        For scattering from an extended object (nucleus, atom), the cross section involves
        the <strong>form factor</strong> F(q) — the Fourier transform of the charge distribution:
      </p>

      <EqNumbered number="SC.9" latex="\frac{d\sigma}{d\Omega} = \left(\frac{d\sigma}{d\Omega}\right)_{\text{point}} |F(q)|^2 \qquad \text{(form factor)}" />

      <p>
        At small q: F(q) ≈ 1 − q²⟨r²⟩/6 + ... where ⟨r²⟩ is the mean-square radius.
        Hofstadter first measured the proton&apos;s charge radius by electron scattering in the 1950s (Nobel 1961). Today&apos;s value is{' '}
        <InlineMath latex="r_p \approx 0.84" /> fm. This became the <strong>proton radius puzzle</strong> when muonic hydrogen
        measurements gave <InlineMath latex="r_p = 0.84087" /> fm against the accepted 0.8775 fm from electron scattering and ordinary hydrogen —
        a 7σ discrepancy (newer measurements mostly favor ~0.84 fm, which CODATA adopted in its 2018 values).
      </p>

      <Definition number="SC.1" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Cross sections are probabilities per flux:</strong> they are not geometric areas except in special limits.</li>
          <li><strong>Phase shifts contain the interaction:</strong> different partial waves contribute differently by energy.</li>
          <li><strong>Resonances have widths:</strong> lifetime and energy uncertainty are linked.</li>
          <li><strong>Born approximation is weak-scattering:</strong> strong potentials require nonperturbative treatment.</li>
        </ul>
      </Definition>

      <PracticeProblems section="SC.1–SC.5 Scattering Theory">
        <InteractiveProblem n={1}
          ask="the low-energy cross section as a multiple of πa²" difficulty="easy"
          answer={4} unit="× πa²" tolerance={0.05}
          hints={['At low energy ka ≪ 1, only s-wave (l=0) contributes: δ₀ ≈ −ka, so Im f(0) = ka²', 'Apply the optical theorem: σ = (4π/k) × Im f(0) = 4πa², which is how many times the geometric cross section πa²?']}
          problemText="Show that the low-energy total cross section for a hard sphere of radius a is σ = 4πa². Express your answer as a multiple of the geometric cross section πa²."
          solution={<>Optical theorem verification for hard sphere: forward scattering amplitude f(0) = (1/k)Σₗ(2l+1)e^(iδₗ)sinδₗ. At low energy ka≪1, only l=0 contributes: f(0) ≈ e^(iδ₀)sinδ₀/k. With δ₀ = −ka: f(0) = e^(−ika)sin(−ka)/k ≈ −a (for small ka). Im f(0) = Im(e^(−ika)sin(−ka))/k. For small ka: e^(−ika) ≈ 1 − ika. f(0) ≈ −a + ika² − ... Im f(0) = ka². Optical theorem: σ = 4π/k × Im f(0) = 4π/k × ka² = 4πa². ✓ Agrees with σ = 4πa². At high energy: need all partial waves. σ = 2πa² (geometric + diffraction). Intermediate: resonances can make σ ≫ πa² (but bounded by Σₗ unitarity bound). Shadow scattering always contributes πa² at high energy.</>}>
          Verify the optical theorem σ = (4π/k) Im f(0) for s-wave scattering from a hard sphere of radius a at low energy.
        </InteractiveProblem>

        <InteractiveProblem n={2}
          ask="the range 1/μ for pion exchange, for m_π c² = 140 MeV" difficulty="medium"
          answer={1.4} unit="fm" tolerance={0.05}
          hints={['The Yukawa range is R = 1/μ where μ = m_π c/ℏ', 'Use m_π c² = 140 MeV and ℏc = 197.3 MeV·fm to get μ = 140/197.3 fm⁻¹']}
          problemText="The nuclear force is modeled by a Yukawa potential V = V₀ e^(−μr)/r with μ = m_π c/ℏ. Calculate the range R = 1/μ in fm using m_π c² = 140 MeV and ℏc = 197.3 MeV·fm."
          solution={<>Yukawa scattering: V(r) = V₀ e^(−μr)/r. Fourier transform: Ṽ(q) = 4πV₀/(q²+μ²). Born approximation: f = −m/(2πℏ²) × 4πV₀/(q²+μ²) = −2mV₀/(ℏ²(q²+μ²)). q² = 4k²sin²(θ/2). dσ/dΩ = |f|² = (2mV₀/ℏ²)² / (4k²sin²(θ/2)+μ²)². Total cross section: σ = ∫dσ/dΩ dΩ = 2π∫|f|²sinθdθ = 4π(2mV₀/ℏ²)²/(μ²(4k²+μ²)). Low energy (k→0): σ → 4π(2mV₀)²/(ℏ²μ²)² = 4πa_s² where a_s = 2mV₀/(ℏ²μ²) is the Born scattering length. High energy (k≫μ): σ → 4π(2mV₀)²/(ℏ⁴μ²×4k²) ∝ 1/k² → σ → 0 (decreasing). For nuclear physics: Yukawa with μ = m_π c/ℏ ≈ 0.7 fm⁻¹, range R = 1/μ ≈ 1.4 fm. This gives the correct scale for nuclear forces from pion exchange.</>}>
          Find the differential and total cross section for Born scattering from a Yukawa potential V = V₀ e^(−μr)/r. How does σ behave at low and high energies?
        </InteractiveProblem>

        <Problem n={3} difficulty="medium"
          solution={<>Resonance scattering: s-wave, V = attractive square well of depth V₀ and radius a. Phase shift: δ₀ = −ka + arctan[k/κ × tan(κa)] where κ = √(2m(E+V₀)/ℏ²). Resonances at E_n where δ₀ = (n+½)π → κa = (n+½)π (approximate). Near resonance E ≈ E_r: expand δ₀ in Taylor series → Breit-Wigner form δ₀ = π/2 + (E−E_r)/Γ × 2. σ_0 = 4π/k² × sin²δ₀ = 4π/k² × (Γ²/4)/((E−E_r)²+Γ²/4). Maximum σ_0 = 4π/k_r² at resonance (unitarity bound). Width Γ = 2/|dδ₀/dE|(E_r). Physical example: slow neutrons on ¹¹³Cd have an l=0 resonance at E_r = 0.178 eV with total width Γ = 0.113 eV. There the neutron is almost always captured rather than scattered, with σ_max ≈ 6×10⁴ barns (vs πR² ≈ 1 barn). This huge cross section makes cadmium control rods effective in nuclear reactors.</>}>
          Describe s-wave resonance scattering from an attractive square well. Derive the Breit-Wigner form for the cross section and explain why nuclear resonances can have σ ≫ πR².
        </Problem>

        <Problem n={4} difficulty="hard"
          solution={<>Eikonal approximation: valid for high energy (ka ≫ 1) and forward scattering (small θ). For a potential localized in the transverse plane b (impact parameter): <InlineMath latex="\chi(b) = -\frac{1}{\hbar v}\int_{-\infty}^{\infty} V(b,z)\, dz" /> (eikonal phase). Scattering amplitude: <InlineMath latex="f(q) = \frac{ik}{2\pi}\int d^2b\, e^{-i\mathbf{q}\cdot\mathbf{b}}\left(1 - e^{i\chi(b)}\right)" />. Born limit: <InlineMath latex="e^{i\chi} \approx 1 + i\chi \to f = \frac{ik}{2\pi}\int d^2b\, e^{-i\mathbf{q}\cdot\mathbf{b}}(-i\chi) = -\frac{k}{2\pi\hbar v}\int d^2b\, e^{-i\mathbf{q}\cdot\mathbf{b}}\int dz\, V(b,z) = -\frac{m}{2\pi\hbar^2}" /> × (Fourier transform of V in 3D) → agrees with Born. For Coulomb: χ(b) = (2Ze²/4πε₀ℏv) ln(bμ), with 1/μ a large screening length. f(θ) → Rutherford exactly (all orders) for Coulomb. For nuclear (sharp edge): absorption → |e^(iχ)| &lt; 1 → diffraction peak around θ = 0, with its first dark ring at θ = 1.22λ/(2R). Eikonal = geometric optics of quantum scattering. Valid when V ≪ E and V varies slowly over a de Broglie wavelength.</>}>
          Derive the eikonal approximation for scattering at high energy (ka ≫ 1). Show how it reduces to the Born approximation for weak potentials, and to Rutherford for Coulomb.
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Scattering amplitude f(θ): dσ/dΩ = |f|². Optical theorem: σ = (4π/k) Im f(0) — from unitarity.',
        'Born approximation: f = −m/(2πℏ²) Ṽ(q). Cross section = |FT of potential|². Rutherford = exact Born.',
        'Partial waves: f = (1/k)Σ(2l+1) e^(iδₗ) sinδₗ Pₗ(cosθ). Phase shifts encode all scattering information.',
        'S-wave at low energy: σ → 4πa_s² (a_s = scattering length). Hard sphere: σ = 4πa² (4× geometric).',
        'Resonances: δₗ → π/2, σₗ → unitarity limit 4π(2l+1)/k². Breit-Wigner: Lorentzian in energy.',
        'S-matrix: S = e^(2iδ). T = V + VG₀T (Lippmann-Schwinger). Born series = Feynman diagrams.',
      ]} />
    </div>
  );
}
