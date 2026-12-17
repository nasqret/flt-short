import Mathlib.Algebra.QuadraticAlgebra.Basic
import Mathlib.NumberTheory.FLT.Basic
import Mathlib.RingTheory.Int.Basic
import Mathlib.Tactic.LinearCombination
import Mathlib.Tactic.Linarith
import Mathlib.Tactic.NormNum.Prime
import Mathlib.Tactic.Positivity
import Mathlib.Tactic.Ring
import Mathlib.Tactic.IntervalCases

/-!
# Fermat's Last Theorem for exponent five

FLT Short project. This file gives a coordinate proof of the classical
descent in the ring of integers of ℚ(√5). The integral basis 1, φ lets
the same construction handle both possible parities of x + y.

* An element with suitable coprimality and a fifth-power norm has a
  fifth root. For the unit part we descend by multiplying by φ^±5.
* Starting from x + y = 5r we construct an admissible element.
  Its fifth root u + vφ gives the next element, whose φ coefficient
  v² is positive and strictly smaller.
* The final two theorems use Mathlib's integer and natural formulations.

The file can be compiled on its own in a Mathlib project. It was checked
with Lean 4.33.1 and Mathlib 0df444a360eaa60ab8c11dca51a86af692955474.
-/

namespace FermatGap.Golden

open QuadraticAlgebra

/-! ## The quadratic ring and its Euclidean norm -/

/-- Write u + v φ as ⟨u, v⟩, where φ² = 1 + φ. -/
abbrev Gold := QuadraticAlgebra ℤ 1 1

lemma prime5 : Prime (5 : ℤ) := by norm_num

lemma nonsquare (a b : ℤ) (h : a^2 = 5*b^2) : b = 0 := by
  by_contra hb
  obtain ⟨k, hk⟩ := prime5.dvd_of_dvd_pow (show (5:ℤ) ∣ a^2 from ⟨b^2, h⟩)
  have he : b^2 = 5*k^2 := by
    rw [hk] at h
    nlinarith
  have sm : k.natAbs < b.natAbs := by
    have : k^2 < b^2 := by nlinarith [sq_pos_of_ne_zero hb]
    have : |k| < |b| := by nlinarith [sq_abs k, sq_abs b, abs_nonneg k, abs_nonneg b]
    rw [← Int.natCast_natAbs, ← Int.natCast_natAbs] at this
    exact_mod_cast this
  have := nonsquare b k he
  nlinarith [sq_pos_of_ne_zero hb]
termination_by b.natAbs

lemma norm_faithful (z : Gold) (h : z.norm = 0) : z = 0 := by
  rw [norm_def] at h
  have hi := nonsquare (2*z.re + z.im) z.im (by linear_combination 4*h)
  rw [hi] at h
  ext <;> simp [hi]
  nlinarith

local instance goldDomain : IsDomain Gold := by
  have : NoZeroDivisors Gold := ⟨by
    intro x y h
    have he := congrArg (norm (R := ℤ) (a := 1) (b := 1)) h
    rw [map_mul, norm_zero] at he
    exact (mul_eq_zero.mp he).imp (norm_faithful x) (norm_faithful y)⟩
  exact NoZeroDivisors.to_isDomain Gold

lemma nearest (x n : ℤ) (hn : n ≠ 0) :
    ∃ q : ℤ, 2 * |x - n*q| ≤ |n| := by
  have h : 0 < n.natAbs := by omega
  have h₁ := Int.le_bmod (x := x) h
  have h₂ := Int.bmod_lt (x := x) h
  have h₃ := Int.bmod_add_bdiv x n.natAbs
  have aux : ∃ q, x - n*q = x.bmod n.natAbs := by
    by_cases hp : 0 < n
    · refine ⟨x.bdiv n.natAbs, ?_⟩
      rw [Int.natCast_natAbs, abs_of_pos hp] at h₃
      linarith
    · refine ⟨-(x.bdiv n.natAbs), ?_⟩
      rw [Int.natCast_natAbs, abs_of_nonpos (by omega : n ≤ 0)] at h₃
      linarith
  obtain ⟨q, hq⟩ := aux
  exact ⟨q, by rw [hq, ← Int.natCast_natAbs]; rw [abs_eq_max_neg]; omega⟩

