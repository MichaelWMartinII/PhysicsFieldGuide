import katex from 'katex';

const superscripts: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁺': '+',
  '⁻': '-',
  '⁽': '(',
  '⁾': ')',
  'ⁿ': 'n',
  'ᵃ': 'a',
  'ᵇ': 'b',
  'ᵈ': 'd',
  'ⁱ': 'i',
  'ʲ': 'j',
  'ᵏ': 'k',
  'ˡ': 'l',
  'ᵐ': 'm',
  'ᵖ': 'p',
  'ʳ': 'r',
  'ˢ': 's',
  'ᵗ': 't',
  'ˣ': 'x',
  '\uE000': '.', // a decimal point between superscript digits (M³·⁵), see below
};

const subscripts: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
  '₊': '+',
  '₋': '-',
  '₍': '(',
  '₎': ')',
  'ₐ': 'a',
  'ₑ': 'e',
  'ᵢ': 'i',
  'ⱼ': 'j',
  'ₖ': 'k',
  'ₗ': 'l',
  'ₘ': 'm',
  'ₙ': 'n',
  'ₚ': 'p',
  'ᵣ': 'r',
  'ₛ': 's',
  'ₜ': 't',
  'ᵤ': 'u',
  'ᵥ': 'v',
  'ₓ': 'x',
};

const replacements: Array<[RegExp, string]> = [
  [/\u00a0+/g, ' '],
  [/&nbsp;/g, ' '],
  [/&gt;/g, '>'],
  [/&lt;/g, '<'],
  [/&apos;/g, "'"],
  [/&amp;/g, '&'],
  [/&/g, '\\&'],
  // In LaTeX ~ is a space and % starts a comment.
  [/~/g, '\\sim'],
  [/%/g, '\\%'],
  [/···|…|\.\.\./g, '\\cdots'],
  [/½/g, '\\frac{1}{2}'],
  [/¼/g, '\\frac{1}{4}'],
  [/⁄/g, '/'],
  [/∎/g, '\\blacksquare'],
  [/−/g, '-'],
  [/×/g, '\\times'],
  [/·/g, '\\cdot'],
  [/±/g, '\\pm'],
  [/≤/g, '\\le'],
  [/≥/g, '\\ge'],
  [/≈/g, '\\approx'],
  [/≡/g, '\\equiv'],
  [/∝/g, '\\propto'],
  [/→/g, '\\to'],
  [/∞/g, '\\infty'],
  [/∂/g, '\\partial'],
  [/∇/g, '\\nabla'],
  [/∫/g, '\\int'],
  [/∮/g, '\\oint'],
  [/□/g, '\\Box'],
  [/″/g, "''"],
  [/‖/g, '\\|'],
  // v∥ and v⊥ are components; a ∥ b and a ⊥ b are relations.
  [/(?<=[A-Za-z])∥/g, '_\\parallel'],
  [/(?<=[A-Za-z])⊥/g, '_\\perp'],
  [/∥/g, '\\parallel'],
  [/⊥/g, '\\perp'],
  // Σ and Π are usually sums and products, but not as the name of a matrix or
  // function: A = UΣV†, Σ = iGW, Π₀(q, ω).
  [/(?<=[A-Z])Σ(?=[A-Z])|Σ(?=\s*=)/g, '\\Sigma'],
  [/Π(?=₀|\()/g, '\\Pi'],
  [/Σ/g, '\\sum'],
  [/Π/g, '\\prod'],
  [/√/g, '\\sqrt'],
  [/ℏ/g, '\\hbar'],
  [/π/g, '\\pi'],
  [/Ω/g, '\\Omega'],
  [/ω/g, '\\omega'],
  [/ε/g, '\\varepsilon'],
  [/μ/g, '\\mu'],
  [/ρ/g, '\\rho'],
  [/σ/g, '\\sigma'],
  [/τ/g, '\\tau'],
  [/η/g, '\\eta'],
  [/κ/g, '\\kappa'],
  [/λ/g, '\\lambda'],
  [/Λ/g, '\\Lambda'],
  [/Γ/g, '\\Gamma'],
  [/Θ/g, '\\Theta'],
  [/Ξ/g, '\\Xi'],
  [/Υ/g, '\\Upsilon'],
  [/γ/g, '\\gamma'],
  [/β/g, '\\beta'],
  [/α/g, '\\alpha'],
  [/θ/g, '\\theta'],
  [/φ/g, '\\phi'],
  [/χ/g, '\\chi'],
  [/ψ/g, '\\psi'],
  [/Ψ/g, '\\Psi'],
  [/δ/g, '\\delta'],
  [/Δ/g, '\\Delta'],
  [/Φ/g, '\\Phi'],
  [/ν/g, '\\nu'],
  [/ζ/g, '\\zeta'],
  [/ξ/g, '\\xi'],
  [/ᵀ/g, '^T'],
  [/†/g, '^\\dagger'],
  [/_?☉/g, '_\\odot'],
];

function collapseScriptRuns(value: string, table: Record<string, string>, marker: '^' | '_') {
  const chars = Object.keys(table).join('');
  return value.replace(new RegExp(`[${chars}]+`, 'g'), (match) => {
    const body = [...match].map((char) => table[char] ?? char).join('');
    return `${marker}{${body}}`;
  });
}

// Combining marks written after a letter (r̂, x̄, ẋ, A⃗) become accents on it.
const combiningAccents: Array<[string, string]> = [
  ['\u0302', 'hat'],
  ['\u0303', 'tilde'],
  ['\u0304', 'bar'],
  ['\u0305', 'bar'],
  ['\u0307', 'dot'],
  ['\u0308', 'ddot'],
  ['\u20d7', 'vec'],
];

// "^(…)", "_(…)" and "√(…)" written in plain text become ^{…}, _{…} and
// \sqrt{…}, matching parentheses properly so nested groups like
// e^(−1/(N(0)V)) and √(m/(μ₀n_s e²)) keep their whole argument.
function braceParenGroups(value: string) {
  const openers = /(\^|_|\\sqrt ?)\(/g;
  let out = '';
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = openers.exec(value))) {
    let depth = 1;
    let i = match.index + match[0].length;
    for (; i < value.length && depth > 0; i += 1) {
      if (value[i] === '(') depth += 1;
      else if (value[i] === ')') depth -= 1;
    }
    if (depth !== 0) continue; // unbalanced: leave it alone
    const inner = value.slice(match.index + match[0].length, i - 1);
    const op = match[1].startsWith('\\') ? '\\sqrt' : match[1];
    out += value.slice(last, match.index) + `${op}{${braceParenGroups(inner)}}`;
    last = i;
    openers.lastIndex = i;
  }
  return out + value.slice(last);
}

