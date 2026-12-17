# Fermat’s Last Theorem from spectral height inequalities

[Project home](https://nasqret.github.io/flt-short/) · [Timeline](https://nasqret.github.io/flt-short/#history) · [Read the proof](https://nasqret.github.io/flt-short/proof.html) · [Sources and Lean verification](https://nasqret.github.io/flt-short/sources.html) · [Seminar paper](https://nasqret.github.io/flt-short/fermat.pdf)

Start with the gap between consecutive powers. A spectral height inequality gives a strict upper bound for a product which the gap forces to be too large. A separate height estimate treats fifth powers, and classical descent handles cubes and fourth powers.

The formal target is `FermatGap.Direct.fermat : FermatLastTheorem`. The paper presents a mathematical reading of the Lean proof. The two main external results are stated in the paper and come from [openai/math](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean).

## Project credits

Bartosz Naskręcki (BN) coordinated this project, reviewed the argument and its exposition, and brought the reader online. OpenAI’s verified spectral comparison is the key breakthrough behind this route. The project generated the direct derivation from the cited results and used Astra 6.3 to optimize it. Each reading identifies what comes from OpenAI, what comes from Mathlib, and what the note derives.

The frontispiece is an AI-generated illustration inspired by the three directions in the proof. It is an artistic interpretation.

## Reading paths

- [Exponents at least seven](https://nasqret.github.io/flt-short/proof.html#p=fermat,large) · [The elementary gap](https://nasqret.github.io/flt-short/proof.html#p=fermat,large,gap) · [The strict product estimate](https://nasqret.github.io/flt-short/proof.html#p=fermat,large,bound)
- [The choice of quadratic form](https://nasqret.github.io/flt-short/proof.html#p=fermat,large,bound,height,form) · [Spectral comparison](https://nasqret.github.io/flt-short/proof.html#p=fermat,large,bound,height,spectral)
- [Fifth powers](https://nasqret.github.io/flt-short/proof.html#p=fermat,five) · [Cubes and sixth powers](https://nasqret.github.io/flt-short/proof.html#p=fermat,cube) · [Fourth powers](https://nasqret.github.io/flt-short/proof.html#p=fermat,four)

Select a reference to open its proof beside the current one. Press **G** to go deeper, **M** for the map and **/** for search. The **Link** button copies the open path. Notes and reading progress stay in the browser. The six layers measure distance from the theorem in this exposition. They group many formal declarations into 35 readings.

The [jet example](https://nasqret.github.io/flt-short/sources.html#jets) follows the slope 128/37 into the spectral integral. The [dependency index](https://nasqret.github.io/flt-short/fermat.pdf#page=16) links the 35 readings in both directions. The [reading graph](proof-graph.json) explains all 74 connections, separately from the Lean kernel dependencies.

## Formal proof

The closing argument applies the product estimate and the four-full bound. The formal theorem uses the [Mathlib definition](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Basic.lean#L52-L64) with nonzero natural bases and every natural exponent at least three. In particular it includes composite exponents.

- Theorem 3.4 applies [spectral comparison on a single interval](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31). Theorem 5.1 uses the four-full part of the [rational bounds](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/RationalBounds.lean#L14-L17).
- For exponents [three](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L751-L771) and [four](https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L267-L271), the formal proof uses Mathlib. The reading gives the descents in ordinary mathematical language.

A previously recorded Lean 4.33.1 kernel replay checked the final declaration and its dependencies. The recorded axiom set was `propext`, `Classical.choice`, and `Quot.sound`. That run used a compatibility port of the cited OpenAI development, with edits to 190 of 809 modules. The links here point to the original public versions. This repository publishes the exposition and public source references. It omits the private project sources and replay archive, so this site alone cannot reproduce that run. The prose and its correspondence to Lean remain open to review.

## Offline reading and credits

Download this repository and open `index.html` for the story or `proof.html` for the interactive proof. The reader, proof data, mathematical typesetting and fonts run locally. The PDF is also readable with JavaScript disabled.

The reader adapts [The proof in layers](https://github.com/nasqret/riemann-rev/tree/d04396f9bc17287c98ad32c654f6460414583bc8/writeup/browse/layers) by Bartosz Naskręcki under the [BSD Zero Clause license](assets/Reader-LICENSE.txt). Mathematical rendering uses [KaTeX](assets/KaTeX-LICENSE.txt) with its WOFF2 fonts embedded in the style sheet. Text uses [New Computer Modern](assets/fonts/GUST-FONT-LICENSE.txt) by Antonis Tsolomitis and [JetBrains Mono](assets/fonts/OFL-JetBrainsMono.txt).

## Lean excerpts

Choose **Lean ↓** at the top of a reading to open its references. The 39 numbered passages come from 15 public files. Each link identifies the original commit and line range. Each file and displayed passage was checked against its recorded SHA-256 digest. The panels also identify local declarations by name. These notes explain the mathematical steps and do not claim a line-by-line formal verification of the prose.

See the [source credits](assets/Source-credits.txt) and the Apache 2.0 licenses for [Mathlib](assets/Mathlib-LICENSE.txt) and [openai/math](assets/OpenAI-LICENSE.txt).