lemma box (u v n : ℤ) (hn : 0 < n) (hu : 2*|u| ≤ n) (hv : 2*|v| ≤ n) :
    |u*u + 1*u*v - 1*v*v| < n*n := by
  have h₁ : 4*u^2 ≤ n^2 := by nlinarith [sq_abs u, abs_nonneg u]
  have h₂ : 4*v^2 ≤ n^2 := by nlinarith [sq_abs v, abs_nonneg v]
  rw [abs_lt]
  constructor <;> nlinarith [sq_nonneg (u-v), sq_nonneg (u+v)]

lemma euclid (a b : Gold) (hb : b ≠ 0) :
    ∃ q : Gold, (a-b*q).norm.natAbs < b.norm.natAbs := by
  have hn : b.norm ≠ 0 := fun h => hb (norm_faithful b h)
  let t := a * star b
  obtain ⟨u, hu⟩ := nearest t.re b.norm hn
  obtain ⟨v, hv⟩ := nearest t.im b.norm hn
  let q : Gold := ⟨u, v⟩
  have eq : (a-b*q)*star b = t - b.norm • q := by
    rw [sub_mul, mul_right_comm b, ← algebraMap_norm_eq_mul_star, Algebra.smul_def]
  have h : |((a-b*q)*star b).norm| < |b.norm| * |b.norm| := by
    rw [eq, norm_def]
    simpa [q, smul_eq_mul] using box _ _ _ (abs_pos.mpr hn) hu hv
  rw [map_mul, norm_star, abs_mul] at h
  have := lt_of_mul_lt_mul_right h (abs_nonneg _)
  rw [← Int.natCast_natAbs, ← Int.natCast_natAbs] at this
  exact ⟨q, by exact_mod_cast this⟩