const units = [
  'eV', 'meV', 'keV', 'MeV', 'GeV', 'TeV', 'Hz', 'kHz', 'MHz', 'GHz', 'THz',
  'fm', 'pm', 'nm', 'μm', 'mm', 'cm', 'km', 'Å', 'pc', 'kpc', 'Mpc', 'AU', 'ly',
  'fs', 'ps', 'ns', 'μs', 'ms', 'min', 'yr', 'Myr', 'Gyr', 'kg', 'mol',
  'Pa', 'kPa', 'MPa', 'GPa', 'atm', 'bar', 'pN', 'nN', 'kN', 'mJ', 'kJ', 'MJ', 'GJ', 'TJ', 'PJ', 'kWh', 'erg',
  'mW', 'kW', 'MW', 'GW', 'mV', 'kV', 'mA', 'μC', 'nC', 'μW', 'μV', 'μA', 'μF', 'nF', 'pF', 'mH', 'kΩ', 'MΩ',
  'nT', 'μT', 'mT', 'nK', 'μK', 'mK', 'rad', 'rpm', 'dB', 'Bq', 'cal', 'kcal',
  'am', 'day', 'sr', 'lm', 'Wb', 'Ry', 'emu', 'mM', 'mS', 'mPa', 'bp', 'PeV', 'EeV',
];
const shortUnits = ['m', 's', 'g', 'N', 'J', 'W', 'K', 'V', 'A', 'C', 'T', 'F', 'H', 'h', 'G', 'L', 'Ω', 'u'];
const longUnit = `(?:${[...units].sort((a, b) => b.length - a.length).join('|')})`;
const anyUnit = `(?:${[...units, ...shortUnits].sort((a, b) => b.length - a.length).join('|')})`;
const unitPower = '[⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*';
const unitTail = `${unitPower}(?:[/·]${anyUnit}${unitPower}|/c²?|(?<=[⁰¹²³⁴⁵⁶⁷⁸⁹])${anyUnit}${unitPower}|/\\(${anyUnit}${unitPower}(?:·${anyUnit}${unitPower})*\\))*`;
// What follows must not turn the "unit" into a variable: 2 m_e, 3 N k, 4 m/(…), 2 T².
const notVariable = "(?![A-Za-zα-ωΑ-Ω₀-₉_^⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻'(]|/| ?[A-Za-zα-ωΑ-Ω](?![A-Za-z]))";
// A one-letter unit needs a real number in front of it; a longer one is
// unmistakable after any factor (−13.6/n² eV).
const unitPattern = new RegExp(
  `(?<=(?:^|[^A-Za-zα-ω_\\d.])\\d(?:[\\d,.]*\\d)?(?:×10)?[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]*)\\s(${anyUnit}${unitTail})${notVariable}`
  // These are also written tight against the number (50nm).
  + `|(?<=\\d)((?:eV|keV|MeV|GeV|TeV|GJ|kJ|Hz|kHz|MHz|GHz|nm|μm|μs|km|kg|MPa|GPa)${unitTail})${notVariable}`
  // A decimal or a power of ten can touch a one-letter unit too (3.7s, 10²⁰m⁻³).
  + `|(?<=[^A-Za-z\\d]\\d+\\.\\d+|10[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)(${anyUnit}${unitTail})${notVariable}`
  + `|(?<=[\\dπ⁰¹²³⁴⁵⁶⁷⁸⁹)])\\s(${longUnit}${unitTail})${notVariable}`,
  'gu',
);

