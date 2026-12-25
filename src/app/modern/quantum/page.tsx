import QuantumWellClient from '@/components/sims/QuantumWellClient';
import {
  Definition, Theorem, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Figure, Prerequisites, Takeaways, LearningGoals, HistoryNote,
  Misconception, InlineMath
} from '@/components/textbook';

export default function QuantumPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Modern Physics · Chapter 22</div>
      <h1>Quantum Mechanics</h1>
      <p className="subtitle">
        At the atomic scale, nature is neither wave nor particle but something fundamentally
        stranger — a probability amplitude that collapses to a definite outcome only upon measurement.
      </p>

      <Prerequisites items={['Wave properties (Ch. 9)', 'Special relativity (Ch. 21)', 'Basic calculus']} />

      <LearningGoals items={[
        'Explain the photoelectric effect and blackbody radiation as evidence for energy quantization.',
        'Calculate the de Broglie wavelength of a particle from its momentum.',
        'Apply the Heisenberg uncertainty principle to estimate minimum kinetic energies of confined particles.',
        'Interpret the wavefunction as a probability amplitude and |ψ|² as a probability density.',
        'Find the quantized energy levels of a particle in an infinite square well.',
      ]} />

      <h2>22.1 The Failure of Classical Physics</h2>

      <p>
        By 1900, several experiments could not be explained by classical mechanics and
        electromagnetism. Three were decisive:
      </p>

      <p>
        <strong>Blackbody radiation.</strong> A hot object emits light across a spectrum of
        wavelengths. Classical theory (the Rayleigh–Jeans law) predicted infinite energy emission
        at short wavelengths — the &quot;ultraviolet catastrophe.&quot; In 1900, Planck found the formula that fits the real spectrum by assuming energy is emitted in discrete quanta E = hf, where h = 6.626×10⁻³⁴ J·s is
        Planck&apos;s constant.
      </p>

      <p>
        <strong>Photoelectric effect.</strong> Light shining on a metal ejects electrons, but
        only if the frequency exceeds a threshold — more intensity at low frequency does nothing.
        In 1905, Einstein explained this by treating light as particles (photons) each carrying
        energy E = hf.
      </p>

      <p>
        <strong>Atomic spectra.</strong> Hydrogen emits light at only discrete wavelengths —
        a spectrum of sharp lines. Classical orbiting electrons should radiate continuously and
        spiral into the nucleus in about 10⁻¹¹ seconds. Bohr&apos;s 1913 model imposed quantization by fiat;
        the explanation had to wait for{' '}
        <HistoryNote
          trigger="Schrödinger"
          year="1926"
          title="Quantization as an eigenvalue problem"
          source="Erwin Schrödinger, Quantisierung als Eigenwertproblem."
          sourceUrl="https://commons.wikimedia.org/wiki/File:Quantisierung_als_Eigenwertproblem.pdf"
          furtherReading={[{ label: "Erwin Schrödinger", url: "https://en.wikipedia.org/wiki/Erwin_Schr%C3%B6dinger" }]}
        >
          Erwin Schrödinger developed his wave equation over Christmas 1925 while staying at a villa in the Alps. He returned with an equation and was not entirely sure where it had
          come from. He tried the relativistic version first and got the wrong answer for hydrogen; the non-relativistic version worked. He published four papers in six months.
          Heisenberg's matrix mechanics and Schrödinger's wave mechanics looked like different theories, and the two men disliked each other's approaches — Schrödinger wrote that matrix mechanics left him discouraged, if not repelled. Later in 1926 Schrödinger himself, and others, showed that the two were mathematically equivalent. The wave equation became standard because physicists already knew how to solve differential equations.
        </HistoryNote>.
      </p>

      <h2>22.2 Wave-Particle Duality</h2>

      <Definition number="22.1" title="De Broglie Hypothesis (1924)">
        Every particle with momentum p has an associated wavelength:
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>
          <InlineMath latex="\lambda = \frac{h}{p} = \frac{h}{mv} \qquad \text{(de Broglie wavelength)}" />
        </span>
        This applies to electrons, protons, neutrons — and, in principle, baseballs, though
        their wavelengths (~10⁻³⁴ m) are unmeasurably small. For electrons at atomic scales,
        λ ≈ 0.1–1 nm, comparable to atomic spacings, and diffraction effects are observable.
      </Definition>

      <p>
        The double-slit experiment with electrons (Jönsson, 1961)
        shows interference fringes identical to light — even when electrons are sent one at a time, as later experiments confirmed.
        Each electron passes through both slits simultaneously (as a wave), then lands at a definite
        spot (as a particle). No classical picture explains this.
      </p>

      <WorkedExample number="22.1" title="De Broglie Wavelength of an Electron">
        <p>
          An electron is accelerated through V = 100 V. Find its de Broglie wavelength.
        </p>
        <Step label="Kinetic energy:">K = eV = 1.6×10⁻¹⁹ × 100 = 1.6×10⁻¹⁷ J</Step>
        <Step label="Momentum:">K = p²/2m → p = √(2mK) = √(2 × 9.11×10⁻³¹ × 1.6×10⁻¹⁷) = 5.40×10⁻²⁴ kg·m/s</Step>
        <Step label="Wavelength:">λ = h/p = 6.626×10⁻³⁴ / 5.40×10⁻²⁴ = <strong>1.226×10⁻¹⁰ m = 0.1226 nm</strong></Step>
        <Step label="Context:">This is comparable to atomic spacings — far shorter than visible light. Electron microscopes use much higher voltages, and so shorter wavelengths still, to resolve individual atoms.</Step>
      </WorkedExample>

      <h2>22.3 The Heisenberg Uncertainty Principle</h2>

      <Definition number="22.2" title="Heisenberg Uncertainty Principle (1927)">
        It is impossible to simultaneously know a particle&apos;s position and momentum with
        arbitrary precision. The product of their uncertainties is bounded:
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>
          <InlineMath latex="\Delta x \cdot \Delta p \ge \frac{\hbar}{2} \qquad (\hbar = h/2\pi = 1.055\times 10^{-34}\ \text{J·s})" />
        </span>
        Similarly for energy and time: ΔE · Δt ≥ ℏ/2.
      </Definition>

      <p>
        This is not a statement about measurement clumsiness — it is a fundamental property
        of nature. A particle with a precisely defined momentum has a perfectly defined
        wavelength (λ = h/p) and therefore a completely delocalized position (a pure sine wave
        extends to infinity). Localizing a particle requires superposing many wavelengths
        (many momenta), so Δp grows.
      </p>

      <Misconception wrong="The uncertainty principle is about measurement disturbing the system — more careful measurement could beat it.">
        The uncertainty principle is a fundamental property of quantum states, not a measurement artifact. A particle in a
        state of precisely defined momentum (a pure plane wave) genuinely has no definite position — the wavefunction is spread
        uniformly across all space. This is not ignorance; there is simply no fact of the matter about its position. Heisenberg's
        original gamma-ray microscope thought experiment suggested a measurement-disturbance picture, but the modern understanding
        is deeper: the uncertainty is intrinsic to the quantum state itself, before any measurement occurs.
      </Misconception>

      <p>
        The uncertainty principle explains atomic stability: an electron cannot collapse into
        the nucleus because confining it to Δx ≈ 10⁻¹⁵ m would require Δp ≥ ℏ/(2Δx) —
        enormous momentum and kinetic energy that blows it back out. The hydrogen atom sits at
        the radius where kinetic and potential energies balance.
      </p>

      <WorkedExample number="22.2" title="Uncertainty Principle Applied">
        <p>
          An electron is confined to a region of size Δx = 0.1 nm (atomic scale). Estimate
          the minimum uncertainty in its momentum and kinetic energy.
        </p>
        <Step label="Minimum Δp:">Δp ≥ ℏ/(2Δx) = 1.055×10⁻³⁴ / (2 × 10⁻¹⁰) = 5.28×10⁻²⁵ kg·m/s</Step>
        <Step label="Minimum K:">K = (Δp)²/(2m) = (5.28×10⁻²⁵)² / (2 × 9.11×10⁻³¹) = 1.53×10⁻¹⁹ J = <strong>0.96 eV</strong></Step>
        <Step label="Context:">This is comparable to atomic binding energies (~13.6 eV for hydrogen). The electron cannot be confined more tightly without enormous energy cost.</Step>
      </WorkedExample>

      <h2>22.4 The Schrödinger Equation</h2>

      <p>
        De Broglie&apos;s matter waves needed a wave equation. In 1926, Schrödinger provided it.
        The time-dependent Schrödinger equation governs the quantum state ψ(x,t) —
        the <strong>wavefunction</strong>:
      </p>

      <EqNumbered number="22.1" latex="i\hbar \frac{\partial\psi}{\partial t} = \left[-\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2} + V(x)\right] \psi" />

      <p>
        The wavefunction ψ is complex-valued. Its physical meaning, given by Born (1926):
        |ψ(x,t)|² is the <strong>probability density</strong> — the probability of finding
        the particle between x and x + dx is |ψ(x)|² dx.
      </p>

      <p>
        For a particle in a box (infinite square well of width L), the allowed energies are:
      </p>

      <EqNumbered number="22.2" latex="E_n = \frac{n^2 \pi^2 \hbar^2}{2mL^2} \qquad n = 1, 2, 3, \ldots" />

      <p>
        Energy is quantized — only discrete values are allowed. This is not an assumption;
        it follows from the boundary conditions on ψ. The wavefunctions are <InlineMath latex="\psi_n(x) = \sqrt{2/L}\, \sin(n\pi x/L)" />,
        standing waves just like a guitar string — but the &quot;string&quot; is a probability amplitude.
      </p>

      <Figure number="22.1" caption="Particle in an infinite square well. Toggle between the wavefunction ψ(x) (animated, showing the oscillation in time) and the probability density |ψ|². Higher quantum number n means more nodes and higher energy. Energy scales as n².">
        <QuantumWellClient />
      </Figure>

      <Theorem number="22.1" title="Quantum Numbers and Ground State Energy">
        The lowest energy state (n=1) has energy E₁ = π²ℏ²/(2mL²) {'>'} 0. A quantum particle
        can never be at rest at the bottom of a potential well. This <strong>zero-point energy</strong>{' '}
        is another consequence of the uncertainty principle: zero momentum would mean Δp = 0,
        requiring Δx = ∞.
      </Theorem>

      <Definition number="22.3" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>The wavefunction is not the probability:</strong> probability density is |ψ|².</li>
          <li><strong>Uncertainty is not bad equipment:</strong> ΔxΔp is a property of the state.</li>
          <li><strong>Energy levels depend on boundary conditions:</strong> changing the well changes the spectrum.</li>
          <li><strong>Measurement changes the state:</strong> a definite outcome generally prepares a new state.</li>
        </ul>
      </Definition>

      <PracticeProblems section="22.1–22.4 Quantum Mechanics">
        <InteractiveProblem n={1} difficulty="easy"
          answer={1.22} unit="eV" tolerance={0.03}
          hints={['E = hf. First find f = c/λ. Then convert J to eV: 1 eV = 1.602×10⁻¹⁹ J.']}
          problemText="Find the photon energy (eV) for λ = 1020 nm light."
          solution={<>E = hc/λ = (6.626×10⁻³⁴ × 3×10⁸)/(1020×10⁻⁹) = 1.95×10⁻¹⁹ J = <strong>1.22 eV</strong></>}>
          A photon has wavelength λ = 1020 nm. Find its energy in eV.
        </InteractiveProblem>

        <InteractiveProblem n={2} difficulty="medium"
          answer={25.3} unit="meV" tolerance={0.02}
          hints={[
            'Go from wavelength to momentum with p = h/λ.',
            'Then K = p²/(2m). Convert from joules to eV, then to meV.',
          ]}
          problemText="Neutrons with a wavelength of 0.18 nm are used to study crystals. Find their kinetic energy in meV (thousandths of an eV). (m = 1.675×10⁻²⁷ kg)"
          solution={<>p = 6.626×10⁻³⁴/(1.8×10⁻¹⁰) = 3.68×10⁻²⁴ kg·m/s. K = p²/(2m) = 4.05×10⁻²¹ J = 0.0253 eV = <strong>25.3 meV</strong>. That is about k_B T at room temperature, so these are called thermal neutrons.</>}>
          Neutrons with a wavelength of 0.18 nm are used to study crystals. Find their kinetic energy in meV (thousandths of an eV). (m = 1.675×10⁻²⁷ kg)
        </InteractiveProblem>

        <InteractiveProblem n={3} difficulty="medium"
          answer={3.09} unit="pm" tolerance={0.03}
          hints={[
            'Turn the energy into a momentum: p = √(2mK).',
            'Treat that momentum as Δp and use Δx = ℏ/(2Δp).',
          ]}
          problemText="How tightly could you confine an electron before the uncertainty principle forces its kinetic energy up to about 1 keV? Give Δx in picometers."
          solution={<>K = 1.6×10⁻¹⁶ J, so Δp = √(2 × 9.11×10⁻³¹ × 1.6×10⁻¹⁶) = 1.71×10⁻²³ kg·m/s. Δx = 1.055×10⁻³⁴/(2 × 1.71×10⁻²³) = 3.09×10⁻¹² m = <strong>3.09 pm</strong>, about 1/17 of the Bohr radius.</>}>
          How tightly could you confine an electron before the uncertainty principle forces its kinetic energy up to about 1 keV? Give Δx in picometers.
        </InteractiveProblem>

        <Problem n={4} difficulty="medium"
          solution={<>Particle in box with L = 0.5 nm (5×10⁻¹⁰ m), m = electron mass. E_n = n²π²ℏ²/(2mL²). E₁ = π²(1.055×10⁻³⁴)²/(2×9.11×10⁻³¹×(5×10⁻¹⁰)²) = 2.41×10⁻¹⁹ J = 1.51 eV. E₂ = 4E₁ = 6.02 eV. E₃ = 9E₁ = 13.5 eV. Transition 3→2: ΔE = 7.52 eV → λ = hc/ΔE = (4.136×10⁻¹⁵ eV·s × 3×10⁸ m/s)/7.52 eV = 165 nm (UV).</>}>
          An electron is confined in a 1D box of width L = 0.5 nm. Find the energies of the first three levels and the wavelength of the photon emitted in the 3→2 transition.
        </Problem>

        <Problem n={5} difficulty="hard"
          solution={<>Quantum tunneling: a particle encounters a potential barrier of height V₀ {'>'} E (classically forbidden). The wavefunction does not vanish inside the barrier — it decays exponentially: ψ ∝ e^(−κx), where κ = √(2m(V₀−E))/ℏ. On the far side, a traveling wave emerges with reduced amplitude — the particle has tunneled through. Tunneling probability T ≈ e^(−2κL) for barrier width L. Applications: alpha decay (nucleus tunneling through Coulomb barrier), scanning tunneling microscope (electron tunneling across vacuum gap), tunnel diodes, and fusion in stars (protons tunnel through Coulomb repulsion).</>}>
          Explain quantum tunneling. Why is it allowed by quantum mechanics but forbidden classically? Give three real-world phenomena that depend on tunneling.
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Energy is quantized: E = hf (Planck); photons carry energy hf regardless of intensity.',
        'Wave-particle duality: matter has wavelength λ = h/p (de Broglie); confirmed by electron diffraction.',
        'Uncertainty principle: Δx·Δp ≥ ℏ/2 — a fundamental limit, not a measurement problem.',
        'Wavefunction ψ: |ψ|² is probability density. Schrödinger\'s equation governs its evolution.',
        'Quantized energy in a box: E_n = n²π²ℏ²/2mL² — only discrete energies allowed.',
        'Zero-point energy: a confined quantum particle can never be completely at rest.',
      ]} />
    </div>
  );
}