local instance goldenPID : IsPrincipalIdealRing Gold := by
  classical
  constructor
  intro I
  by_cases h : ∃ n : ℕ, ∃ z : Gold, z ∈ I ∧ z ≠ 0 ∧ z.norm.natAbs = n
  · obtain ⟨z, hz, h0, hs⟩ := Nat.find_spec h
    refine ⟨⟨z, le_antisymm ?_ ((Ideal.span_singleton_le_iff_mem I).mpr hz)⟩⟩
    intro x hx
    obtain ⟨q, hq⟩ := euclid x z h0
    have hxq := I.sub_mem hx (I.mul_mem_right q hz)
    have he : x - z*q = 0 := by
      by_contra hne
      exact (not_le.mpr hq) (hs.le.trans (Nat.find_min' h ⟨_, hxq, hne, rfl⟩))
    exact Ideal.mem_span_singleton.mpr ⟨q, sub_eq_zero.mp he⟩
  · have H : I = ⊥ := by
      apply eq_bot_iff.mpr
      intro x hx
      exact show x = 0 from by_contra fun hx0 => h ⟨_, x, hx, hx0, rfl⟩
    rw [H]
    infer_instance

/-! ## Fifth roots of units -/

/-- Multiplication by φ⁵ and φ⁻⁵ changes the second coefficient to
5u + 8v and 5u - 3v. At least one choice reduces its absolute value. -/
lemma unit_reduce (x : Gold) (hx : IsUnit x) (h5 : 5 ∣ x.im) (h0 : x.im ≠ 0) :
    (5*x.re + 8*x.im).natAbs < x.im.natAbs ∨
    (5*x.re - 3*x.im).natAbs < x.im.natAbs := by
  let a := 5*x.re + 8*x.im
  let b := 5*x.re - 3*x.im
  have hb : 5 ≤ |x.im| := by rw [abs_eq_max_neg]; omega
  have hi : 25 ≤ x.im^2 := by nlinarith [sq_abs x.im]
  have prod : a*b = 25*x.norm + x.im^2 := by
    dsimp [a, b]; rw [norm_def]; ring
  have hu := Int.isUnit_iff.mp (isUnit_iff_norm_isUnit.mp hx)
  have bound : |a| * |b| ≤ 2*|x.im|^2 := by
    rw [← abs_mul, prod, sq_abs, abs_le]
    rcases hu with hu|hu <;> rw [hu] <;> constructor <;> linarith
  have far : 11*|x.im| ≤ |a| + |b| := by
    rw [show 11 * |x.im| = |a-b| by
      rw [show a-b = 11*x.im by dsimp [a, b]; ring, abs_mul, abs_of_pos (by decide : (0:ℤ)<11)]]
    exact abs_sub _ _
  have small : |a| < |x.im| ∨ |b| < |x.im| := by
    by_contra! h
    rcases le_total |a| |b| with h'|h'
    · nlinarith [mul_le_mul_of_nonneg_right h.1 (abs_nonneg b)]
    · nlinarith [mul_le_mul_of_nonneg_left h.2 (abs_nonneg a)]
  simp only [← Int.natCast_natAbs] at small
  exact_mod_cast small

/-- Scalar units modulo 5 have a fifth root, without a classification of units. -/
lemma unit_root (x : Gold) (hx : IsUnit x) (h5 : 5 ∣ x.im) :
    ∃ r : Gold, x = r^5 := by
  by_cases h : x.im = 0
  · have hu := Int.isUnit_iff.mp (isUnit_iff_norm_isUnit.mp hx)
    rw [norm_def, h] at hu
    have hh : x.re = 1 ∨ x.re = -1 := by
      rcases hu with hu|hu
      · exact sq_eq_one_iff.mp (by nlinarith)
      · nlinarith
    rcases hh with hh | hh
    · exact ⟨1, by rw [one_pow]; ext <;> simp [h, hh]⟩
    · exact ⟨-1, by norm_num; ext <;> simp [h, hh]⟩
  let φ : Gold := ⟨0, 1⟩
  let ψ : Gold := ⟨-1, 1⟩
  have rel : φ*ψ = 1 := by decide
  have hφ : IsUnit φ := isUnit_iff_norm_isUnit.mpr (Int.isUnit_iff.mpr (by decide))
  have hψ : IsUnit ψ := isUnit_iff_norm_isUnit.mpr (Int.isUnit_iff.mpr (by decide))
  have recStep : ∃ y w : Gold, IsUnit y ∧ 5 ∣ y.im ∧ y.im.natAbs < x.im.natAbs ∧ x = y*w^5 := by
    rcases unit_reduce x hx h5 h with ha|hb
    · have eq : (x*φ^5).im = 5*x.re + 8*x.im := by
        simp [φ, pow_succ]; ring
      refine ⟨x*φ^5, ψ, hx.mul (hφ.pow _), ?_, eq.symm ▸ ha, ?_⟩
      · rw [eq]; omega
      · rw [mul_assoc, ← mul_pow, rel, one_pow, mul_one]
    · have eq : (x*ψ^5).im = 5*x.re - 3*x.im := by
        simp [ψ, pow_succ]; ring
      refine ⟨x*ψ^5, φ, hx.mul (hψ.pow _), ?_, eq.symm ▸ hb, ?_⟩
      · rw [eq]; omega
      · rw [mul_assoc, ← mul_pow, mul_comm ψ, rel, one_pow, mul_one]
  obtain ⟨y, w, hy, hy5, hs, eq⟩ := recStep
  obtain ⟨r, hr⟩ := unit_root y hy hy5
  exact ⟨r*w, by rw [eq, hr, mul_pow]⟩
termination_by x.im.natAbs

/-! ## The quartic and the extraction of a fifth root -/

/-- The element used for the next descent step. Its norm is the quartic
u⁴ + 2u³v + 4u²v² + 3uv³ + v⁴. -/
def nextPair (y : Gold) : Gold :=
  ⟨y.re^2 + y.re*y.im + y.im^2, y.im^2⟩

lemma quartic (y : Gold) :
    (nextPair y).norm = y.norm^2 + (y.re*y.im*(y.re+y.im)) * (5*y.im) := by
  simp only [nextPair, norm_def]
  ring

lemma coefficient (y : Gold) : (y^5).im = 5*y.im*(nextPair y).norm := by
  simp [nextPair, norm_def, pow_succ]
  ring

lemma conjugates (x : Gold) (hc : IsCoprime (5*x.im) x.norm) :
    IsCoprime x (star x) := by
  have H := (hc.pow_left (m := 2)).map (algebraMap ℤ Gold)
  have he : algebraMap ℤ Gold ((5*x.im)^2) = 5*(x - star x)^2 := by
    ext <;> simp [pow_two] <;> ring
  rw [he, algebraMap_norm_eq_mul_star] at H
  apply IsRelPrime.isCoprime
  intro d hd hd'
  exact H.isUnit_of_dvd' (dvd_mul_of_dvd_right (dvd_pow (dvd_sub hd hd') (by decide : 2 ≠ 0)) _)
    (dvd_mul_of_dvd_left hd _)