// Names of several letters that are one symbol, not a product of variables.
const namePattern = /(?<![A-Za-z\\_^])(KE|PE|EMF|Re|Im|Tr|Res|lim|SNR|SQL|CNOT|FSR|FWHM|RMS|arccosh)(?![A-Za-z])/gu;
// Abbreviations and chemical symbols are upright text.
const labelPattern = /(?<![A-Za-z\\_^⁰¹²³⁴-⁹])(MeV|GeV|TeV|NA|HCP|SYM|SUSY|IBP|LIGO|DIII|QSHI|BBGKY|UV|KDP|SPM|LOST|EXACTLY|EPR|few|odd|air|Net|Fe|Rb(?=-)|YBCO|DNA|ATP|BBN|CMB|GaAs|AlAs|BCC|BCS|STP|PSR|SERS|GVD|SPP|TKNN|SVD|DOF|QFT|QED|QCD|DC|EM|GPS|GR|SR|BSM|LSP|DM|CFT|CFL|ODE|TEM|NS|BH|CDM|Al|Ag|Pb|Na|Cl|He|Gd|Cu|hydrostatic equilibrium|mass continuity|characteristic equation)(?![A-Za-z])/gu;
// Chemical formulas (NH₃, Bi₂Te₃).
const formulaPattern = /(?<![A-Za-z\\_^])(LiNbO₃|SiO₂|Bi₂Se₃|Bi₂Te₃|RuCl₃|Na₂IrO₃|KH₂PO₄|NH₃|BF₃|H₂O|La₂CuO₄)/gu;
// Isotopes and term symbols: ¹⁴C, ⁵⁶Fe, ²P₃/₂.
const isotopePattern = /(?<![A-Za-zα-ωΑ-Ω∂∇\d)\]⁰¹²³⁴⁵⁶⁷⁸⁹|}])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([A-Z][a-z]?)(?![a-z])/gu;

const bareUnitPattern = new RegExp(`^(?:${longUnit}${unitTail}|g/cm³|kg/m³|m/s²?)$`, 'u');

