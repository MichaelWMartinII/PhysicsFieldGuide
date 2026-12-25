import DoubleSlitSimClient from '@/components/sims/DoubleSlitSimClient';
import {
  Definition, Theorem, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Figure, Prerequisites, Takeaways, LearningGoals, HistoryNote
} from '@/components/textbook';

export default function WaveOpticsPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Optics · Chapter 20</div>
      <h1>Wave Optics</h1>
      <p className="subtitle">
        When the scale of optical elements approaches the wavelength of light, geometric optics
        breaks down. Wave optics explains interference, diffraction, and the fundamental
        resolution limit of every optical instrument.
      </p>

      <Prerequisites items={['Wave properties (Ch. 9)', 'Interference (Ch. 10)', 'Geometric optics (Ch. 19)']} />

      <LearningGoals items={[
        'Predict bright and dark fringe positions in a double-slit experiment using the path difference condition.',
        'Calculate fringe spacing Δy = λL/d and infer wavelength from observed patterns.',
        'Apply the Rayleigh criterion to find the diffraction-limited resolution of an optical instrument.',
        'Determine constructive and destructive reflection conditions for thin films, accounting for phase shifts.',
        'Explain how anti-reflection coatings exploit destructive interference to minimize reflection losses.',
      ]} />

      <h2>20.1 The Wave Nature of Light</h2>

      <p>
        Light is an electromagnetic wave with wavelength roughly 380–780 nm. Its wave nature
        is most obvious when it interacts with objects or apertures comparable in size to
        its wavelength. For everyday objects (centimeters), λ/object ≈ 10⁻⁵ and light behaves
        as a ray. For a 500 nm aperture, wave effects dominate entirely.
      </p>

      <p>
        The <strong>principle of superposition</strong> governs wave optics: at any point, the
        total electric field is the sum of contributions from all sources. Constructive
        interference (crests meet crests) produces bright fringes; destructive interference
        (crests meet troughs) produces dark fringes.
      </p>

      <h2>20.2 Young&apos;s Double-Slit Experiment</h2>

      <p>
        In 1801,{' '}
        <HistoryNote
          trigger="Thomas Young"
          year="1801"
          title="Interference as evidence"
          source="Thomas Young, Bakerian Lectures on light and colors, Royal Society."
          furtherReading={[{ label: "Thomas Young", url: "https://en.wikipedia.org/wiki/Thomas_Young_(scientist)" }]}
        >
          Thomas Young was arguing against Newton — specifically against the particle theory of light that Newton's authority had enforced for a century. Showing that two beams could
          produce darkness was provocative precisely because it made no sense for particles: you cannot add particles and get nothing. The wave picture makes cancellation natural.
          What made the experiment historic was the clarity of the reasoning: Young understood exactly what the fringes meant and said so plainly. The double-slit experiment became
          the defining demonstration of wave behavior, and a century later, of quantum superposition itself.
        </HistoryNote> demonstrated light&apos;s wave nature by shining monochromatic light
        through two narrow slits separated by distance d and observing alternating bright and
        dark bands on a screen at distance L. The path difference from the two slits to a point
        at height y on the screen is Δ = d sin θ ≈ dy/L for small angles.
      </p>

      <Theorem number="20.1" title="Double-Slit Interference Conditions">
        <span style={{ display: 'block', marginBottom: '0.3rem' }}>
          Bright fringes (constructive): &nbsp; d sin θ = mλ &nbsp; (m = 0, ±1, ±2, …)
        </span>
        <span style={{ display: 'block', marginBottom: '0.3rem' }}>
          Dark fringes (destructive): &nbsp; d sin θ = (m + ½)λ
        </span>
        <span style={{ display: 'block' }}>
          Fringe spacing on screen: &nbsp; Δy = λL/d &nbsp; (small angle)
        </span>
      </Theorem>

      <p>
        The fringe spacing Δy = λL/d reveals the wavelength: smaller d or larger L spreads
        the fringes. Young used patterns like this to make the first good estimates of the wavelengths of visible light.
      </p>

      <Figure number="20.1" caption="Double-slit interference pattern. The colored band on the right is the intensity at the screen. Change λ (wavelength controls fringe color), d (slit separation controls fringe spacing), and a (slit width controls the single-slit envelope that modulates the pattern). Notice how narrower slits spread the envelope.">
        <DoubleSlitSimClient />
      </Figure>

      <WorkedExample number="20.1" title="Fringe Spacing in Young's Experiment">
        <p>
          Light of wavelength 589 nm passes through two slits 0.25 mm apart. A screen is 1.2 m
          away. Find the distance between adjacent bright fringes.
        </p>
        <Step label="Formula:">Δy = λL/d</Step>
        <Step label="Substitute:">Δy = (589×10⁻⁹ m × 1.2 m) / (0.25×10⁻³ m)</Step>
        <Step label="Calculate:">Δy = 7.068×10⁻⁷ / 2.5×10⁻⁴ = 2.83×10⁻³ m = <strong>2.83 mm</strong></Step>
      </WorkedExample>

      <h2>20.3 Single-Slit Diffraction</h2>

      <p>
        Even a single slit of finite width a produces a diffraction pattern. Each point within
        the slit acts as a secondary wave source (Huygens&apos; principle). The intensity pattern is:
      </p>

      <EqNumbered number="20.1" latex="I(\theta) = I_0\left[\frac{\sin(\beta/2)}{\beta/2}\right]^2 \quad \text{where } \beta = \frac{2\pi a}{\lambda}\sin\theta" />

      <p>
        This sinc² function gives a central maximum flanked by minima at a sin θ = mλ
        (m = ±1, ±2, …). The central maximum has width 2λ/a — a narrower slit creates a{' '}
        <em>wider</em> diffraction pattern. This reciprocal relationship between object size
        and diffraction spread is a fundamental feature of wave physics (and of Fourier transforms).
      </p>

      <Definition number="20.1" title="Rayleigh Criterion — Resolution Limit">
        Two point sources are just resolved when the central maximum of one falls on the first
        minimum of the other. For a circular aperture of diameter D:
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>
          θ_min = 1.22 λ/D
        </span>
        This is the diffraction-limited resolution of a telescope, microscope, or eye. Larger
        aperture D → better resolution. This formula ends the dream of perfect optical images
        — all real optical instruments are resolution-limited by diffraction.
      </Definition>

      <WorkedExample number="20.2" title="Resolution of the Human Eye">
        <p>
          The pupil diameter in bright light is about 2 mm. What is the angular resolution
          of the human eye at λ = 550 nm?
        </p>
        <Step label="Rayleigh criterion:">θ_min = 1.22 × λ/D = 1.22 × 550×10⁻⁹ / 2×10⁻³</Step>
        <Step label="Calculate:">θ_min = 1.22 × 2.75×10⁻⁴ = 3.35×10⁻⁴ rad ≈ 1.2 arcminutes</Step>
        <Step label="Context:">At arm&apos;s length (60 cm), this resolves features separated by 60 cm × 3.35×10⁻⁴ = 0.2 mm. The retina&apos;s cone spacing (≈3 μm at the fovea) matches this limit.</Step>
      </WorkedExample>

      <h2>20.4 Thin Film Interference</h2>

      <p>
        When light reflects off the top and bottom surfaces of a thin film (soap bubble,
        oil slick, lens coating), the two reflected waves interfere. The path difference
        is approximately 2t (where t is the film thickness), but reflections at boundaries
        where n increases introduce an extra <strong>half-wavelength phase shift</strong>.
      </p>

      <Theorem number="20.2" title="Thin Film Conditions (film of index n, in air)">
        <span style={{ display: 'block', marginBottom: '0.3rem' }}>
          Light reflects with phase shift at air→film boundary (lower→higher n), but not at film→air.
        </span>
        <span style={{ display: 'block', marginBottom: '0.3rem' }}>
          Constructive reflection: &nbsp; 2nt = (m + ½)λ &nbsp; (m = 0, 1, 2, …)
        </span>
        <span style={{ display: 'block' }}>
          Destructive reflection: &nbsp; 2nt = mλ
        </span>
        The wavelength in the film is λ/n, so effective path is scaled by n.
      </Theorem>

      <p>
        This is why soap bubbles show rainbow colors: different wavelengths constructively
        interfere at different film thicknesses. Anti-reflection coatings on camera lenses
        and eyeglasses are designed to cancel reflected light: choose thickness t = λ/(4n)
        so 2nt = λ/2, producing destructive reflection for the design wavelength.
      </p>

      <Definition number="20.2" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Use path difference for phase:</strong> bright and dark conditions depend on relative phase, not absolute distance.</li>
          <li><strong>Single-slit diffraction envelopes double-slit fringes:</strong> real slits are not point sources.</li>
          <li><strong>Rayleigh resolution is an angular limit:</strong> convert to linear separation only after using the distance to the image or object.</li>
          <li><strong>Thin-film phase flips matter:</strong> reflection from a higher-index boundary adds a half-cycle phase shift.</li>
        </ul>
      </Definition>

      <PracticeProblems section="20.1–20.4 Wave Optics">
        <InteractiveProblem n={1} difficulty="medium"
          answer={580} unit="nm" tolerance={0.015}
          hints={[
            'Count the gaps between the fringes, not the fringes themselves.',
            'Once you have the spacing Δy, rearrange Δy = λL/d for λ.',
          ]}
          problemText="Light of unknown wavelength passes through two slits 0.40 mm apart. On a screen 2.0 m away, the first and eleventh bright fringes in a row are 2.9 cm apart. Find the wavelength."
          solution={<>Eleven fringes have ten gaps, so Δy = 29/10 = 2.9 mm. λ = Δy · d/L = (2.9×10⁻³)(0.40×10⁻³)/2.0 = 5.8×10⁻⁷ m = <strong>580 nm</strong></>}>
          Light of unknown wavelength passes through two slits 0.40 mm apart. On a screen 2.0 m away, the first and eleventh bright fringes in a row are 2.9 cm apart. Find the wavelength.
        </InteractiveProblem>

        <InteractiveProblem n={2} difficulty="medium"
          answer={10.4} unit="km" tolerance={0.03}
          hints={[
            'Find the smallest angle a 5.0 mm opening can resolve.',
            'For small angles, angle = separation/distance.',
          ]}
          problemText="A car’s headlights are 1.4 m apart. At night your pupil opens to 5.0 mm. If diffraction were the only limit, how far away could you still see two separate lights? (Use λ = 550 nm.)"
          solution={<>θ_min = 1.22(550×10⁻⁹)/(5.0×10⁻³) = 1.34×10⁻⁴ rad. Distance = 1.4/(1.34×10⁻⁴) = 1.04×10⁴ m = <strong>10.4 km</strong>. Real eyes do worse at night, because a wide pupil also lets in the blur from flaws in the eye’s lens.</>}>
          A car’s headlights are 1.4 m apart. At night your pupil opens to 5.0 mm. If diffraction were the only limit, how far away could you still see two separate lights? (Use λ = 550 nm.)
        </InteractiveProblem>

        <InteractiveProblem n={3} difficulty="medium"
          answer={145} unit="nm" tolerance={0.02}
          hints={['Minimum thickness for first-order destructive reflection: 2nt = λ/2, so t = λ/(4n).']}
          problemText="Anti-reflection coating, n=1.38, λ=800 nm. Find minimum thickness t (nm)."
          solution={<>t = λ/(4n) = 800/(4×1.38) = 800/5.52 = <strong>145 nm</strong></>}>
          An anti-reflection coating (n = 1.38) is applied for λ = 800 nm. Find the minimum thickness for destructive reflection.
        </InteractiveProblem>

        <Problem n={4} difficulty="medium"
          solution={<>A soap film (n≈1.33) in air: phase shift at first surface (air→soap), no phase shift at second (soap→air). Net: one phase shift = λ/2 equivalent path. For minimum reflected thickness (first constructive): 2nt = λ/2 → t = λ/(4n). For λ=600 nm: t = 600/(4×1.33) = 113 nm. At zero thickness (where film thins before bursting), the half-shift makes the film look black in reflection — destructive interference for all wavelengths.</>}>
          A soap bubble appears bright in orange-red light (600 nm) at what minimum film thickness? What color does a very thin soap film (approaching zero thickness) appear, and why?
        </Problem>

        <Problem n={5} difficulty="hard"
          solution={<>The Hubble Space Telescope (D = 2.4 m) achieves θ_min = 1.22×550×10⁻⁹/2.4 = 2.8×10⁻⁷ rad ≈ 0.058 arcseconds. The James Webb (D = 6.5 m, λ∼2μm): θ_min = 1.22×2×10⁻⁶/6.5 = 3.75×10⁻⁷ rad ≈ 0.077 arcseconds: slightly coarser than Hubble because the wavelength is longer, but with far more light-gathering area. The ELT (39 m): θ_min = 1.22×500×10⁻⁹/39 = 1.6×10⁻⁸ rad ≈ 0.003 arcseconds. That is the diffraction limit; from the ground it is only reachable if adaptive optics cancels the blurring of the atmosphere. Compare: 1 arcsecond = 4.85×10⁻⁶ rad.</>}>
          Calculate the diffraction-limited angular resolution of (a) the Hubble Space Telescope (D = 2.4 m, λ = 550 nm), (b) the James Webb Space Telescope (D = 6.5 m, λ = 2 μm), (c) the ELT ground telescope (D = 39 m, λ = 500 nm). Express in arcseconds.
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Wave optics governs when aperture or object size ≈ λ; geometric optics fails in this regime.',
        'Double-slit: bright fringes at d sinθ = mλ; fringe spacing Δy = λL/d on a distant screen.',
        'Single-slit diffraction: I ∝ sinc²(πa sinθ/λ); narrower slit → wider central maximum.',
        'Rayleigh criterion: θ_min = 1.22λ/D — diffraction limits resolution of all optical instruments.',
        'Thin film: constructive reflection when 2nt = (m+½)λ (accounting for phase shifts at boundaries).',
        'Anti-reflection coatings use destructive interference to eliminate reflection at a design wavelength.',
      ]} />
    </div>
  );
}
