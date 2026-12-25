import InductionSimClient from '@/components/sims/InductionSimClient';
import {
  Definition, WorkedExample, Step,
  PracticeProblems, Problem, InteractiveProblem, EqNumbered, Figure, Prerequisites, Takeaways, LearningGoals, InlineMath, HistoryNote,
  ApplicationNote
} from '@/components/textbook';

export default function InductionPage() {
  return (
    <div className="chapter">
      <div className="chapter-label">Electromagnetism · Chapter 18</div>
      <h1>Electromagnetic Induction</h1>
      <p className="subtitle">
        A changing magnetic flux generates an electric field. This single principle — Faraday&apos;s
        law — is the basis of every electrical generator, transformer, and induction motor ever built.
      </p>

      <Prerequisites items={['Magnetic fields (Ch. 17)', 'Basic calculus — derivatives and the concept of rate of change']} />

      <LearningGoals items={[
        'Calculate magnetic flux through a surface and identify the ways flux can change.',
        'Use Faraday\'s law to find induced EMF from changing B, area, or angle.',
        'Apply Lenz\'s law to determine the direction of induced current.',
        'Explain motional EMF from the magnetic force on moving charges.',
        'Connect induction to generators, transformers, and back-EMF in motors.',
      ]} />

      <h2>18.1 Magnetic Flux</h2>

      <HistoryNote
        year="1831"
        title="Faraday's induction ring"
        source="Michael Faraday, Experimental Researches in Electricity, first series on electromagnetic induction."
        furtherReading={[{ label: "Michael Faraday", url: "https://en.wikipedia.org/wiki/Michael_Faraday" }]}
      >
        Michael Faraday had no university education and no mathematical training worth mentioning — the son of a blacksmith, he had apprenticed as a bookbinder before talking his way
        into the Royal Institution as Humphry Davy's assistant. On August 29, 1831, he wound two coils around an iron ring, connected one to a battery, and watched the galvanometer needle
        flick only when he made or broke the circuit — not while current was steady. He spent months following that flicker. Every generator and transformer in the world
        traces back to that morning in his laboratory.
      </HistoryNote>

      <p>
        Before stating Faraday&apos;s law, we need the concept of <strong>magnetic flux</strong>{' '}
        through a surface. Flux is the total amount of magnetic field threading through an area,
        accounting for the angle between <InlineMath latex="\mathbf{B}" /> and the surface:
      </p>

      <EqNumbered number="18.1" latex="\Phi_B = \int \mathbf{B}\cdot d\mathbf{A} = BA\cos\theta \qquad \text{(uniform field, flat surface)}" />

      <p>
        The SI unit of magnetic flux is the <strong>weber</strong> (<InlineMath latex="\mathrm{Wb} = \mathrm{T\,m^2}" />). Flux is maximum
        when <InlineMath latex="\mathbf{B}" /> is perpendicular to the surface (<InlineMath latex="\theta = 0^\circ" />, area faces the field) and zero when <InlineMath latex="\mathbf{B}" />{' '}
        is parallel to the surface (<InlineMath latex="\theta = 90^\circ" />, field skims the area).
      </p>

      <h2>18.2 Faraday&apos;s Law</h2>

      <Definition number="18.1" title="Faraday's Law of Electromagnetic Induction">
        The electromotive force (EMF) induced in a closed loop is equal to the negative rate of
        change of magnetic flux through the loop:
        <span style={{ display: 'block', textAlign: 'center', marginTop: '0.5rem', fontStyle: 'italic' }}>
          <InlineMath latex="\varepsilon = -N\frac{d\Phi_B}{dt}" />
        </span>
        where <InlineMath latex="N" /> is the number of turns in a coil. The negative sign encodes <strong>Lenz&apos;s law</strong>.
      </Definition>

      <p>
        The key insight is that flux can change in three ways: (1) the magnitude of <InlineMath latex="\mathbf{B}" /> changes,
        (2) the area of the loop changes, or (3) the angle between <InlineMath latex="\mathbf{B}" /> and the loop changes. Any
        of these produces an EMF and, if the circuit is closed, a current.
      </p>

      <Figure number="18.1" caption="Induction simulator. Move the magnet slowly, then quickly: the galvanometer responds to the rate of flux change, not the flux itself. Reverse the magnet direction to test Lenz&apos;s law, and increase the number of turns to see why coils amplify induced EMF.">
        <InductionSimClient />
      </Figure>

      <Definition number="18.2" title="Lenz's Law">
        The induced current flows in a direction such that the magnetic field it creates
        opposes the change in flux that caused it.
        <span style={{ display: 'block', marginTop: '0.5rem', color: 'var(--muted)', fontSize: '0.9rem' }}>
          If the flux through a loop is increasing, the induced current creates a field opposing
          that increase. If flux is decreasing, the induced current tries to maintain it. Lenz&apos;s
          law is a consequence of energy conservation — you must do work to move the magnet.
        </span>
      </Definition>

      <h2>18.3 Motional EMF</h2>

      <p>
        A conductor of length <InlineMath latex="L" /> moving with velocity <InlineMath latex="\mathbf{v}" /> through a magnetic field <InlineMath latex="\mathbf{B}" /> experiences
        a force <InlineMath latex="q\mathbf{v}\times\mathbf{B}" /> on every charge carrier. This separates charges and creates a potential
        difference — a <strong>motional EMF</strong>:
      </p>

      <EqNumbered number="18.2" latex="\varepsilon = BLv \qquad \text{(conductor perpendicular to both }\mathbf{B}\text{ and }\mathbf{v}\text{)}" />

      <p>
        This is the operating principle of the electric generator: a coil of wire rotates in
        a magnetic field, its area projected onto the field direction varies as <InlineMath latex="\cos(\omega t)" />, so{' '}
        <InlineMath latex="\Phi_B = NBA\cos(\omega t)" />, and <InlineMath latex="\varepsilon = NBA\omega\sin(\omega t)" />. The output is sinusoidal alternating current
        (AC), and because transformers need a changing current, AC is what most power grids carry.
      </p>

      <WorkedExample number="18.1" title="EMF from a Changing Magnetic Field">
        <p>
          A circular loop of radius 10 cm lies in a uniform magnetic field that increases from
          0.2 T to 0.8 T in 0.5 s. Find the induced EMF.
        </p>
        <Step label="Area:"><InlineMath latex="A = \pi r^2 = \pi(0.10)^2 = 3.14\times10^{-2}\,\mathrm{m^2}" /></Step>
        <Step label="Change in flux:"><InlineMath latex="\Delta\Phi = \Delta B\,A = (0.8 - 0.2)(3.14\times10^{-2}) = 1.885\times10^{-2}\,\mathrm{Wb}" /></Step>
        <Step label="EMF:"><InlineMath latex="\varepsilon = -\Delta\Phi/\Delta t = -(1.885\times10^{-2})/0.5 = -0.0377\,\mathrm{V} \;\Rightarrow\; |\varepsilon| = 37.7\,\mathrm{mV}" /></Step>
        <Step label="Direction:">By Lenz&apos;s law, the induced current opposes the increasing flux — it flows to create <InlineMath latex="\mathbf{B}" /> opposing the increase.</Step>
      </WorkedExample>

      <ApplicationNote title="Faraday's law runs the modern electrical world">
        Every power transformer — whether at a substation stepping 138 kV down to 240 V for homes, or the brick on your laptop
        charger — works by induction. Wireless phone chargers pass an oscillating current through a transmit coil, creating
        changing flux that drives current in the receiver coil inside your phone without physical contact. Guitar pickups are
        permanent magnets wrapped in coils: a vibrating steel string changes the flux, generating the tiny signal that becomes
        amplified sound. An MRI scanner reads its signal as the tiny voltage that turning nuclei induce in a receiver coil. The motor in your washing machine, the
        generator at a wind turbine, the alternator in a car — all electromagnetic induction. Faraday's flicker in 1831
        became the infrastructure of civilization.
      </ApplicationNote>

      <h2>18.4 Inductance and Transformers</h2>

      <p>
        A coil opposes changes in current through itself because any change in current changes
        the flux through its own loops — this is <strong>self-inductance</strong>. The induced
        back-EMF is:
      </p>

      <EqNumbered number="18.3" latex="\varepsilon = -L\frac{dI}{dt} \qquad \text{(self-inductance)}" />

      <p>
        The inductance <InlineMath latex="L" /> (in henries, <InlineMath latex="\mathrm{H} = \mathrm{V\,s/A}" />) depends only on the coil's shape, its number of turns and what its core is made of. For a
        solenoid: <InlineMath latex="L = \mu_0n^2V" />, where <InlineMath latex="n" /> is turns per meter and <InlineMath latex="V" /> is the volume. Energy stored
        in an inductor: <InlineMath latex="U = \frac{1}{2}LI^2" />.
      </p>

      <p>
        A <strong>transformer</strong> uses mutual inductance — the flux from one coil threading
        a second coil — to step voltage up or down. With <InlineMath latex="N_1" /> turns in the primary and <InlineMath latex="N_2" /> in
        the secondary, and assuming all flux is shared:
      </p>

      <EqNumbered number="18.4" latex="\frac{V_2}{V_1} = \frac{N_2}{N_1} \qquad \text{(ideal transformer)}" />

      <p>
        Power is conserved (<InlineMath latex="I_1V_1 = I_2V_2" />), so stepping voltage up steps current down by the
        same factor. This is why electrical power is transmitted at high voltage (low current,
        low resistive loss <InlineMath latex="I^2R" />) and stepped down near homes. Without the transformer —
        without induction — the modern power grid would be impossible.
      </p>

      <Definition number="18.3" title="Common Traps">
        <ul style={{ marginTop: '0.4rem' }}>
          <li><strong>Flux is not just field strength:</strong> it also depends on area and angle.</li>
          <li><strong>Constant flux gives no EMF:</strong> a large steady flux induces nothing unless it changes.</li>
          <li><strong>The minus sign is physical:</strong> Lenz&apos;s law enforces energy conservation by opposing the change.</li>
          <li><strong>Motional EMF needs geometry:</strong> ε = BLv assumes B, L, and v are mutually perpendicular.</li>
          <li><strong>Transformers need changing current:</strong> ideal transformers work with AC, not steady DC.</li>
        </ul>
      </Definition>

      <WorkedExample number="18.2" title="Step-Down Transformer">
        <p>
          A transformer has 2000 primary turns and 100 secondary turns. The primary is connected
          to 240 V AC. Find the secondary voltage and the secondary current if the load is 12 Ω.
        </p>
        <Step label="Turns ratio:"><InlineMath latex="N_2/N_1 = 100/2000 = 1/20" /></Step>
        <Step label="Secondary voltage:"><InlineMath latex="V_2 = V_1(N_2/N_1) = 240(1/20) = 12\,\mathrm{V}" /></Step>
        <Step label="Secondary current:"><InlineMath latex="I_2 = V_2/R = 12/12 = 1\,\mathrm{A}" /></Step>
        <Step label="Primary current:"><InlineMath latex="I_1 = I_2(N_2/N_1) = 1(1/20) = 0.05\,\mathrm{A}" /> (power conserved: <InlineMath latex="240(0.05)=12(1)=12\,\mathrm{W}" /> ✓)</Step>
      </WorkedExample>

      <PracticeProblems section="18.1–18.4 Electromagnetic Induction">
        <InteractiveProblem n={1} difficulty="medium"
          answer={1.51} unit="V" tolerance={0.02}
          hints={[
            'Flipping the coil reverses the flux through it. It does not just drop to zero.',
            'The change in flux is 2BA per turn. Multiply by N and divide by the time.',
          ]}
          problemText="A flat coil of 50 turns and radius 4.0 cm faces straight into a 0.30 T magnetic field. It is flipped over (turned through 180°) in 0.10 s. Find the size of the average induced EMF."
          solution={<>A = π(0.040)² = 5.03×10⁻³ m². The flux goes from +BA to −BA, so ΔΦ = 2BA = 2(0.30)(5.03×10⁻³) = 3.02×10⁻³ Wb per turn. ε = NΔΦ/Δt = 50(3.02×10⁻³)/0.10 = <strong>1.51 V</strong></>}>
          A flat coil of 50 turns and radius 4.0 cm faces straight into a 0.30 T magnetic field. It is flipped over (turned through 180°) in 0.10 s. Find the size of the average induced EMF.
        </InteractiveProblem>

        <InteractiveProblem n={2} difficulty="easy"
          answer={0.20} unit="A" tolerance={0.02}
          hints={[
            'An ideal transformer loses no energy, so power in equals power out.',
            'I₁V₁ = I₂V₂.',
          ]}
          problemText="A doorbell transformer steps 120 V down to 16 V. While the bell rings it draws 1.5 A from the secondary. If the transformer is ideal, what current flows in the primary?"
          solution={<>Power delivered = 16 V × 1.5 A = 24 W. I₁ = 24/120 = <strong>0.20 A</strong>. The voltage goes down by a factor of 7.5, so the current goes up by the same factor.</>}>
          A doorbell transformer steps 120 V down to 16 V. While the bell rings it draws 1.5 A from the secondary. If the transformer is ideal, what current flows in the primary?
        </InteractiveProblem>

        <InteractiveProblem n={3} difficulty="medium"
          answer={0.48} unit="V" tolerance={0.02}
          hints={['ε = BLv. All three quantities must be mutually perpendicular.']}
          problemText="A 0.4 m rod moves at 3 m/s perpendicular to a 0.4 T field. Find the motional EMF (V)."
          solution={<>ε = BLv = 0.4 × 0.4 × 3 = <strong>0.48 V</strong></>}>
          A conducting rod of length 0.4 m moves at 3 m/s perpendicular to a 0.4 T magnetic field. Find the induced EMF.
        </InteractiveProblem>

        <Problem n={4} difficulty="medium"
          solution={<>Lenz&apos;s law: the induced current opposes the cause. (a) Magnet approaching N-pole first: induced current creates a repelling N-pole facing the magnet → current flows counterclockwise (as viewed from magnet side). (b) Magnet receding: induced current tries to pull magnet back → creates an attracting S-pole facing magnet → current flows clockwise. In both cases, work must be done against the magnetic force — energy conservation demands it, and Lenz&apos;s law guarantees it.</>}>
          A bar magnet (N-pole leading) is pushed toward a coil, then pulled away. In each case, determine the direction of induced current and the force on the magnet. Explain how this exemplifies energy conservation.
        </Problem>

        <Problem n={5} difficulty="hard"
          solution={<>AC generator: a coil rotates with angular frequency ω in uniform B field. Φ = NBAcos(ωt). By Faraday: <InlineMath latex="\varepsilon = NBA\omega\sin(\omega t) = \varepsilon_{\text{max}}\sin(\omega t)" />. This is sinusoidal EMF with amplitude <InlineMath latex="\varepsilon_{\text{max}} = NBA\omega" />. Peak voltage increases with N (turns), B (field strength), A (coil area), and ω (rotation rate). A motor is the reverse: a current-carrying coil experiences torque τ = NIAB sin θ. The back-EMF of the motor opposes the supply voltage — this is why motors draw huge current at startup (no back-EMF) and less at full speed.</>}>
          Derive the sinusoidal EMF output of an AC generator from first principles using Faraday&apos;s law. What determines the peak voltage? How does the motor differ from the generator in principle?
        </Problem>
      </PracticeProblems>

      <Takeaways items={[
        'Magnetic flux: Φ_B = BA cos θ — the total field threading an area.',
        'Faraday\'s law: ε = −N dΦ/dt — any change in flux (from B, area, or angle) induces an EMF.',
        'Lenz\'s law: induced current opposes the flux change that caused it (energy conservation).',
        'Motional EMF: ε = BLv for a rod of length L moving at speed v in field B.',
        'Self-inductance: ε = −L dI/dt — a coil resists changes in its own current.',
        'Transformer: V₂/V₁ = N₂/N₁ — steps voltage up or down; enables the power grid.',
      ]} />
    </div>
  );
}