function uprightUnit(unit: string) {
  // In 2 eV/h the h is Planck's constant.
  if (unit === 'eV/h') return '\\mathrm{eV}/h';
  return [...unit.matchAll(/(μ?)([A-Za-zÅΩ]+)|([⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)|([/()])|·/gu)]
    .map(([, micro, letters, power, plain]) => {
      if (letters) return `${micro ? '\\mu' : ''}\\mathrm{${letters.replace('Ω', '\\Omega ')}}`;
      if (power) return `^{${[...power].map((c) => superscripts[c]).join('')}}`;
      return plain ?? '{\\cdot}';
    })
    .join('');
}

export function plainTextToLatex(value: string) {
  // NFD splits precomposed letters (ŷ, ẋ) into base + combining mark so the
  // accent pass below sees them; it leaves ordinary symbols alone.
  // A unit on its own: "in MeV/c²", "g/cm³".
  if (bareUnitPattern.test(value.trim())) return uprightUnit(value.trim());
  let latex = value.trim().normalize('NFD');
  // Finished pieces of LaTeX are parked behind private-use characters so the
  // symbol passes below leave them alone; they go back in at the very end.
  const parked: string[] = [];
  const park = (tex: string) => String.fromCharCode(0xe100 + parked.push(tex) - 1);
  latex = latex
    .replace(/µ/g, 'μ')
    .replace(/A\u030a|Å/g, 'Å')
    .replace(unitPattern, (_, ...found: (string | undefined)[]) => park(`\\,${uprightUnit(found.slice(0, 4).find(Boolean)!)}`))
    // Math mode drops spaces, so keep the one before a bracketed remark.
    .replace(/([\ue100-\ue1ff]) \(/gu, (_, unit: string) => `${unit}${park('\\ ')}(`)
    .replace(/√Hz/g, () => park('\\sqrt{\\mathrm{Hz}}'))
    .replace(isotopePattern, (_, mass: string, element: string) =>
      park(`{}^{${[...mass].map((c) => superscripts[c]).join('')}}\\mathrm{${element}}`))
    .replace(namePattern, (name) => park(name === 'lim' ? '\\lim ' : `\\operatorname{${name}}`))
    .replace(formulaPattern, (formula) =>
      park(formula.replace(/[A-Za-z]+/g, '\\mathrm{$&}').replace(/[₀-₉]/gu, (c) => `_{${subscripts[c]}}`)))
    // m_ec² is m_e c², not a subscript "ec".
    .replace(/_([ep])c(?=[²/])/gu, '_($1)c')
    .replace(labelPattern, (label, ...rest) => {
      const at = rest[rest.length - 2] as number;
      const source = rest[rest.length - 1] as string;
      const before = /[A-Za-z0-9☉)\ue100-\ue1ff] $/u.test(source.slice(0, at)) ? '\\ ' : '';
      const after = /^ [A-Za-zα-ωΑ-Ω0-9(]/u.test(source.slice(at + label.length)) ? '\\ ' : '';
      return park(`${before}\\text{${label}}${after}`);
    })
    // t₁/₂ and T½ are one subscript, not a fraction.
    .replace(/(?<=[A-Za-z\ue100-\ue1ff])([₀-₉])\/₂/gu, (_, n: string) => `_(${subscripts[n]}/2)`)
    .replace(/(?<=\b[tT])½/gu, '_(1/2)')
    // √12, x^10 and e^−kt take the whole number or signed exponent with them.
    .replace(/√(\d+(?:\.\d+)?)/gu, '√($1)')
    .replace(/\^(\d{2,}|[-−+][A-Za-z0-9α-ω₀-₉]+)/gu, '^($1)');
  latex = latex.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹])·(?=[⁰¹²³⁴⁵⁶⁷⁸⁹])/gu, '$1\uE000');
  for (const [pattern, replacement] of replacements) {
    // A control word like \cdot swallows the letter after it (\cdotr is an
    // unknown command), so commands that end in a letter get a trailing space.
    // Only add it where a letter or digit actually follows, so the author's own
    // spacing isn't doubled into a \quad by the spacing rules below.
    latex = /\\[A-Za-z]+$/.test(replacement)
      ? latex.replace(pattern, (match, ...rest) => {
          const offset = rest[rest.length - 2] as number;
          const next = latex[offset + match.length] ?? '';
          return /[A-Za-z0-9]/.test(next) ? `${replacement} ` : replacement;
        })
      : latex.replace(pattern, replacement);
  }
  for (const [mark, accent] of combiningAccents) {
    latex = latex.replace(
      new RegExp(`(\\\\[A-Za-z]+ ?|[A-Za-z0-9])${mark}`, 'g'),
      (_, base: string) => `\\${accent}{${base.trim()}}`,
    );
  }
  latex = braceParenGroups(latex);
  latex = latex
    .replace(/(^|[^\\a-z_^])(arcsin|arccos|arctan|sinh|cosh|tanh|cot|arg|max|sin|cos|tan|exp|ln|log|det)(?![a-z])( ?)/g, '$1\\$2 ');
  // Brace a written subscript first, keeping any Unicode subscripts inside it,
  // so m_O₂ becomes m_{O_{2}} rather than the invalid double subscript m_O_{2}.
  // The base can be a letter, digit, command (\tau_KH) or closing bracket (|_rad).
  latex = latex.replace(/(\\[A-Za-z]+|[A-Za-zℓ0-9|)\]}⟩⁰¹²³⁴-⁹])_([A-Za-z0-9₀₁₂₃₄₅₆₇₈₉ₐₑᵢⱼₖₗₘₙₚᵣₛₜᵤᵥₓ]+)/gu, '$1_{$2}');
  latex = collapseScriptRuns(latex, superscripts, '^');
  latex = collapseScriptRuns(latex, subscripts, '_');
  latex = latex
    // Word subscripts (W_net, E_kin) are labels, set upright rather than as a product of variables.
    .replace(/_\{(?!(?:ijk|nlm|jkl|klm|ijkl)\})([a-z]{3,}|[A-Z][A-Za-z]{2,}|Ch|ev|sd|SO|TF|eq|th)\}/g, '_{\\text{$1}}')
    .replace(/\s{3,}/g, ' \\qquad ')
    .replace(/\s{2}/g, ' \\quad ');
  // Recompose anything the accent pass didn't handle (≠, Å) back into the
  // single characters KaTeX understands.
  return latex
    .normalize('NFC')
    .replace(/[\ue100-\uefff]/gu, (c) => parked[c.charCodeAt(0) - 0xe100] ?? c);
}

