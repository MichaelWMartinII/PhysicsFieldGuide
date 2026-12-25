import {
  Definition, Theorem, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, InlineMath, Prerequisites, Takeaways, LearningGoals
} from '@/components/textbook';

export default function TensorCalculusPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Mathematics · Advanced Topics</div>
      <h1>Tensor Calculus &amp; Differential Geometry</h1>
      <p className="subtitle">
        Tensors generalize vectors and matrices to arbitrary rank and coordinate system.
        Differential geometry is their natural home — curved spaces, covariant derivatives,
        and the Riemann curvature tensor are the mathematical language of general relativity
        and gauge theories.
      </p>

      <Prerequisites items={['Linear algebra (Ch. LA)', 'Vectors and calculus (Ch. 24–25)', 'General relativity (Ch. GR)', 'Group theory (Ch. GT)']} />

      <LearningGoals items={[
        'Define a tensor of type (p, q) by its transformation law and explain why tensor equations are valid in all coordinate systems.',
        'Compute Christoffel symbols from the metric and use them to write the covariant derivative and the geodesic equation.',
        'Calculate the Riemann tensor from Christoffel symbols, and obtain the Ricci tensor, Ricci scalar, and Einstein tensor by contraction.',
        'State Stokes\' theorem in differential-form language and show how it unifies the fundamental theorem of calculus, Green\'s theorem, and the divergence theorem.',
        'Write Maxwell\'s equations as F = dA, dF = 0, d(*F) = *J and identify gauge invariance as A → A + dλ.',
      ]} />

      <h2>TC.1 Tensors</h2>

      <Definition number="TC.1" title="Tensor">
        A <strong>tensor</strong> of type (p, q) is a multilinear map from p copies of a
        dual space V* and q copies of a vector space V to the reals. In component form, a
        (1,1) tensor T transforms as:
        <span style={{ display: 'block', marginTop: '0.5rem', textAlign: 'center', fontStyle: 'italic' }}>
          <InlineMath latex="T'^{\mu}{}_{\nu} = \dfrac{\partial x'^{\mu}}{\partial x^{\alpha}} \dfrac{\partial x^{\beta}}{\partial x'^{\nu}}\, T^{\alpha}{}_{\beta}" />
        </span>
        A tensor equation valid in one coordinate system is valid in all — this is the
        power of tensor notation for expressing physical laws (general covariance).
      </Definition>

      <p>
        <strong>Contraction</strong>: sum over a repeated upper and lower index. Contracts
        a (p,q) tensor to (p−1, q−1). The trace: <InlineMath latex="T = T^{\mu}{}_{\mu}" /> is a scalar.
      </p>

      <p>
        <strong>Raising and lowering indices</strong>: with the metric <InlineMath latex="g_{\mu\nu}" />:{' '}
        <InlineMath latex="T_\mu = g_{\mu\nu} T^\nu" />. In flat Minkowski space: <InlineMath latex="g_{\mu\nu} = \operatorname{diag}(-1, +1, +1, +1)" />.
      </p>

      <p>
        The <strong>Levi-Civita tensor</strong> <InlineMath latex="\varepsilon^{\mu\nu\rho\sigma}" /> (totally antisymmetric, <InlineMath latex="\varepsilon^{0123} = 1/\sqrt{-g}" />)
        is used to construct dual tensors and volume forms.
      </p>

      <h2>TC.2 Covariant Derivative and Christoffel Symbols</h2>

      <p>
        On a curved manifold, ordinary partial derivatives do not transform as tensors.
        The <strong>covariant derivative</strong> corrects for the change of basis:
      </p>

      <EqNumbered number="TC.1" latex="\nabla_\mu V^\nu = \partial_\mu V^\nu + \Gamma^{\nu}_{\mu\lambda} V^\lambda \qquad \text{(covariant derivative of a vector)}" />

      <EqNumbered number="TC.2" latex="\Gamma^{\lambda}_{\mu\nu} = \tfrac{1}{2} g^{\lambda\sigma} \left(\partial_\mu g_{\nu\sigma} + \partial_\nu g_{\mu\sigma} - \partial_\sigma g_{\mu\nu}\right) \qquad \text{(Christoffel symbols)}" />

      <p>
        The Christoffel symbols are NOT tensors (they vanish in local inertial frames).
        Key properties: <InlineMath latex="\Gamma^{\lambda}_{\mu\nu} = \Gamma^{\lambda}_{\nu\mu}" /> (symmetric in lower indices), metric compatibility{' '}
        <InlineMath latex="\nabla_\lambda g_{\mu\nu} = 0" /> (parallel transport preserves lengths).
      </p>

      <p>
        <strong>Geodesic equation</strong>: the straightest path on a curved manifold
        (generalizes straight lines). Free-falling particles follow geodesics:
      </p>

      <EqNumbered number="TC.3" latex="\frac{d^2 x^\mu}{d\tau^2} + \Gamma^{\mu}_{\nu\rho} \frac{dx^\nu}{d\tau} \frac{dx^\rho}{d\tau} = 0 \qquad \text{(geodesic equation)}" />

      <h2>TC.3 Curvature</h2>

      <p>
        The <strong>Riemann curvature tensor</strong> measures the failure of parallel transport
        around a loop. The commutator of covariant derivatives:
      </p>

      <EqNumbered number="TC.4" latex="[\nabla_\mu, \nabla_\nu]\, V^\rho = R^{\rho}{}_{\sigma\mu\nu} V^\sigma \qquad \text{(defines the Riemann tensor)}" />

      <EqNumbered number="TC.5" latex="R^{\rho}{}_{\sigma\mu\nu} = \partial_\mu \Gamma^{\rho}_{\nu\sigma} - \partial_\nu \Gamma^{\rho}_{\mu\sigma} + \Gamma^{\rho}_{\mu\lambda} \Gamma^{\lambda}_{\nu\sigma} - \Gamma^{\rho}_{\nu\lambda} \Gamma^{\lambda}_{\mu\sigma}" />

      <p>
        Contractions give lower-rank tensors:{' '}
        <strong>Ricci tensor</strong>: <InlineMath latex="R_{\mu\nu} = R^{\lambda}{}_{\mu\lambda\nu}" /> (trace of Riemann).{' '}
        <strong>Ricci scalar</strong>: <InlineMath latex="R = g^{\mu\nu} R_{\mu\nu}" /> (full trace).{' '}
        <strong>Einstein tensor</strong>: <InlineMath latex="G_{\mu\nu} = R_{\mu\nu} - \tfrac{1}{2} g_{\mu\nu} R" /> (divergence-free: <InlineMath latex="\nabla^\mu G_{\mu\nu} = 0" />).
      </p>

      <p>
        Symmetries of Riemann: <InlineMath latex="R_{\mu\nu\rho\sigma} = -R_{\nu\mu\rho\sigma}" />, <InlineMath latex="R_{\mu\nu\rho\sigma} = -R_{\mu\nu\sigma\rho}" />, <InlineMath latex="R_{\mu\nu\rho\sigma} = R_{\rho\sigma\mu\nu}" />,{' '}
        <InlineMath latex="R_{\mu[\nu\rho\sigma]} = 0" /> (first Bianchi). Number of independent components: n²(n²−1)/12
        (= 20 in 4D spacetime).
      </p>

      <WorkedExample number="TC.1" title="Christoffel Symbols for the 2-Sphere">
        <p>
          Calculate the Christoffel symbols for the 2-sphere ds² = R²(dθ² + sin²θ dφ²).
        </p>
        <Step label="Metric:"><InlineMath latex="g_{\theta\theta} = R^2,\ g_{\phi\phi} = R^2 \sin^2\theta,\ g_{\theta\phi} = 0" />. Inverse: <InlineMath latex="g^{\theta\theta} = 1/R^2,\ g^{\phi\phi} = 1/(R^2 \sin^2\theta)" />.</Step>
        <Step label="Non-zero symbols:"><InlineMath latex="\Gamma^{\theta}_{\phi\phi} = -\tfrac{1}{2} g^{\theta\theta} \partial_\theta g_{\phi\phi} = -\tfrac{1}{2}(1/R^2) \times 2R^2 \sin\theta\cos\theta = -\sin\theta\cos\theta" />.</Step>
        <Step label="More symbols:"><InlineMath latex="\Gamma^{\phi}_{\theta\phi} = \Gamma^{\phi}_{\phi\theta} = \tfrac{1}{2} g^{\phi\phi} \partial_\theta g_{\phi\phi} = \tfrac{1}{2} \dfrac{1}{R^2 \sin^2\theta} \times 2R^2 \sin\theta\cos\theta = \cot\theta" />.</Step>
        <Step label="Geodesics:">Great circles! The geodesic equation gives d²θ/ds² − sinθ cosθ (dφ/ds)² = 0. For equatorial orbit θ=π/2: dφ/ds = const (great circle). Deviation from great circle: parallel transport of a vector around a loop at colatitude θ rotates it by the enclosed solid angle 2π(1−cosθ) (for the equator this is 2π, i.e. no net rotation). This geometric phase is holonomy — related to Berry phase.</Step>
      </WorkedExample>

      <h2>TC.4 Differential Forms</h2>

      <p>
        A <strong>p-form</strong> is a totally antisymmetric (0,p) tensor. They integrate
        naturally over p-dimensional surfaces:
      </p>

      <EqNumbered number="TC.6" latex="\omega = \omega_{\mu_1 \cdots \mu_p}\, dx^{\mu_1} \wedge \cdots \wedge dx^{\mu_p} \qquad (p\text{-form})" />

      <p>
        The <strong>exterior derivative</strong> d maps p-forms to (p+1)-forms: d² = 0 (nilpotent).
        The <strong>Hodge star</strong> * maps p-forms to (n−p)-forms (n = dimension).
      </p>

      <Theorem number="TC.1" title="Stokes' Theorem (General)">
        For any (n−1)-form ω on an n-manifold M with boundary ∂M:
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>
          <InlineMath latex="\int_M d\omega = \int_{\partial M} \omega" />
        </span>
        This unifies: the fundamental theorem of calculus (n=1), Green&apos;s theorem (n=2),
        Stokes&apos; theorem (n=2, a surface in 3D space), and the divergence theorem (n=3). Maxwell&apos;s equations in
        form language: dF = 0 (Bianchi), d(*F) = *J (equation of motion) — elegant and
        coordinate-free.
      </Theorem>

      <p>
        <strong>Gauge theory in form language:</strong> the electromagnetic potential is a 1-form{' '}
        <InlineMath latex="A = A_\mu\, dx^\mu" />. Field strength: <InlineMath latex="F = dA = \tfrac{1}{2}(\partial_\mu A_\nu - \partial_\nu A_\mu)\, dx^\mu \wedge dx^\nu" />.
        Gauge transformation: A → A + dλ (for scalar λ). F is gauge-invariant: d(dλ) = 0.
        Non-Abelian gauge fields (Yang-Mills): F = dA + A ∧ A — the A∧A term encodes
        self-interaction (gluons interact with gluons).
      </p>

      <h2>TC.5 Fiber Bundles and Topology</h2>

      <p>
        A <strong>fiber bundle</strong> is a manifold E (total space) that locally looks like
        a product B × F (base × fiber) but may be twisted globally. Physical examples:
      </p>

      <p>
        <strong>Tangent bundle TM:</strong> at each point of spacetime, attach the tangent
        space. Tensors are sections of tensor products of TM and T*M.
      </p>

      <p>
        <strong>Principal bundle:</strong> a Lie group G acts on the fiber. Gauge fields are
        connections on principal bundles. Curvature of the connection = field strength F.
        The Chern-Weil homomorphism expresses topological invariants
        (Chern classes) as integrals of curvature: F for the first Chern number, F ∧ F for the second. The first is the mathematical basis of the TKNN formula for the quantum Hall effect.
      </p>

      <p>
        <strong>Characteristic classes:</strong> Chern class c₁(E) = [F/(2π)] ∈ H²(M, ℤ) — the
        integral of F/(2π) over a closed surface is an integer (first Chern number). This
        is the mathematical origin of quantization in physics: charge quantization, magnetic
        monopole charge, quantum Hall conductance.
      </p>

      <Definition number="TC.2" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Indices are bookkeeping, not decoration:</strong> upper and lower positions encode transformation behavior.</li>
          <li><strong>Repeated indices imply summation:</strong> free indices must match on both sides of an equation.</li>
          <li><strong>Partial derivatives are not tensorial in curved coordinates:</strong> covariant derivatives correct for connection terms.</li>
          <li><strong>The metric raises and lowers indices:</strong> it also defines lengths, angles, and contractions.</li>
        </ul>
      </Definition>

      <PracticeProblems section="TC.1–TC.5 Tensor Calculus">
        <InteractiveProblem n={1}
          ask="the number in front of 1/R² in the Ricci scalar" difficulty="easy"
          answer={2} unit="R⁻²" tolerance={0.02}
          hints={['In 2D, the only independent component is R_(θφθφ) = R² sin²θ.', 'Ricci scalar: R = 2 g^(θθ) g^(φφ) R_(θφθφ) = 2 R_(θφθφ) / det(g) — simplify to 2/R².']}
          problemText="Calculate the Ricci scalar R for a unit 2-sphere (R = 1 m). Enter the numerical prefactor in the result R = ?/R²."
          solution={<>Riemann tensor for a 2-sphere of radius R. In 2D, the Riemann tensor has only one independent component: R_(θφθφ). Compute from Christoffel symbols: R^θ_φθφ = ∂_θ Γ^θ_φφ − ∂_φ Γ^θ_θφ + Γ^θ_θλ Γ^λ_φφ − Γ^θ_φλ Γ^λ_θφ. Γ^θ_φφ = −sinθ cosθ, all others: Γ^θ_θφ = 0. R^θ_φθφ = ∂_θ(−sinθ cosθ) − 0 + 0 − Γ^θ_φφ Γ^φ_θφ. = −(cos²θ − sin²θ) + sinθ cosθ × cotθ = −cos²θ + sin²θ + cos²θ = sin²θ. Riemann tensor: R_(θφθφ) = g_(θθ) R^θ_φθφ = R² sin²θ. Ricci scalar: R = 2R_(θφθφ)/g = 2R²sin²θ/(R²×R²sin²θ) = 2/R². Constant curvature R = 2/R² as expected for a sphere. Gaussian curvature K = 1/R² (sectional curvature). This is why on a sphere of radius R, the excess angle in a triangle is A/(R²) where A is area.</>}>
          Calculate the Riemann tensor and Ricci scalar for a 2-sphere of radius R. Verify that R = 2/R².
        </InteractiveProblem>

        <InteractiveProblem n={2} difficulty="medium"
          answer={90} unit="degrees" tolerance={0.02}
          hints={['The holonomy equals the solid angle Ω subtended by the spherical triangle.', 'This right-angled triangle (vertices at N pole, equator φ=0, equator φ=π/2) encloses Ω = π/2 steradians → rotation angle π/2 rad = 90°.']}
          problemText="Parallel transport a vector around a spherical triangle (North Pole, equator φ=0, equator φ=π/2). By what angle (in degrees) does the vector rotate after the loop?"
          solution={<>Parallel transport on a sphere: take a vector V tangent to the sphere at the North Pole (θ=0), pointing down the φ=0 meridian (south). Transport along: (1) the 0° meridian to the equator (θ=π/2). (2) Along the equator from φ=0 to φ=π/2. (3) Back up the 90° meridian to the North Pole. Path 1 (meridian): a meridian is a geodesic and V starts along it, so V stays along it. At the equator V still points south. Path 2 (equator, θ=π/2): dV_θ/dφ = sinθ cosθ V_φ = 0 and dV_φ/dφ = −cotθ V_θ = 0, since cosθ = 0 there. V keeps pointing south. Path 3 (back up meridian): V points south, along this meridian, all the way up. Back at the pole it points down the φ=90° meridian instead of the φ=0 one. Net result: V has turned by 90°, which equals the solid angle Ω subtended by the triangle = π/2 (for this triangle). This is holonomy. The phase rotation = Ω/2 for spin-½ (Berry phase). For a full loop on the sphere: holonomy = solid angle of enclosed region.</>}>
          Parallel transport a vector around a spherical triangle with vertices at the North Pole, (θ=π/2, φ=0), and (θ=π/2, φ=π/2). By what angle (degrees) is the vector rotated?
        </InteractiveProblem>

        <Problem n={3} difficulty="medium"
          solution={<>Maxwell's equations in form language. 4D spacetime, F = dA. Component: F_μν = ∂_μ A_ν − ∂_ν A_μ. F_01 = −E_x, F_12 = B_z, etc. (with c=1 and signature −+++). Bianchi identity: dF = 0 → ∂_λ F_μν + ∂_μ F_νλ + ∂_ν F_λμ = 0 (cyclic). In 3+1: these give ∇·B = 0 and ∇×E + ∂B/∂t = 0 (source-free Maxwell equations). d(*F) = *J. Explicitly: ∂_μ F^νμ = μ₀J^ν → ∇·E = ρ/ε₀ and ∇×B − ∂E/∂t = μ₀J. So: dF = 0 gives two source-free equations; d*F = *J gives two equations with sources. Conservation: d(*J) = d(d*F) = 0 → ∂_μ J^μ = 0 (charge conservation). Gauge invariance: A → A + dλ, F → F + d(dλ) = F (F is gauge invariant). In non-Abelian (Yang-Mills): F = dA + A∧A. d_A F = 0 (covariant Bianchi). d_A *F = *J (equation of motion).</>}>
          Write Maxwell's equations in differential form language: F = dA, dF = 0, d(*F) = *J. Show how these reduce to the standard vector equations.
        </Problem>

        <Problem n={4} difficulty="hard"
          solution={<>Chern-Simons theory in 2+1D: L = k/(4π) Tr(A∧dA + (2/3)A∧A∧A). This is a topological field theory — no metric appears. Equations of motion: F = dA + A∧A = 0 (flat connection). Gauge invariance: under A → g^(-1)Ag + g^(-1)dg, L changes by a boundary term + topological winding number term (k must be integer for gauge invariance of <InlineMath latex="e^{iS}" />). The coupling k is the level. Hilbert space: topological states = representation of mapping class group of the spatial surface. For k=1 on a torus: dim H = 1 (Abelian, U(1)). Anyon statistics: loop around Wilson line gives phase e^(2πi/k) → anyons with statistics θ = π/k. Quantum Hall: k = ν^(-1) for filling fraction ν. Laughlin state ν=1/3: k=3, anyon charge e/3, phase θ = π/3. Topological quantum computation: braiding non-Abelian anyons (SU(2) theory with k≥2) implements unitary gates. Jones polynomial of knots = Chern-Simons partition function on 3-sphere (Witten 1989, Fields Medal).</>}>
          Describe Chern-Simons theory and its role in the fractional quantum Hall effect. What is the connection between the Chern-Simons level k, anyon statistics, and the filling fraction?
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Tensors transform as products of Jacobians. Tensor equations are coordinate-independent.',
        'Covariant derivative: ∇_μ V^ν = ∂_μ V^ν + Γ^ν_(μλ) V^λ. Metric compatible: ∇g = 0.',
        'Riemann tensor R^ρ_(σμν): measures curvature via [∇_μ, ∇_ν] V^ρ. Ricci scalar R = g^(μν) R_(μν).',
        'Differential forms: d² = 0. Stokes: ∫_M dω = ∫_(∂M) ω — unifies all integration theorems.',
        'Maxwell in forms: F = dA, dF = 0, d*F = *J. Gauge: A → A + dλ leaves F invariant.',
        'Fiber bundles: connections = gauge fields, curvature = field strength. Chern numbers are topological integers.',
      ]} />
    </div>
  );
}