/-- A primitive element with scalar reduction modulo 5 and fifth-power
norm is itself a fifth power. -/
lemma extract (x : Gold) (hc : IsCoprime (5*x.im) x.norm)
    (h5 : 5 ∣ x.im) {s : ℤ} (hs : x.norm = s^5) :
    ∃ y : Gold, x = y^5 := by
  have hp : x*star x = (algebraMap ℤ Gold s)^5 := by
    rw [← algebraMap_norm_eq_mul_star, hs, map_pow]
  obtain ⟨y, η, hy⟩ := exists_associated_pow_of_mul_eq_pow' (conjugates x hc) hp
  have hN : IsCoprime (5:ℤ) (y^5).norm := by
    apply (IsCoprime.mul_left_iff.mp hc).1.of_isCoprime_of_dvd_right
    rw [← hy, map_mul]
    exact dvd_mul_right _ _
  have E : x*star (y^5) = (y^5).norm • (η : Gold) := by
    rw [← hy, mul_right_comm, ← algebraMap_norm_eq_mul_star, Algebra.smul_def]
  have hv : 5 ∣ (y^5).im := by rw [coefficient]; exact dvd_mul_of_dvd_left (dvd_mul_right _ _) _
  have hm : 5 ∣ (x*star (y^5)).im := by
    rw [im_mul, im_star]
    exact dvd_add (dvd_add (dvd_mul_of_dvd_right (dvd_neg.mpr hv) _)
      (dvd_mul_of_dvd_left h5 _)) (dvd_mul_of_dvd_right (dvd_neg.mpr hv) _)
  rw [E, im_smul, smul_eq_mul] at hm
  obtain ⟨r, hr⟩ := unit_root η η.isUnit (hN.dvd_of_dvd_mul_left hm)
  exact ⟨y*r, by rw [mul_pow, ← hr, hy]⟩

/-! ## Infinite descent -/

/-- The state consists of an element x, a positive second coefficient
divisible by 25, and two fifth powers. The exponent e can grow. -/
structure Admissible (x : Gold) : Prop where
  pos : 0 < x.im
  deep : 25 ∣ x.im
  cop : IsCoprime (5*x.im) x.norm
  first : ∃ s : ℤ, x.norm = s^5
  second : ∃ (e : ℕ) (w : ℤ), 5^e*x.im = w^5

lemma quartic_bound (y : Gold) : 5*y.im^4 ≤ 16*(nextPair y).norm := by
  let c := 2*y.re + y.im
  have E : 16*(nextPair y).norm = c^4 + 10*(c*y.im)^2 + 5*y.im^4 := by
    simp only [c, nextPair, norm_def]
    ring
  rw [E]
  nlinarith [sq_nonneg (c^2), sq_nonneg (c*y.im)]

lemma decrease (y : Gold) (h : 0 < 5*y.im*(nextPair y).norm) :
    0 < y.im ∧ y.im^2 < 5*y.im*(nextPair y).norm := by
  have bound := quartic_bound y
  have hp : 0 < y.im := by
    by_contra! h'
    have hN : 0 ≤ (nextPair y).norm := by nlinarith [sq_nonneg (y.im^2)]
    exact (not_lt.mpr (mul_nonpos_of_nonpos_of_nonneg (by omega) hN)) h
  have hi : y.im ≤ y.im^2 := by nlinarith
  have hq : y.im ≤ y.im^4 := by nlinarith [sq_nonneg (y.im^2-1)]
  have hs : y.im < 5*(nextPair y).norm := by linarith
  exact ⟨hp, by nlinarith [mul_lt_mul_of_pos_left hs hp]⟩

lemma quartic_coprime (y : Gold) (hc : IsCoprime (5*(y^5).im) (y^5).norm) :
    IsCoprime (5*y.im) (nextPair y).norm := by
  have hv : y.im ∣ (y^5).im := by
    rw [coefficient]
    exact dvd_mul_of_dvd_left (dvd_mul_left _ _) _
  have hn : y.norm ∣ (y^5).norm := by
    rw [map_pow]
    exact dvd_pow_self _ (by decide)
  have hc' := (hc.of_isCoprime_of_dvd_left (mul_dvd_mul_left 5 hv)).of_isCoprime_of_dvd_right hn
  rw [quartic]
  exact hc'.pow_right.add_mul_right_right _

