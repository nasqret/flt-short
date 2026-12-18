# Fermat’s Last Theorem from a rational spectral inequality

[Seminar reader](https://nasqret.github.io/flt-short/seminar.html#p=fermat) · [40-page paper](https://nasqret.github.io/flt-short/fermat.pdf?v=88f706b64a8d) · [LaTeX, concordances and checks](https://nasqret.github.io/flt-short/fermat-revised-source.zip) · [Runnable Lean sources](https://nasqret.github.io/flt-short/fermat-spectral-cut-lean.zip) · [Sources and verification](https://nasqret.github.io/flt-short/sources.html#verify)

Revision of 19 December 2026. Bartosz Naskręcki coordinated FLT Short and reviewed the original argument. The spectral constructions come from [OpenAI’s Lean development](https://github.com/openai/math/tree/d8a83e95f2784780115951f4e26343f0de305676/lean). FLT Short specialized the comparison to the rationals, designed the four-vector application, adapted the spectral proof and formalized a fifth-power descent. Mathlib supplies the results for exponents three and four.

The article deduces Fermat’s Last Theorem from Theorem 3.4, quoted there. Sections 7–10 explain the role of the tensor estimates. The article quotes the planar input B.18 and leaves some constructions to the formal sources. Both formal proofs include the spectral argument. The reader pairs passages with related declarations. Its map describes the exposition. Explore Lean follows the actual dependencies of Tuned.

## Complete proofs and verification

Unzip fermat-spectral-cut-lean.zip and enter fermat-spectral-cut. Install elan, Git and Python 3.9 or later and allow several hours and ample space for Mathlib. Run the following in a fresh directory.

~~~sh
python3 verify.py --sources
lake update
lake exe cache get
lake env python3 verify.py --root Tuned
lake env python3 verify.py --root Slim
~~~

Both roots prove Mathlib's FermatLastTheorem. Compile them separately because they share namespaces. The first command checks source digests. The last two build and replay. Recorded local replays used Lean 4.33.1 with unchanged dependencies reused, then checked reachable declarations in an empty environment. The only reported axioms are propext, Classical.choice and Quot.sound. See records/ in the ZIP and [verification.json](verification.json).

| Root | Non-library modules | Whole-file lines | Reachable non-library lines | Declarations including libraries |
|---|---:|---:|---:|---:|
| FermatGap.Tuned.fermat |783|150,297|94,138|115,882|
| FermatGap.Slim.fermat |776|149,832|94,072|115,847|

The new roots obtain a strict contradiction for hypothetical powers. The separate product theorem 1.2 is FermatGap.Short.product in [the earlier archive](https://nasqret.github.io/flt-short/fermat-lean.zip), lean/FourVectors.lean lines 123–130. To check the paper concordances, unzip fermat-revised-source.zip and run the following in fermat-revised with both archives in the parent directory.

~~~sh
python3 anchors.py ../fermat-lean.zip ../fermat-spectral-cut-lean.zip
python3 check.py
python3 seven.py
~~~

The last two scripts cover written numerical estimates and a separate finite calculation. Neither is required to replay Fermat. For file integrity use SHA256SUMS at the repository root or [check the published files](https://nasqret.github.io/flt-short/sources.html#integrity). Historical assets are retained to support earlier copies of the reader.

## Credits and licenses

See [source credits](assets/Source-credits.txt), the bundled ORIGINS.json, Apache license and notices, and the [reader license](assets/Reader-LICENSE.txt). The project used AI assistance to develop, shorten and explain the proof.
