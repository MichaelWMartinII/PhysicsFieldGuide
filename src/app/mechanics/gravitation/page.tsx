import Orbit3D from '@/components/sims/Orbit3DClient';
import { InlineMath } from '@/components/textbook/Equation';
import {
  Definition, Theorem, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Figure, Prerequisites, Takeaways, LearningGoals, HistoryNote
} from '@/components/textbook';

export default function GravitationPage() {
  return (
    <div className="chapter">
      <div className="chapter-label" style={{ color: 'var(--def-accent)' }}>Classical Mechanics · Chapter 7</div>
      <h1>Gravitation</h1>
      <p className="subtitle">Newton&apos;s universal law of gravity, Kepler&apos;s laws, and orbital mechanics in three dimensions.</p>

      <Prerequisites items={['Newton\'s laws', 'Circular motion', 'Energy conservation', 'Basic calculus']} />

      <LearningGoals items={[
        'Apply Newton\'s law of universal gravitation to calculate the gravitational force between two masses.',
        'Derive escape velocity from conservation of energy and calculate it for Earth.',
        'State and apply Kepler\'s three laws to describe orbital shape, speed variation, and period.',
        'Use Kepler\'s third law to find orbital periods and semi-major axes of planetary bodies.',
        'Relate orbital speed, energy, and radius using the vis-viva equation.',
      ]} />

      <h2>7.1 Newton&apos;s Law of Universal Gravitation</h2>

      <p>
        In 1687, Newton proposed that every pair of massive objects attracts each other with a force
        proportional to their masses and inversely proportional to the square of the distance between them.
        This was a radical unification — the same force that pulls an apple to Earth governs planetary orbits.
        The step depended on{' '}
        <HistoryNote
          trigger="Kepler's extraction of ellipses"
          year="1609"
          title="Mars refuses to be a circle"
          source="Johannes Kepler, Astronomia Nova; Tycho Brahe observational records."
          furtherReading={[{ label: "Johannes Kepler", url: "https://en.wikipedia.org/wiki/Johannes_Kepler" }, { label: "Astronomia Nova", url: "https://en.wikipedia.org/wiki/Astronomia_nova" }]}
        >
          Johannes Kepler inherited Tycho Brahe's observations under contentious circumstances — Brahe had died suddenly, and there were disputes over who controlled the data. Kepler spent
          six years fitting Mars to every circular model he could invent. The best left an error of eight arc minutes — about a quarter of the width of the full Moon. But Tycho's observations were good to one or two arc minutes, and Kepler trusted the data over his models. He abandoned the circle, tried an oval, then an ellipse. The ellipse worked.
          He wrote that those eight minutes of error had pointed the way to the complete reform of astronomy.
        </HistoryNote> from Tycho Brahe&apos;s planetary data.
      </p>

      <EqNumbered number="7.1" latex="F = G\frac{m_1m_2}{r^2} \qquad G = 6.674\times10^{-11}\,\mathrm{N\,m^2/kg^2}" />

      <p>
        Near Earth&apos;s surface (<InlineMath latex="r \approx R_E" />), this reduces to F = mg where <InlineMath latex="g = GM_E/R_E^2 = 9.81\ \text{m/s}^2" />.
        At the Moon&apos;s distance (<InlineMath latex="r = 60\,R_E" />), g drops by a factor of 3600.
      </p>

      <Definition number="7.1" title="Gravitational Potential Energy">
        For objects separated by arbitrary distances, gravitational PE is:
        <span style={{ display: 'block', margin: '0.5rem 0 0.25rem 1rem', fontStyle: 'italic' }}>
          U(r) = −Gm₁m₂ / r
        </span>
        This is negative (gravity is attractive and does positive work as objects approach).
        The escape velocity is the speed needed to reach r → ∞: v_esc = √(2GM/R).
      </Definition>

      <WorkedExample number="7.1" title="Escape Velocity from Earth">
        <p>Find Earth&apos;s escape velocity. (M_E = 5.97 × 10²⁴ kg, R_E = 6.37 × 10⁶ m)</p>
        <Step label="Set KE = |PE|:">½mv² = GMm/R → v = √(2GM/R)</Step>
        <Step label="Calculate:">v = √(2 × 6.674×10⁻¹¹ × 5.97×10²⁴ / 6.37×10⁶) = √(125.1×10⁶)</Step>
        <Step label="Result:"><InlineMath latex="v_{\text{esc}} =" /> <strong style={{ color: 'var(--thm-accent)' }}>11.2 km/s</strong> ≈ 40,000 km/h</Step>
      </WorkedExample>

      <h2>7.2 Kepler&apos;s Three Laws</h2>

      <p>
        Johannes Kepler (1609–1619) derived three empirical laws from Tycho Brahe&apos;s astronomical observations.
        Newton later showed they follow directly from the inverse-square gravity law.
      </p>

      <Theorem number="7.1" title="Kepler's First Law — Elliptical Orbits">
        Every planet orbits the Sun in an ellipse, with the Sun at one focus. An ellipse has two parameters:
        <ul style={{ marginTop: '0.5rem' }}>
          <li>Semi-major axis <em>a</em> — half the longest diameter</li>
          <li>Eccentricity <em>e</em> — shape parameter (0 = circle, 1 = parabola)</li>
        </ul>
        <span style={{ display: 'block', margin: '0.5rem 0 0.25rem 1rem', fontStyle: 'italic' }}>
          r(θ) = a(1 − e²) / (1 + e cos θ) &nbsp;&nbsp;&nbsp; (polar equation of orbit)
        </span>
      </Theorem>

      <Theorem number="7.2" title="Kepler's Second Law — Equal Areas">
        A line segment joining a planet and the Sun sweeps out equal areas in equal times.
        This is equivalent to conservation of angular momentum: L = mr²θ̇ = const.
        Consequence: the planet moves <em>faster</em> near perihelion (closest approach) and{' '}
        <em>slower</em> near aphelion (farthest point).
      </Theorem>

      <Theorem number="7.3" title="Kepler's Third Law — Orbital Period">
        The square of the orbital period T is proportional to the cube of the semi-major axis a:
        <span style={{ display: 'block', margin: '0.5rem 0 0.25rem 1rem', fontStyle: 'italic' }}>
          T² = (4π²/GM) · a³ &nbsp;&nbsp;&nbsp; or &nbsp;&nbsp;&nbsp; T² ∝ a³
        </span>
        Earth: a = 1 AU, T = 1 year. Jupiter: a = 5.2 AU → T = 5.2^(3/2) = 11.9 years.
      </Theorem>

      <h2>7.3 Orbital Simulation — 3D</h2>

      <p>
        The simulation below shows a planet orbiting a star using Kepler&apos;s equations of motion,
        solved via the eccentric anomaly. The velocity arrow (gold) grows near perihelion where
        orbital speed peaks, following the vis-viva equation:
      </p>

      <EqNumbered number="7.2" latex="v^2 = GM\left(\frac{2}{r} - \frac{1}{a}\right) \qquad \text{(vis-viva)}" />

      <p>
        Notice that inclination tilts the orbit out of the ecliptic plane. Real planetary orbits have
        inclinations of 0°–7° relative to Earth&apos;s orbital plane; comets can be inclined up to 90°+.
      </p>

      <Figure number="7.1" caption="3D orbital simulation. Eccentricity controls shape (0 = circle, 0.95 = elongated ellipse). Inclination tilts the orbit plane. The gold arrow is the velocity vector — watch it lengthen near perihelion.">
        <Orbit3D />
      </Figure>

      <WorkedExample number="7.2" title="Period of a Geostationary Satellite">
        <p>Find the altitude of a geostationary orbit (T = 24 h = 86,400 s). M_E = 5.97 × 10²⁴ kg.</p>
        <Step label="Kepler's 3rd:">T² = 4π²a³/GM_E → a³ = GM_E T²/(4π²)</Step>
        <Step label="Calculate:">a³ = (6.674×10⁻¹¹)(5.97×10²⁴)(86400)² / (4π²) = 7.53×10²² m³</Step>
        <Step label="Solve:">a = (7.53×10²²)^(1/3) = 4.22×10⁷ m = 42,200 km</Step>
        <Step label="Altitude:">h = a − R_E ≈ 42,200 − 6,400 ≈ <strong style={{ color: 'var(--thm-accent)' }}>35,800 km</strong> above Earth&apos;s surface</Step>
      </WorkedExample>

      <Definition number="7.2" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Gravity is universal:</strong> both masses pull equally on each other, even when one acceleration is tiny.</li>
          <li><strong>Use center-to-center distance:</strong> orbital radius is measured from the central body&apos;s center, not its surface.</li>
          <li><strong>Weight is not mass:</strong> mass stays fixed; weight changes with local gravitational field strength.</li>
          <li><strong>Potential energy is negative for bound gravity:</strong> zero is chosen at infinite separation.</li>
          <li><strong>Kepler&apos;s third law uses semi-major axis:</strong> for ellipses, do not substitute perihelion or aphelion distance.</li>
        </ul>
      </Definition>

      <PracticeProblems section="7.1–7.3 Gravitation">
        <InteractiveProblem n={1} difficulty="medium"
          answer={17.6} unit="m/s" tolerance={0.02}
          hints={[
            'At equal density, mass grows as R³. What does that do to √(2GM/R)?',
            'Escape velocity is proportional to R when the density is fixed.',
          ]}
          problemText="An asteroid is a sphere of radius 10 km with the same average density as Earth. Find its escape velocity. (R_E = 6370 km, Earth’s escape velocity is 11.2 km/s)"
          solution={<>M is proportional to R³, so √(2GM/R) is proportional to R. v = 11,200 × 10/6370 = <strong>17.6 m/s</strong>. A thrown baseball could leave for good.</>}>
          An asteroid is a sphere of radius 10 km with the same average density as Earth. Find its escape velocity. (R_E = 6370 km, Earth’s escape velocity is 11.2 km/s)
        </InteractiveProblem>

        <InteractiveProblem n={2} difficulty="easy"
          answer={1.87} unit="years" tolerance={0.02}
          hints={['T² ∝ a³. T_M = T_E × (a_M/a_E)^(3/2). a_M = 1.52 AU.']}
          problemText="Mars semi-major axis a=1.52 AU. Find orbital period T (Earth years)."
          solution={<>T = 1 × (1.52)^(3/2) = 1 × 1.874 = <strong>1.87 years</strong></>}>
          Using Kepler's third law, find Mars's orbital period given its semi-major axis of 1.52 AU.
        </InteractiveProblem>

        <Problem n={3} difficulty="easy"
          solution={<>At altitude h, g = GM_E/(R_E+h)². At h = R_E: g = GM_E/(2R_E)² = GM_E/(4R_E²) = <InlineMath latex="g_{\text{surface}}/4 = 9.81/4" /> = <strong>2.45 m/s²</strong>.</>}>
          At what altitude above Earth (in terms of R_E) does gravitational acceleration equal g/4? What is the actual g there?
        </Problem>

        <Problem n={4} difficulty="medium"
          solution={<><InlineMath latex="T^2 \propto a^3 \Rightarrow (T_S/T_E)^2 = (a_S/a_E)^3 \Rightarrow T_S = T_E\,(a_S/a_E)^{3/2} = 1\ \text{year} \times (9.58)^{3/2}" /> = <strong>29.7 years</strong>. That is why Saturn seems to creep through the constellations.</>}>
          Saturn&apos;s orbital semi-major axis is 9.58 AU. Using Kepler&apos;s Third Law, find Saturn&apos;s orbital period in Earth years.
        </Problem>

        <Problem n={5} difficulty="medium"
          solution={<>At perihelion and aphelion the velocity is perpendicular to the radius, so angular momentum is L = mrv. By Kepler&apos;s 2nd law L = const. At perihelion r_p = a(1−e), at aphelion r_a = a(1+e). Since r_p v_p = r_a v_a (L/m = const): v_p/v_a = r_a/r_p = (1+e)/(1−e). For e = 0.5: ratio = 1.5/0.5 = <strong>3</strong>.</>}>
          A comet has orbital eccentricity e = 0.5. What is the ratio of its speed at perihelion to its speed at aphelion?
        </Problem>

        <Problem n={6} difficulty="hard"
          solution={<><InlineMath latex="v_{\text{circ}} = \sqrt{GM/r}" />. Orbital KE = ½mv² = GMm/(2r). PE = −GMm/r. Total E = KE + PE = −GMm/(2r). The total energy is negative (bound orbit) and equals exactly −KE. To escape, need ΔE = GMm/(2r) — this is half the absolute PE, or equivalently <InlineMath latex="KE_{\text{escape}} = 2 \times KE_{\text{orbital}}" />.</>}>
          Show that for a circular orbit, the total mechanical energy is E = −GMm/(2r). What is the minimum additional kinetic energy needed to escape from that orbit?
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        "Newton's gravity (F ∝ 1/r²) explains why planets follow ellipses — Kepler's laws are consequences.",
        "Kepler's 2nd law (equal areas) is conservation of angular momentum in disguise.",
        "Kepler's 3rd law (T² ∝ a³) lets us calculate orbital periods from semi-major axis alone.",
        "Orbital speed peaks at perihelion; the vis-viva equation gives speed at any point.",
        "Escape velocity from a body is v = √(2GM/R) — independent of escape direction.",
      ]} />
    </div>
  );
}