/-- Take one fifth root and pass to the next element. -/
lemma advance (x : Gold) (hx : Admissible x) :
    ∃ z : Gold, Admissible z ∧ z.im < x.im := by
  obtain ⟨hp, hd, hc, ⟨s, hs⟩, ⟨e, w, hw⟩⟩ := hx
  obtain ⟨y, rfl⟩ := extract x hc (by omega) hs
  have hq := quartic_coprime y hc
  obtain ⟨h5, hv⟩ := IsCoprime.mul_left_iff.mp hq
  rw [coefficient] at hp hd hw ⊢
  obtain ⟨hy, hlt⟩ := decrease y hp
  have hy5 : 5 ∣ y.im := by
    apply h5.dvd_of_dvd_mul_right
    rw [mul_assoc] at hd
    omega
  have hpow : 5^(e+1)*y.im*(nextPair y).norm = w^5 := by
    rw [← hw, pow_succ]; ring
  obtain ⟨⟨t, ht⟩, hnew⟩ := Int.eq_pow_of_mul_eq_pow_odd
    (h5.pow_left.mul_left hv) (by decide : Odd 5) hpow
  refine ⟨nextPair y, ⟨?_, ?_, h5.mul_left hv.pow_left, hnew, ?_⟩, hlt⟩
  · exact sq_pos_of_pos hy
  · exact show (5:ℤ)^2 ∣ y.im^2 from pow_dvd_pow_of_dvd hy5 2
  · refine ⟨(e+1)*2, t^2, ?_⟩
    change 5^((e+1)*2)*y.im^2 = (t^2)^5
    rw [pow_mul, ← mul_pow, ht, ← pow_mul, ← pow_mul, Nat.mul_comm]

lemma no_admissible (x : Gold) (h : Admissible x) : False := by
  obtain ⟨y, hy, hlt⟩ := advance x h
  exact no_admissible y hy
termination_by x.im.toNat
decreasing_by have := hy.pos; omega

/-! ## The initial element -/

/-- The factor left after dividing the fifth-power sum by 5(x+y).
It works with either parity because φ is an integral basis element. -/
def start (x y r : ℤ) : Gold := ⟨10*r^2-x*y, 5*r^2⟩

lemma start_norm (x y r : ℤ) (hr : x+y = 5*r) :
    x^5+y^5 = 25*r*(start x y r).norm := by
  calc
    _ = (x+y)*((x+y)^4 - 5*x*y*(x+y)^2 + 5*(x*y)^2) := by ring
    _ = _ := by rw [hr]; simp only [start, norm_def]; ring

lemma start_coprime (x y r : ℤ) (hr : x+y = 5*r) (hxy : IsCoprime x y) :
    IsCoprime (5*r) (start x y r).norm := by
  have ha : IsCoprime (5*r) (x*y) := by
    rw [← hr]
    exact (show IsCoprime (x+y) x by simpa [add_comm] using hxy.symm.add_mul_left_left 1).mul_right
      (by simpa using hxy.add_mul_left_left 1)
  have he : (start x y r).norm = (x*y)^2 + (25*r^3-5*r*x*y)*(5*r) := by
    simp only [start, norm_def]
    ring
  rw [he]
  exact ha.pow_right.add_mul_right_right _

