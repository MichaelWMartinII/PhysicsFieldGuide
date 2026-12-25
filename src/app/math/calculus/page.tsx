import {
  Definition, Theorem, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, InlineMath, Prerequisites, Takeaways, LearningGoals, HistoryNote
} from '@/components/textbook';

export default function CalculusPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Mathematics for Physics · Chapter 25</div>
      <h1>Calculus Essentials</h1>
      <p className="subtitle">
        Calculus is the mathematics of change and accumulation. Every equation of motion,
        every field law, every thermodynamic relation in this curriculum is written in the language of calculus.
      </p>

      <Prerequisites items={['Algebraic manipulation', 'Functions and graphs', 'Basic trigonometry']} />

      <LearningGoals items={[
        'Interpret derivatives as instantaneous rates of change and connect position, velocity, and acceleration.',
        'Apply standard derivative rules including the product rule and chain rule.',
        'Interpret definite integrals as accumulated quantities and use the Fundamental Theorem of Calculus.',
        'Choose substitution or integration by parts for common physics integrals.',
        'Read partial derivative notation and explain what variables are held fixed.',
      ]} />

      <h2>25.1 The Derivative</h2>

      <p>
        The <strong>derivative</strong> of a function f(x) at a point x measures the instantaneous
        rate of change — the slope of the tangent line. It is defined as the limit of the
        difference quotient.{' '}
        <HistoryNote
          trigger="Newton and Leibniz built this language"
          year="1660s-1680s"
          title="Two independent routes to calculus"
          source="Isaac Newton, Method of Fluxions; G. W. Leibniz, Nova Methodus pro Maximis et Minimis."
          sourceUrl="https://archive.org/details/methodoffluxions00newt"
          furtherReading={[{ label: "Leibniz–Newton calculus controversy", url: "https://en.wikipedia.org/wiki/Leibniz%E2%80%93Newton_calculus_controversy" }]}
        >
          Newton developed his calculus around 1666, during plague years when Cambridge was closed and he retreated to his family farm at Woolsthorpe. He kept most of it private for decades.
          Leibniz arrived at the same ideas independently in the 1670s and published first, in 1684. The priority dispute that followed was bitter, international, and lasted until Leibniz died.
          British mathematicians loyally clung to Newton's notation and fell behind continental Europe for a century as a result. The notation you use every day — dy/dx, ∫ — is Leibniz's.
        </HistoryNote>
      </p>

      <EqNumbered number="25.1" latex="f'(x) = \frac{df}{dx} = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}" />

      <p>
        In physics, the most common derivative is with respect to time. If x(t) is position,
        then ẋ = dx/dt is velocity, and ẍ = d²x/dt² is acceleration. Newton&apos;s second law
        F = ma is F = m d²x/dt² — a differential equation.
      </p>

      <Theorem number="25.1" title="Standard Derivatives">
        <div style={{ fontFamily: 'var(--sans)', fontSize: '0.9rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.3rem 2rem', marginTop: '0.4rem' }}>
          {[
            ['d/dx [xⁿ]', 'nxⁿ⁻¹'],
            ['d/dx [eˣ]', 'eˣ'],
            ['d/dx [ln x]', '1/x'],
            ['d/dx [sin x]', 'cos x'],
            ['d/dx [cos x]', '−sin x'],
            ['d/dx [cf(x)]', 'c f\'(x)'],
            ['d/dx [f·g]', 'f\'g + fg\'  (product rule)'],
            ['d/dx [f(g(x))]', 'f\'(g)·g\'  (chain rule)'],
          ].map(([lhs, rhs]) => (
            <>
              <span key={lhs} style={{ color: 'var(--text)', fontStyle: 'italic' }}>{lhs} =</span>
              <span key={rhs} style={{ color: 'var(--text-strong)', fontStyle: 'italic' }}>{rhs}</span>
            </>
          ))}
        </div>
      </Theorem>

      <WorkedExample number="25.1" title="Velocity and Acceleration from Position">
        <p>
          A particle&apos;s position is x(t) = 3t³ − 12t² + 9t + 2. Find its velocity and acceleration,
          and determine when it is momentarily at rest.
        </p>
        <Step label="Velocity:">v(t) = dx/dt = 9t² − 24t + 9</Step>
        <Step label="Acceleration:">a(t) = dv/dt = 18t − 24</Step>
        <Step label="At rest (v=0):">9t² − 24t + 9 = 0 → t² − (8/3)t + 1 = 0 → t = [8/3 ± √(64/9 − 4)]/2</Step>
        <Step label="Solve:">t = [8/3 ± √(28/9)]/2 = (8 ± √28)/(6) → t ≈ 0.45 s and t ≈ 2.22 s</Step>
      </WorkedExample>

      <h2>25.2 The Integral</h2>

      <p>
        The <strong>integral</strong> is the inverse of the derivative and measures accumulation.
        The definite integral <InlineMath latex="\int_a^b f(x)\,dx" /> gives the area under f(x) from a to b, and by the{' '}
        <strong>Fundamental Theorem of Calculus</strong>:
      </p>

      <EqNumbered number="25.2" latex="\int_a^b f(x)\,dx = F(b) - F(a) \qquad \text{where } F'(x) = f(x)" />

      <p>
        F is the <strong>antiderivative</strong>. The indefinite integral ∫f(x)dx = F(x) + C
        finds the family of antiderivatives. In physics, integrating velocity gives displacement:
        x = ∫v dt; integrating force gives work: W = ∫F·dx; integrating power gives energy.
      </p>

      <Theorem number="25.2" title="Standard Antiderivatives">
        <div style={{ fontFamily: 'var(--sans)', fontSize: '0.9rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.3rem 2rem', marginTop: '0.4rem' }}>
          {[
            ['∫ xⁿ dx (n≠−1)', 'xⁿ⁺¹/(n+1) + C'],
            ['∫ eˣ dx', 'eˣ + C'],
            ['∫ 1/x dx', 'ln|x| + C'],
            ['∫ sin x dx', '−cos x + C'],
            ['∫ cos x dx', 'sin x + C'],
            ['∫ eᵃˣ dx', 'eᵃˣ/a + C'],
            ['∫ 1/√(1−x²) dx', 'arcsin x + C'],
            ['∫ 1/(1+x²) dx', 'arctan x + C'],
          ].map(([lhs, rhs]) => (
            <>
              <span key={lhs} style={{ color: 'var(--text)', fontStyle: 'italic' }}>{lhs} =</span>
              <span key={rhs} style={{ color: 'var(--text-strong)', fontStyle: 'italic' }}>{rhs}</span>
            </>
          ))}
        </div>
      </Theorem>

      <WorkedExample number="25.2" title="Work Done by a Variable Force">
        <p>
          A spring exerts force F(x) = −kx (Hooke&apos;s law). Find the work done compressing it
          from x = 0 to x = A (amplitude).
        </p>
        <Step label="Work integral:"><InlineMath latex="W = \int_0^A F\,dx = \int_0^A kx\,dx" /> &nbsp; (we push with +kx against the spring)</Step>
        <Step label="Integrate:"><InlineMath latex="W = k\left[\frac{x^2}{2}\right]_0^A = \frac{kA^2}{2}" /></Step>
        <Step label="Result:">W = ½kA² — this is exactly the elastic potential energy stored in the spring. ✓</Step>
      </WorkedExample>

      <h2>25.3 Techniques of Integration</h2>

      <p>
        Two techniques cover most physics integrals:
      </p>

      <Definition number="25.1" title="Substitution (u-substitution)">
        If the integrand contains f(g(x))·g&apos;(x), let u = g(x), du = g&apos;(x)dx:
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.4rem', fontStyle: 'italic' }}>
          ∫ f(g(x)) g&apos;(x) dx = ∫ f(u) du
        </span>
        Example: ∫ 2x·sin(x²) dx → let u = x², du = 2x dx → ∫ sin u du = −cos(x²) + C
      </Definition>

      <Definition number="25.2" title="Integration by Parts">
        Derived from the product rule: d(uv) = u dv + v du → ∫u dv = uv − ∫v du.
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.4rem', fontStyle: 'italic' }}>
          ∫ u dv = uv − ∫ v du
        </span>
        Choose u to be the factor that simplifies when differentiated; dv = the remainder.
        Example: ∫ t·eᵃᵗ dt — let u = t, dv = eᵃᵗ dt → teᵃᵗ/a − ∫ eᵃᵗ/a dt = (t/a − 1/a²)eᵃᵗ + C
      </Definition>

      <WorkedExample number="25.3" title="Moment of Inertia by Integration">
        <p>
          Find the moment of inertia of a uniform thin rod of mass M and length L about its center.
        </p>
        <Step label="Setup:">I = ∫ r² dm. Linear mass density: λ = M/L, so dm = λ dx = (M/L) dx</Step>
        <Step label="Limits:">Rod extends from x = −L/2 to x = +L/2</Step>
        <Step label="Integrate:">I = ∫ from −L/2 to L/2 of x²(M/L) dx = (M/L) [x³/3] evaluated from −L/2 to L/2</Step>
        <Step label="Evaluate:">I = (M/L) × (1/3)[(L/2)³ − (−L/2)³] = (M/L)(1/3)(L³/4) = <strong>ML²/12</strong></Step>
      </WorkedExample>

      <h2>25.4 Partial Derivatives and Gradients</h2>

      <p>
        When a function depends on multiple variables, the <strong>partial derivative</strong>{' '}
        ∂f/∂x treats all other variables as constants. The <strong>gradient</strong> vector
        collects all partial derivatives and points in the direction of steepest increase:
      </p>

      <EqNumbered number="25.3">∇f = (∂f/∂x) î + (∂f/∂y) ĵ + (∂f/∂z) k̂</EqNumbered>

      <p>
        In physics: electric field <strong>E</strong> = −∇V (gradient of potential); force from
        potential energy <strong>F</strong> = −∇U. The divergence ∇·<strong>E</strong> and curl
        ∇×<strong>B</strong> appear in Maxwell&apos;s equations, connecting all of electromagnetism.
      </p>

      <Definition number="25.3" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>A derivative is local rate of change:</strong> it is not always a constant slope.</li>
          <li><strong>Definite integrals accumulate signed area:</strong> negative regions subtract.</li>
          <li><strong>Use the chain rule with nested functions:</strong> missing inner derivatives is a common source of errors.</li>
          <li><strong>Partial derivatives hold other variables fixed:</strong> the constraint matters in physics formulas.</li>
        </ul>
      </Definition>

      <PracticeProblems section="25.1–25.4 Calculus">
        <InteractiveProblem n={1} difficulty="medium"
          answer={0.368} unit="" tolerance={0.02}
          hints={[
            'This is a product of two functions, so use the product rule.',
            'The derivative of e⁻ˣ is −e⁻ˣ (chain rule).',
          ]}
          problemText="Find the derivative of f(x) = x²e⁻ˣ and evaluate it at x = 1."
          solution={<>f&apos;(x) = 2xe⁻ˣ − x²e⁻ˣ = x(2 − x)e⁻ˣ. f&apos;(1) = 1 × 1 × e⁻¹ = <strong>0.368</strong>. The factor (2 − x) also shows that f peaks at x = 2.</>}>
          Find the derivative of f(x) = x²e⁻ˣ and evaluate it at x = 1.
        </InteractiveProblem>

        <InteractiveProblem n={2} difficulty="medium"
          answer={6} unit="J" tolerance={0.02}
          hints={[
            'The force changes along the way, so integrate F over x.',
            'Integrate each term separately: x becomes x²/2 and x³ becomes x⁴/4.',
          ]}
          problemText="A stiffening spring pulls back with force F = kx + βx³, where k = 200 N/m and β = 5000 N/m³. Find the work needed to stretch it from x = 0 to x = 0.20 m."
          solution={<>W = kx²/2 + βx⁴/4 = 200(0.20)²/2 + 5000(0.20)⁴/4 = 4.0 + 2.0 = <strong>6.0 J</strong></>}>
          A stiffening spring pulls back with force F = kx + βx³, where k = 200 N/m and β = 5000 N/m³. Find the work needed to stretch it from x = 0 to x = 0.20 m.
        </InteractiveProblem>

        <InteractiveProblem n={3} difficulty="medium"
          answer={0.5} unit="ML²" tolerance={0.02}
          hints={[
            'Use dm = cx dx. You need two integrals: one for the mass and one for the moment of inertia.',
            'M = ∫ cx dx and I = ∫ x²(cx) dx, both from 0 to L. Then eliminate c.',
          ]}
          problemText="A rod of mass M and length L is heavier toward one end: its density is λ(x) = cx, where x is measured from the light end. Find its moment of inertia about the light end, as a multiple of ML²."
          solution={<>M = cL²/2, so c = 2M/L². I = cL⁴/4 = (2M/L²)(L⁴/4) = <strong>0.5 ML²</strong>. A uniform rod gives ML²/3 about its end. This one is larger because more of the mass is far from the axis.</>}>
          A rod of mass M and length L is heavier toward one end: its density is λ(x) = cx, where x is measured from the light end. Find its moment of inertia about the light end, as a multiple of ML².
        </InteractiveProblem>

        <Problem n={4} difficulty="medium"
          solution={<>∫₀^π x sin x dx. Integration by parts: u = x, dv = sin x dx → du = dx, v = −cos x. = [−x cos x]₀^π + ∫₀^π cos x dx = (−π cos π + 0) + [sin x]₀^π = −π(−1) + (0−0) = π.</>}>
          Evaluate ∫₀^π x sin x dx using integration by parts.
        </Problem>

        <Problem n={5} difficulty="hard"
          solution={<>The gravitational field of a uniform sphere of mass M at exterior point r {'>'} R: by the shell theorem (proved by Newton, derivable by Gauss&apos;s law analogue), all shells contribute as if their mass is at the center: g = −GM/r² r̂. For r {'<'} R (interior): only the mass enclosed <InlineMath latex="M_{\text{enc}} = M(r/R)^3" /> contributes → g = −GMr/R³ r̂ (linear in r — like a harmonic oscillator!). At the center: g = 0 by symmetry. So |g| rises linearly to its maximum GM/R² at the surface r = R, then falls as 1/r². Proof uses ∫₀^R 4πr²ρ dr = M for uniform density ρ = 3M/(4πR³).</>}>
          Derive the gravitational field g(r) both inside and outside a uniform solid sphere of mass M and radius R. At what radius is g maximum?
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Derivative f\'(x) = lim[f(x+h)−f(x)]/h — instantaneous rate of change; slope of tangent.',
        'Fundamental theorem: ∫_a^b f dx = F(b) − F(a), linking differentiation and integration.',
        'Power rule, chain rule, product rule — these three handle 90% of physics derivatives.',
        'Standard techniques: u-substitution reverses chain rule; integration by parts reverses product rule.',
        'Partial derivatives treat other variables as constants; the gradient ∇f points toward steepest increase.',
        'E = −∇V and F = −∇U connect field equations to potential — calculus is the bridge.',
      ]} />
    </div>
  );
}