function renderLatex(value: string, displayMode = false) {
  return katex.renderToString(value, {
    displayMode,
    throwOnError: false,
    strict: false,
  });
}

function MathMarkup({ latex, displayMode = false }: { latex: string; displayMode?: boolean }) {
  return (
    <span dangerouslySetInnerHTML={{ __html: renderLatex(latex, displayMode) }} />
  );
}

function textFromChildren(children: React.ReactNode) {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children) && children.every((child) => typeof child === 'string' || typeof child === 'number')) {
    return children.join('');
  }
  return null;
}

function equationContent(children: React.ReactNode, latex?: string) {
  if (latex) return <MathMarkup latex={latex} displayMode />;
  const text = textFromChildren(children);
  if (text) return <MathMarkup latex={plainTextToLatex(text)} displayMode />;
  return children;
}

export function InlineMath({ latex }: { latex: string }) {
  return (
    <span
      className="inline-math"
      dangerouslySetInnerHTML={{ __html: renderLatex(latex) }}
    />
  );
}

export function Eq({ children, latex }: { children?: React.ReactNode; latex?: string }) {
  return (
    <div className="eq">
      {equationContent(children, latex)}
    </div>
  );
}

export function EqNumbered({ number, children, latex }: { number: string; children?: React.ReactNode; latex?: string }) {
  return (
    <div className="eq eq-numbered">
      <span className="eq-content">
        {equationContent(children, latex)}
      </span>
      <span className="eq-number">({number})</span>
    </div>
  );
}