lemma multiple_case (x y z : ℤ) (hc : IsCoprime x y) (hz : z ≠ 0)
    (h5 : 5 ∣ z) (he : x^5+y^5 = z^5) : False := by
  have hsum : 5 ∣ x+y := by
    apply prime5.dvd_of_dvd_pow (n := 5)
    obtain ⟨t, ht⟩ := h5
    refine ⟨x^4*y+2*x^3*y^2+2*x^2*y^3+x*y^4+625*t^5, ?_⟩
    rw [ht] at he
    linear_combination he
  obtain ⟨r, hr⟩ := hsum
  let a := start x y r
  have h : 25*r*a.norm = z^5 := (start_norm x y r hr).symm.trans he
  obtain ⟨h5a, hra⟩ := IsCoprime.mul_left_iff.mp (start_coprime x y r hr hc)
  have H : IsCoprime (25*r) a.norm := h5a.pow_left (m := 2) |>.mul_left hra
  obtain ⟨⟨w, hw⟩, hs⟩ := Int.eq_pow_of_mul_eq_pow_odd H (by decide : Odd 5) h
  have hr0 : r ≠ 0 := by
    intro hr0
    rw [hr0, mul_zero, zero_mul] at h
    exact pow_ne_zero 5 hz h.symm
  have hr5 : 5 ∣ r := by
    apply h5a.dvd_of_dvd_mul_right
    obtain ⟨k, hk⟩ := h5
    refine ⟨25*k^5, ?_⟩
    rw [hk] at h
    linarith only [h]
  apply no_admissible a
  refine ⟨?_, ?_, ?_, hs, ⟨3, w^2, ?_⟩⟩
  · exact mul_pos (by decide : (0:ℤ)<5) (sq_pos_of_ne_zero hr0)
  · change 25 ∣ 5*r^2
    exact dvd_mul_of_dvd_right (pow_dvd_pow_of_dvd hr5 2) _
  · change IsCoprime (5*(5*r^2)) a.norm
    exact h5a.mul_left (h5a.mul_left hra.pow_left)
  · change 5^3*(5*r^2) = (w^2)^5
    calc
      _ = (25*r)^2 := by ring
      _ = _ := by rw [hw]; ring

/-! ## The congruence modulo 25 and primitive reduction -/

lemma residue (x : ℤ) (hx : ¬5 ∣ x) :
    x^5 % 25 = 1 ∨ x^5 % 25 = 7 ∨ x^5 % 25 = 18 ∨ x^5 % 25 = 24 := by
  let r := x%5
  let k := x/5
  have hr : 1 ≤ r := by dsimp [r]; omega
  have hr' : r ≤ 4 := by dsimp [r]; omega
  have he : x = r + 5*k := (Int.emod_add_mul_ediv x 5).symm
  have E : x^5 = r^5 + 25*(k*r^4 + 10*k^2*r^3 + 50*k^3*r^2 + 125*k^4*r + 125*k^5) := by
    conv => lhs; rw [he]
    ring
  rw [E, Int.add_mul_emod_self_left]
  interval_cases r <;> norm_num

lemma one_multiple (x y z : ℤ) (he : x^5+y^5 = z^5) : 5 ∣ x ∨ 5 ∣ y ∨ 5 ∣ z := by
  by_contra! h
  have hx := residue x h.1
  have hy := residue y h.2.1
  have hz := residue z h.2.2
  omega

lemma primitive_case (x y z : ℤ) (hx : x ≠ 0) (hz : z ≠ 0)
    (hp : ∀ p : ℤ, Prime p → p ∣ x → p ∣ y → p ∣ z → False)
    (h5 : 5 ∣ z) (he : x^5+y^5 = z^5) : False := by
  apply multiple_case x y z _ hz h5 he
  apply isCoprime_of_prime_dvd (fun h => hx h.1)
  intro p hprime hpx hpy
  apply hp p hprime hpx hpy
  apply hprime.dvd_of_dvd_pow (n := 5)
  rw [← he]
  exact dvd_add (dvd_pow hpx (by decide)) (dvd_pow hpy (by decide))

theorem integer_five : FermatLastTheoremWith ℤ 5 := by
  apply fermatLastTheoremWith_of_fermatLastTheoremWith_coprime
  intro x y z hx hy hz hg he
  have hp : ∀ p : ℤ, Prime p → p ∣ x → p ∣ y → p ∣ z → False := by
    intro p hprime hpx hpy hpz
    apply hprime.not_isUnit
    apply isUnit_of_dvd_one
    rw [← hg]
    apply Finset.dvd_gcd
    intro b hb
    simp only [Finset.mem_insert, Finset.mem_singleton] at hb
    rcases hb with rfl | rfl | rfl
    · exact hpx
    · exact hpy
    · exact hpz
  rcases one_multiple x y z he with h | h | h
  · exact primitive_case z (-y) x hz hx
      (fun p H a b c => hp p H c (dvd_neg.mp b) a) h (by linear_combination -he)
  · exact primitive_case z (-x) y hz hy
      (fun p H a b c => hp p H (dvd_neg.mp b) c a) h (by linear_combination -he)
  · exact primitive_case x y z hx hz hp h he

theorem fifth_power : FermatLastTheoremFor 5 :=
  fermatLastTheoremFor_iff_int.mpr integer_five

end FermatGap.Golden
