# Fermat’s Last Theorem from spectral height inequalities

[Project home](https://nasqret.github.io/flt-short/) · [Timeline](https://nasqret.github.io/flt-short/#history) · [Read the proof](https://nasqret.github.io/flt-short/seminar.html#p=fermat) · [Sources and Lean verification](https://nasqret.github.io/flt-short/sources.html) · [Seminar paper](https://nasqret.github.io/flt-short/fermat.pdf)

Start with the gap between consecutive powers. A spectral height inequality gives a strict upper bound for a product which the gap forces to be too large. For the smaller exponents we use classical descent, including a proof of the case n = 5 in the ring of integers of the real quadratic field of discriminant five.

## Complete proofs and verification

[Read beside Lean](https://nasqret.github.io/flt-short/seminar.html#p=fermat) · [Download both runnable proofs](fermat-lean.zip) · [Check the record](verification.json) · [What changed](https://nasqret.github.io/flt-short/seminar.html#p=fermat,shorter)

Both current proofs establish Mathlib’s FermatLastTheorem, without a conjectural premise. We are simplifying the proof. The main route (FermatGap.Compact.fermat) reaches 116,649 declarations. The shorter one (FermatGap.Stream.fermat) reaches 116,638. Both kernel replays report exactly propext, Classical.choice and Quot.sound. OpenAI supplied the spectral estimates. FLT Short specialized the comparison, adapted interpolation and descent, and developed the four-vector application, gap estimate and proof at five.

Use Git, Python 3.9+ and [elan](https://github.com/leanprover/elan) on macOS or Linux. Use a fresh directory. The full builds fetch the pinned Mathlib dependency and can take several hours.

~~~sh
unzip fermat-lean.zip
cd fermat-lean
python3 verify.py --sources
lake update
lake exe cache get
lake env python3 verify.py --root Compact
lake env python3 verify.py --root Stream
~~~

Each full build checks the statement against Mathlib, writes the complete dependency graph as a TSV and checks the reachable terms in an empty Lean kernel environment. Expect “Kernel replay passed”. See README.txt and ORIGINS.json in the archive for the procedure and per-file acknowledgments. The first Python command only checks source integrity.

The [reader](https://nasqret.github.io/flt-short/seminar.html#p=fermat) keeps the original seminar paths and integrates 29 sections with 153 Lean declarations. Use **Lean** in a panel to follow the corresponding code, or open the [side-by-side view](https://nasqret.github.io/flt-short/proof.html#r=fermat). Its Readback examination covers nine closing declarations and 57 steps. Use Explore Lean to follow all main-proof dependencies. Specialized results stated in the exposition can be traced to their formal proofs. The English interpretation is open to review.

The revised 43-page seminar paper gives the original product estimate and the fixed-accuracy proof over the rationals. Sections 8–13 and two appendices explain the comparison. The final page identifies the specialized results quoted in the text, the two complete Lean proofs and the scope of the replay. The spectral estimates originate in [openai/math](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean).

## Project credits

Bartosz Naskręcki (BN) coordinated this project, reviewed the original argument and its exposition, and brought the reader online. OpenAI’s verified spectral comparison is the key breakthrough behind this route. The project generated the direct derivation from the cited results and used Astra 6.3 to optimize it. Each reading identifies what comes from OpenAI, what comes from Mathlib, and what the note derives.

The frontispiece is an AI-generated illustration inspired by the three directions in the proof. It is an artistic interpretation.

## Seminar edition reading paths

- [Main proof](https://nasqret.github.io/flt-short/seminar.html#p=fermat,compact) · [The finite comparison](https://nasqret.github.io/flt-short/seminar.html#p=fermat,compact,compare) · [Shorter proof](https://nasqret.github.io/flt-short/seminar.html#p=fermat,shorter) · [Replay](https://nasqret.github.io/flt-short/seminar.html#p=fermat,replay)

### Paths in the original paper

- [Exponents at least seven](https://nasqret.github.io/flt-short/seminar.html#p=fermat,large) · [The elementary gap](https://nasqret.github.io/flt-short/seminar.html#p=fermat,large,gap) · [The strict product estimate](https://nasqret.github.io/flt-short/seminar.html#p=fermat,large,bound)
- [The choice of quadratic form](https://nasqret.github.io/flt-short/seminar.html#p=fermat,large,bound,height,form) · [Spectral comparison](https://nasqret.github.io/flt-short/seminar.html#p=fermat,large,bound,height,spectral)
- [Fifth powers](https://nasqret.github.io/flt-short/seminar.html#p=fermat,five) · [Cubes and sixth powers](https://nasqret.github.io/flt-short/seminar.html#p=fermat,cube) · [Fourth powers](https://nasqret.github.io/flt-short/seminar.html#p=fermat,four)

Select a reference to open its proof beside the current one. Press **G** to go deeper, **M** for the map and **/** for search. The **Link** button copies the open path. Notes and reading progress stay in the browser. The ten layers measure distance from the theorem in this exposition. They group many formal declarations into 66 readings.

The [jet example](https://nasqret.github.io/flt-short/sources.html#jets) follows the slope 128/37 into the spectral integral. The [reading guide](https://nasqret.github.io/flt-short/fermat.pdf#page=2) gives the main destinations in the paper. All 66 seminar readings link to the corresponding pages. The [reading graph](proof-graph.json) explains all 124 connections, separately from the Lean kernel dependencies.

## Formal proof

The following historical record describes the original Direct proof. For the two current proofs see [the verification record](verification.json).

The closing argument applies the product estimate and a separate proof for fifth powers. The formal theorem uses the [Mathlib definition](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Basic.lean#L52-L64) with nonzero natural bases and every natural exponent at least three. In particular it includes composite exponents.

- Theorem 3.4 applies [spectral comparison on a single interval](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31).
- Proposition 5.1 uses [GoldenFive.lean](GoldenFive.lean), a single descent for both parities. Its [integer and natural statements](https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L412-L435) import only Mathlib. The [earlier edition](https://github.com/nasqret/flt-short/blob/84042b9d7bab4ec0a152448ad3f7d990d03bc847/fermat.pdf) gives an alternative based on a height bound and congruences.
- For exponents [three](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L751-L771) and [four](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L267-L271), the formal proof uses Mathlib. The reading gives the descents in ordinary mathematical language.

The Lean 4.33.1 kernel replay checked 120,462 declarations, including the final theorem and its dependencies. The application at five uses 9,599 declarations, including the 9,598 in an isolated replay of the standalone theorem. None comes from OpenAI. The full proof and the product estimate reach exactly the same set of OpenAI declarations. The recorded axiom set was `propext`, `Classical.choice`, and `Quot.sound`. That run used a compatibility port of the cited OpenAI development, with edits to 190 of 809 modules. The links here point to the original public versions. The project now publishes the two complete derivations described above. The prose and its correspondence to Lean remain open to review.

### Read the descent

The [twelve steps in §5](https://nasqret.github.io/flt-short/seminar.html#p=fermat,five) cover all 31 source declarations in ordinary mathematical language. Start with the [norm](https://nasqret.github.io/flt-short/seminar.html#p=fermat,five,shape5,ring5), try the [division example](https://nasqret.github.io/flt-short/seminar.html#p=fermat,five,drop5,step5,norm5,factor5,divide5), then follow the [fifth root](https://nasqret.github.io/flt-short/seminar.html#p=fermat,five,drop5,step5,norm5) to the [strict decrease](https://nasqret.github.io/flt-short/seminar.html#p=fermat,five,drop5). The division example illustrates the lemma. The standalone file proves the general result.

### Check exponent five

Place [GoldenFive.lean](GoldenFive.lean) in the root of a Lean 4.33.1 project with [Mathlib at 0df444a3](https://github.com/leanprover-community/mathlib4/tree/0df444a360eaa60ab8c11dca51a86af692955474). Run

~~~sh
lake env lean GoldenFive.lean
~~~

The two final theorems are `FermatGap.Golden.integer_five` and `FermatGap.Golden.fifth_power`. The latter proves `FermatLastTheoremFor 5`. The file imports only Mathlib.

## Offline reading and credits

Download this repository and open `index.html` for the story or `proof.html` for the interactive proof. The reader, proof data, mathematical typesetting and fonts run locally. The PDF is also readable with JavaScript disabled.

The reader adapts [The proof in layers](https://github.com/nasqret/riemann-rev/tree/d04396f9bc17287c98ad32c654f6460414583bc8/writeup/browse/layers) by Bartosz Naskręcki under the [BSD Zero Clause license](assets/Reader-LICENSE.txt). Mathematical rendering uses [KaTeX](assets/KaTeX-LICENSE.txt) with its WOFF2 fonts embedded in the style sheet. Text uses [New Computer Modern](assets/fonts/GUST-FONT-LICENSE.txt) by Antonis Tsolomitis and [JetBrains Mono](assets/fonts/OFL-JetBrainsMono.txt).

## Lean excerpts

Choose **Lean ↓** at the top of a reading to open its references. The 61 distinct numbered passages come from 10 public files. Each link identifies the original commit and line range. Every displayed public passage was compared with the cited source. The panels also identify local declarations by name. These notes explain the mathematical steps and do not claim a line-by-line formal verification of the prose.

See the [source credits](assets/Source-credits.txt) and the Apache 2.0 licenses for [Mathlib](assets/Mathlib-LICENSE.txt) and [openai/math](assets/OpenAI-LICENSE.txt).
