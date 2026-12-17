window.FLT_READING = {
 "graph": {
  "title": "Fermat’s Last Theorem from spectral height inequalities",
  "artifact": {
   "repository": "nasqret/flt-short",
   "edition": "Lean 4.33.1",
   "commit": "1b1ec1cc305de253bc59c4cff474a496a89079336200aa91aa68aef2e78b1a80"
  },
  "root": 0,
  "notes": [
   {
    "slug": "section1",
    "title": "§1 · Introduction",
    "href": "fermat.pdf#page=1"
   },
   {
    "slug": "section2",
    "title": "§2 · The gap between powers",
    "href": "fermat.pdf#page=2"
   },
   {
    "slug": "section3",
    "title": "§3 · Spectral comparison",
    "href": "fermat.pdf#page=4"
   },
   {
    "slug": "section4",
    "title": "§4 · Three directions",
    "href": "fermat.pdf#page=7"
   },
   {
    "slug": "section5",
    "title": "§5 · Fifth powers",
    "href": "fermat.pdf#page=11"
   },
   {
    "slug": "section6",
    "title": "§6 · Cubes, fourth powers and the conclusion",
    "href": "fermat.pdf#page=14"
   }
  ],
  "fields": [
   {
    "name": "Fermat’s equation"
   },
   {
    "name": "Elementary inequalities"
   },
   {
    "name": "Spectral heights"
   },
   {
    "name": "Local arithmetic"
   },
   {
    "name": "Quadratic descent"
   },
   {
    "name": "Descent"
   },
   {
    "name": "Real estimates"
   }
  ],
  "nodes": [
   {
    "id": "fermat",
    "guide": {
     "number": 3,
     "title": "Fermat’s Last Theorem",
     "role": "Every exponent from three on occurs in one of four cases.",
     "uses": {
      "large": "One comparison rules out every exponent at least seven.",
      "five": "A classical descent in the real quadratic field excludes exponent five.",
      "cube": "The cubic descent also excludes sixth powers by squaring the bases.",
      "four": "A fourth power is a square, so the stronger quartic descent suffices."
     },
     "usedBy": [],
     "passages": [
      "fermat",
      "closing"
     ]
    },
    "n": 0,
    "k": "T",
    "d": "Theorem 1.3",
    "t": "Fermat’s Last Theorem",
    "fd": 0,
    "p": 2,
    "u": [
     1,
     2,
     3,
     4
    ],
    "keywords": "FermatGap.Direct.fermat FermatLastTheoremWith FermatGap.Direct.assemble  For every integer  n\\ge3  and all positive integers   x,y,z ,   x^n+y^n\\ne z^n . ",
    "L": 0,
    "origin": {
     "group": "note",
     "label": "This note · final deduction",
     "description": "The spectral comparison is used only in the product estimate for exponents at least seven. The smaller exponents follow by classical descent."
    }
   },
   {
    "id": "large",
    "guide": {
     "number": 6,
     "title": "Exponents at least seven",
     "role": "The lower and upper bounds on the same product are incompatible.",
     "uses": {
      "reduce": "Remove the common factor before applying the height bound.",
      "gap": "The gap gives the weak lower bound.",
      "bound": "The strict upper bound excludes equality at the endpoint."
     },
     "usedBy": [
      "fermat"
     ],
     "passages": [
      "large"
     ]
    },
    "n": 1,
    "k": "C",
    "d": "Corollary 2.3",
    "t": "Exponents at least seven",
    "fd": 0,
    "p": 3,
    "u": [
     6,
     5,
     8
    ],
    "keywords": "FermatGap.Direct.large_exponents FermatGap.theorem2  For every integer  n\\ge7  there are no positive integers  x,y,z  with   x^n+y^n=z^n .   7 n ≥ 7 large exponents",
    "L": 1,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The gap in Lemma 2.2 is elementary. For the upper bound, Proposition 4.5 uses an elementary estimate for small products and OpenAI’s spectral comparison (Theorem 3.4) for large products. This case needs no enumeration of possible solutions."
    },
    "up": 0
   },
   {
    "id": "five",
    "n": 4,
    "k": "P",
    "d": "Proposition 5.1",
    "t": "Fifth powers",
    "fd": 4,
    "p": 11,
    "u": [
     24,
     25,
     28,
     30
    ],
    "keywords": "FermatGap.Direct.five solution flt_five_int flt_five_coprime  For nonzero integers  x,y,z  one has  x^5+y^5\\ne z^5. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "Dirichlet and Legendre settled the fifth exponent in 1825. This reading follows the Lean descent in the real quadratic ring, with no spectral input.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1987-L1989",
     "citeName": "solution"
    },
    "guide": {
     "title": "Fifth powers",
     "role": "The contradiction comes from a decreasing positive integer in a quadratic ring.",
     "uses": {
      "mod25": "Exactly one base is divisible by five. Its parity separates two cases.",
      "shape5": "Both cases split into coprime factors that are fifth powers.",
      "start5": "Extract a first pair with a positive second coordinate.",
      "drop5": "Every admissible pair produces one with a smaller positive second coordinate."
     },
     "passages": [
      "five"
     ],
     "number": 22,
     "usedBy": [
      "fermat"
     ]
    },
    "up": 0,
    "L": 1
   },
   {
    "id": "cube",
    "guide": {
     "number": 30,
     "title": "Cubes and sixth powers",
     "role": "Descent at the prime above three rules out cubes. The same result applies to squares of the original bases at exponent six.",
     "uses": {
      "ramified": "The orders of the three factors single out one factor for descent.",
      "factor": "Cube extraction produces a second equation with a unit coefficient.",
      "decrease": "Absorb the unit and lower the positive multiplicity by one.",
      "reduce": "Start with a primitive solution so that the factors are coprime away from the prime above three."
     },
     "usedBy": [
      "fermat"
     ],
     "passages": [
      "cube"
     ]
    },
    "n": 5,
    "k": "P",
    "d": "Proposition 6.1",
    "t": "Descent in the Eisenstein integers",
    "fd": 5,
    "p": 14,
    "u": [
     31,
     32,
     33,
     6
    ],
    "keywords": "fermatLastTheoremThree FermatLastTheoremForThreeGen  For all positive integers  x,y,z  one has   x^3+y^3\\ne z^3 .   3 6 sixth power",
    "L": 1,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "The formal proof invokes Mathlib’s theorem for cubes. The descent below explains the classical argument. Squaring the bases also settles exponent six.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L751-L771",
     "citeName": "fermatLastTheoremThree"
    },
    "up": 0
   },
   {
    "id": "four",
    "guide": {
     "number": 34,
     "title": "Fourth powers",
     "role": "The stronger equation with a square on the right leads to a smaller positive solution.",
     "uses": {
      "triangle": "The first parametrization gives two squares. The second constructs a smaller hypotenuse for the descent."
     },
     "usedBy": [
      "fermat"
     ],
     "passages": [
      "four",
      "descent4"
     ]
    },
    "n": 5,
    "k": "P",
    "d": "Proposition 6.2",
    "t": "Two right triangles and a smaller square",
    "fd": 5,
    "p": 15,
    "u": [
     34
    ],
    "keywords": "not_fermat_42 fermatLastTheoremFour not_minimal  For all nonzero integers  x,y  and every integer   w ,    x^4+y^4\\ne w^2 .  In particular  x^4+y^4\\ne z^4  for all positive integers   x,y,z .  ",
    "L": 1,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "Mathlib proves the stronger assertion with a square on the right. The descent below explains how a smaller solution would follow.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L257-L261",
     "citeName": "not_fermat_42"
    },
    "up": 0
   },
   {
    "id": "gap",
    "guide": {
     "number": 5,
     "title": "The gap between powers",
     "role": "The integer gap gives the lower bound without any information about prime factors.",
     "uses": {},
     "usedBy": [
      "large"
     ],
     "passages": [
      "gap"
     ]
    },
    "n": 1,
    "k": "L",
    "d": "Lemma 2.2",
    "t": "The lower bound from consecutive powers",
    "fd": 1,
    "p": 3,
    "u": [],
    "keywords": "FermatGap.growth FermatGap.product_gap FermatGap.seventh_power FermatGap.exclude  Suppose that   n\\ge4 ,   0&lt;y&lt;z  are integers, and  0&lt;A\\le B=y^n  with   A+B=C=z^n .  Then  C^2\\le zAB .  If   n\\ge7 ,  it follows that   C^{13}\\le(AB)^7 .  ",
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "This lower bound uses the gap between distinct positive integers. The height theory enters only when we compare it with the upper bound."
    },
    "up": 1
   },
   {
    "id": "reduce",
    "guide": {
     "number": 4,
     "title": "Primitive reduction",
     "role": "Dividing out a common factor leaves three pairwise coprime powers.",
     "uses": {
      "full": "The reduced equation meets the definition of a primitive sum and its product is full to the original exponent."
     },
     "usedBy": [
      "large",
      "mod25",
      "cube"
     ],
     "passages": [
      "reduce"
     ]
    },
    "n": 1,
    "k": "L",
    "d": "Lemma 2.1",
    "t": "Removing a common factor",
    "fd": 1,
    "p": 2,
    "u": [
     7
    ],
    "keywords": "FermatGap.primitive_reduction FermatGap.coprime_sum FermatGap.sevenFull_product  Let  n\\ge1  and let  x,y,z  be positive integers satisfying   x^n+y^n=z^n .  If   g=\\gcd(x,y) ,  then  g\\mid z  and  (x/g)^n+(y/g)^n=(z/g)^n  is primitive. Its three terms have  n -full product. ",
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "Division by the greatest common divisor and unique factorization give this reduction before any height estimates are used."
    },
    "up": 1
   },
   {
    "id": "full",
    "guide": {
     "number": 1,
     "title": "Primitive sums and full powers",
     "role": "Coprimality separates the three sets of prime divisors. Fullness puts a lower bound on each nonzero multiplicity.",
     "uses": {},
     "usedBy": [
      "bound",
      "reduce",
      "size",
      "vectors"
     ],
     "passages": [
      "full"
     ]
    },
    "n": 0,
    "k": "D",
    "d": "Definition 1.1",
    "t": "Primitive sums and full powers",
    "fd": 1,
    "p": 1,
    "u": [],
    "keywords": "FermatGap.SevenFull FermatGap.Direct.Data  For an integer   k\\ge1 ,  a positive integer  m  is   k -full  if  p^k\\mid m  for every prime   p\\mid m .  We call a sum  A+B=C   primitive  if  A,B,C  are pairwise coprime positive integers.  primitive k-full 7-full",
    "L": 3,
    "origin": {
     "group": "standard",
     "label": "Standard terminology",
     "description": "Coprimality separates the three factors. The large-exponent argument needs only the case k = 7."
    },
    "up": 6
   },
   {
    "id": "bound",
    "guide": {
     "number": 2,
     "title": "The strict upper bound",
     "role": "The strict upper bound contradicts the gap estimate even at exponent seven.",
     "uses": {
      "full": "Primitivity and seven-fold divisibility are the two hypotheses.",
      "height": "The comparison bounds the logarithm of the product of all three terms.",
      "integral": "A coefficient greater than 7/20 gives the required exponent 13 after subtraction."
     },
     "usedBy": [
      "large"
     ],
     "passages": [
      "bound",
      "strict"
     ]
    },
    "n": 0,
    "k": "T",
    "d": "Theorem 1.2",
    "t": "The strict product estimate",
    "fd": 2,
    "p": 1,
    "u": [
     7,
     9,
     12
    ],
    "keywords": "FermatGap.Direct.product_bound FermatGap.Direct.product FermatGap.Direct.proposition1  The words primitive and seven-full refer to  Definition 1.1 .  For every primitive sum  A+B=C  for which  ABC  is  7 -full,  (AB)^7&lt;C^{13}. ",
    "L": 2,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "This is the product estimate derived here from Proposition 4.5. The general result supplied by OpenAI is the spectral comparison in Theorem 3.4."
    },
    "up": 1
   },
   {
    "id": "height",
    "guide": {
     "number": 20,
     "title": "The logarithmic bound",
     "role": "Subtracting the common direction cost from the integral leaves a positive multiple of the logarithm of the product.",
     "uses": {
      "local": "The prime contributions sum to the required logarithm and the local conditions hold.",
      "stable": "The comparison requires a single strict margin for all test lines.",
      "form": "This gives the determinant and one common value of the direction cost.",
      "spectral": "Apply the one-interval inequality to the constructed data.",
      "error": "The remaining real terms have strictly negative sum.",
      "split": "Only the large-product range requires the spectral comparison.",
      "integral": "The upper estimate for the coefficient handles the small-product range.",
      "size": "The notation fixes the two logarithms, the weight, the interval and the coefficient."
     },
     "usedBy": [
      "bound"
     ],
     "passages": [
      "height"
     ]
    },
    "n": 3,
    "k": "P",
    "d": "Proposition 4.5",
    "t": "The logarithmic height inequality",
    "fd": 2,
    "p": 10,
    "u": [
     15,
     16,
     17,
     18,
     13,
     11,
     12,
     10
    ],
    "keywords": "FermatGap.Direct.logarithmic_bound FermatGap.Direct.charge FermatGap.Direct.height  Let  A+B=C  be primitive with  ABC   7 -full. With  q  as in  (4.2) , one has  q\\log(ABC)&lt;\\log C .  Here   X=\\log(AB) ,   Y=\\log C  and  q=J-k\\delta  with the  constants of §4 .  spectral height stability coefficient q",
    "L": 3,
    "origin": {
     "group": "note",
     "label": "Application of OpenAI’s theorem",
     "description": "The coefficient alone settles the smaller range. In the larger range, the chosen vectors and weights make OpenAI’s inequality (3.2) applicable. The negative error gives strictness."
    },
    "up": 8
   },
   {
    "id": "size",
    "guide": {
     "number": 13,
     "title": "Choice of constants",
     "role": "The constants convert the loss of one power at a prime into the ratio 6/7 and set the scale of the integral.",
     "uses": {
      "full": "Every prime of the sum occurs at least seven times. In particular the largest term is at least 128.",
      "jetloss": "Losing at most one power out of seven permits a uniform fraction of 6/7.",
      "band": "The interval from one to two gives width 1/2 and ratio 2."
     },
     "usedBy": [
      "integral",
      "split",
      "vectors",
      "local",
      "stable",
      "height",
      "error"
     ],
     "passages": [
      "size"
     ]
    },
    "n": 3,
    "k": "S",
    "d": "Notation · §4",
    "t": "Constants for the interval $[1,2)$",
    "fd": 2,
    "p": 7,
    "u": [
     7,
     23,
     19
    ],
    "keywords": "FermatGap.Direct.order_of_factor FermatGap.Direct.Data.big FermatGap.Direct.Data.logC  For the rest of this section suppose that  A+B=C  is primitive and  ABC  is  7 -full. Every prime divides at most one of   A,B,C .  In particular, each is  7 -full. Since  C\\ge2  has a prime divisor,  C\\ge2^7=128,\\qquad \\log C&gt;4 .  Write  X=\\log(AB)  and   Y=\\log C .  We use the interval   [1,2) ,  for which  W=1/2  and   R=2 .  Put   k=27/40 ,   r=6/7  and   \\delta=\\tfrac14\\log(4/3) .  Define  J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .  Here  r  is a lower bound for the fraction of each nonzero multiplicity retained under every jet,  k  gives the local weight per unit of logarithmic multiplicity, and  \\delta  is the cost per unit of weight. Thus  q  is the coefficient that remains after the direction cost is subtracted. ",
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Parameters in this note",
     "description": "The interval, weights and coefficient in this application specialize the definitions of Section 3 to seven-full sums."
    },
    "up": 9
   },
   {
    "id": "split",
    "guide": {
     "number": 15,
     "title": "The two ranges",
     "role": "A small product already gives the desired bound. In the complementary range the three directions satisfy stability.",
     "uses": {
      "integral": "The upper bound 3/8 for the coefficient suffices for the small product.",
      "size": "The two logarithms record the product of the summands and the size of their sum."
     },
     "usedBy": [
      "stable",
      "height"
     ],
     "passages": [
      "split"
     ]
    },
    "n": 3,
    "k": "R",
    "d": "Case split · §4",
    "t": "When stability is needed",
    "fd": 1,
    "p": 8,
    "u": [
     12,
     10
    ],
    "keywords": "FermatGap.Direct.Large FermatGap.Direct.net  Let  A+B=C  be primitive with  ABC  seven-full. We seek  q\\log(ABC)&lt;\\log C  for the  coefficient    q=J-k\\delta .   With   X=\\log(AB) ,    Y=\\log C ,  it suffices to treat the range   2X\\ge3Y .  ",
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The small-product case follows by elementary inequalities. In the other case the strict stability hypothesis of OpenAI’s comparison can be verified."
    },
    "up": 9
   },
   {
    "id": "integral",
    "guide": {
     "number": 14,
     "title": "Evaluating the integral",
     "role": "The lower estimate gives the exponent 13. The upper estimate settles the range where stability might fail.",
     "uses": {
      "size": "The prescribed weight and the jet bound determine both points at which the minimum changes."
     },
     "usedBy": [
      "bound",
      "split",
      "height"
     ],
     "passages": [
      "integral"
     ]
    },
    "n": 3,
    "k": "L",
    "d": "Lemma 4.1",
    "t": "An explicit coefficient above $7/20$",
    "fd": 6,
    "p": 7,
    "u": [
     10
    ],
    "keywords": "FermatGap.Direct.J FermatGap.Direct.J_log FermatGap.Direct.J_eval FermatGap.Direct.coefficient FermatGap.Direct.coefficient_upper  The  constants  come from the weight, the jet estimate and the common cost. The variable  u  ranges over   [1,2) .   Let   k=27/40 ,   r=6/7  and   \\delta=\\tfrac14\\log(4/3) .  Set  J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .  We have  J=\\frac7{20}+k\\log\\frac{12800}{11907}, \\qquad \\frac7{20}&lt;q&lt;\\frac38. ",
    "L": 3,
    "origin": {
     "group": "note",
     "label": "Calculation in this note",
     "description": "The note evaluates the integral for the chosen weights. Its lower bound supplies the exponent in Theorem 1.2."
    },
    "up": 8
   },
   {
    "id": "error",
    "guide": {
     "number": 21,
     "title": "Sign of the real error",
     "role": "A negative remainder turns the non-strict comparison into a strict logarithmic inequality.",
     "uses": {
      "size": "The largest term is at least 128, which bounds the error coming from its inverse square.",
      "band": "The interval normalization supplies Euler’s constant and the logarithm of twice pi."
     },
     "usedBy": [
      "height"
     ],
     "passages": [
      "error"
     ]
    },
    "n": 3,
    "k": "L",
    "d": "Real estimate · §4",
    "t": "The sign of the error",
    "fd": 6,
    "p": 10,
    "u": [
     10,
     19
    ],
    "keywords": "FermatGap.Direct.euler_lower FermatGap.Direct.real_bound  The constant  \\log(2\\pi)  and Euler’s constant enter through the  interval normalization .  For  C\\ge128  and Euler’s constant   \\gamma ,   \\begin{aligned} &amp;\\tfrac12\\log(1+C^{-2})+\\tfrac14\\log3\\\\ &amp;\\quad +3\\log2-\\gamma-\\log(2\\pi)&lt;0. \\end{aligned} ",
    "L": 4,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "This estimate uses standard real inequalities to make the final logarithmic bound strict. Lean uses proved bounds for logarithms in place of the displayed series calculation."
    },
    "up": 9
   },
   {
    "id": "vectors",
    "guide": {
     "number": 16,
     "title": "Three local slopes",
     "role": "The choice of two vectors makes each numerator the relevant term up to sign, with denominator prime to the chosen prime.",
     "uses": {
      "directions": "The determinant formula tells us how to choose the slope and its denominator.",
      "full": "Coprimality makes the denominators units.",
      "size": "The constants specify the weight and both local bounds."
     },
     "usedBy": [
      "local",
      "stable",
      "form"
     ],
     "passages": [
      "vectors"
     ]
    },
    "n": 3,
    "k": "S",
    "d": "Construction · §4.1",
    "t": "The three directions at finite places",
    "fd": 3,
    "p": 8,
    "u": [
     21,
     7,
     10
    ],
    "keywords": "FermatGap.Direct.basis FermatGap.Direct.basis_det FermatGap.Direct.flag FermatGap.Direct.Data.fits_prime  We seek slopes with numerators  -A,B,C  as prescribed by the  determinant formula . For a  primitive sum  each denominator in the table is a unit at the indicated prime. The  constants   k  and  r  then fix the weights.  Assume  A+B=C  is primitive and  ABC  is  7 -full. Put   k=27/40 ,   r=6/7  and   [u,v]=u_1v_2-u_2v_1 .   Take   K=\\Q(\\zeta_3) ,  where  \\zeta_3  is a primitive cube root of unity. This imaginary quadratic field is totally complex and Galois. Put   x=(A,C) .  For  v\\mid p  let  m_p=\\ord_p(ABC),\\qquad c_v=m_p\\log p,\\qquad w_v=kc_v,\\qquad d_v=rc_v.  Choose the two vectors in the following table. The last case includes all primes outside   ABC .   \\begin{array}{ccccc} &amp;\\alpha_v&amp;\\beta_v&amp;[x,\\beta_v]&amp;[\\alpha_v,x]/[x,\\beta_v]\\\\ \\hline p\\mid A &amp;(0,1)&amp;(-1,0)&amp; C&amp;-A/C\\\\ p\\mid B &amp;(1,1)&amp;(0,1)&amp; A&amp;B/A\\\\ p\\nmid AB &amp;(1,0)&amp;(0,1)&amp; A&amp;C/A\\\\ \\end{array} ",
    "L": 5,
    "origin": {
     "group": "note",
     "label": "Construction in this note",
     "description": "OpenAI specifies what a local direction must satisfy. The table here selects three particular bases to recover the prime factors of A, B and C."
    },
    "up": 15
   },
   {
    "id": "local",
    "guide": {
     "number": 17,
     "title": "Adding the prime contributions",
     "role": "The local integrals add to a constant times the logarithm of the product of all three integers.",
     "uses": {
      "vectors": "Each slope has numerator of exactly the required prime order.",
      "jetloss": "Division by the unit denominator preserves the estimate for every jet.",
      "metric": "Substitution in the integral factors out the logarithmic multiplicity.",
      "size": "The remaining integral is the same at every prime.",
      "band": "The weights above one rational prime sum to one.",
      "directions": "The two bounds and nonzero denominator prove admissibility, including off the support."
     },
     "usedBy": [
      "height"
     ],
     "passages": [
      "local"
     ]
    },
    "n": 3,
    "k": "L",
    "d": "Lemma 4.2",
    "t": "Adding the contributions of all primes",
    "fd": 3,
    "p": 8,
    "u": [
     14,
     23,
     20,
     10,
     19,
     21
    ],
    "keywords": "FermatGap.Direct.Data.fits FermatGap.Direct.finite_flags FermatGap.Direct.psi_scaled FermatGap.Direct.total_mass  Let  A+B=C  be primitive with  ABC  seven-full. Put   x=(A,C) ,   X=\\log(AB)  and   Y=\\log C .  For  v  above   p ,  take   c_v=\\ord_p(ABC)\\log p ,   w_v=kc_v  and   d_v=rc_v ,  with  k=27/40  and   r=6/7 .  Write  m_p=\\ord_p(ABC)  and let  \\Psi_v  be the  local integral  for the slope  t_v  of Definition 3.3. Here  J  denotes the integral of  \\min\\{ku,r,2-ku\\}/u^2  from  1  to   2 .   Take the  three directions  with  I=[1,2)  and the  constants of §4 .  These data are admissible at   x ,  and  \\Psi_v=c_v J,\\qquad \\sum_v n_v c_v=X+Y . ",
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The local conditions come from OpenAI. Here the three slopes satisfy them, and unique factorization turns the sum over primes into a logarithm."
    },
    "up": 9
   },
   {
    "id": "stable",
    "guide": {
     "number": 18,
     "title": "Uniform stability",
     "role": "One test line can penalize only one of the three directions. The remaining weight exceeds the interval width.",
     "uses": {
      "vectors": "The three determinant directions are pairwise distinct.",
      "directions": "Parallelism determines which weights enter with a minus sign.",
      "size": "The lower bound on the logarithm of the largest term makes the margin strict.",
      "split": "The large-product hypothesis gives enough positive weight."
     },
     "usedBy": [
      "height"
     ],
     "passages": [
      "stable"
     ]
    },
    "n": 3,
    "k": "L",
    "d": "Lemma 4.3",
    "t": "Uniform stability for all test vectors",
    "fd": 2,
    "p": 9,
    "u": [
     14,
     21,
     10,
     11
    ],
    "keywords": "FermatGap.Direct.Data.signed_mass FermatGap.Direct.Data.balance_le FermatGap.Direct.Data.stable  Let  A+B=C  be primitive with  ABC  seven-full. Set   X=\\log(AB) ,   Y=\\log C  and   k=27/40 .  In the  large-product range , a nonzero test vector  z  contributes a minus sign exactly for the directions parallel to it.  With the  parameters of §4 , assume   2X\\ge3Y .  The  local data  are stable for   [1,2) .  ",
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "OpenAI’s stability hypothesis is uniform over all test vectors. The three directions chosen here give the same lower bound for every such vector."
    },
    "up": 9
   },
   {
    "id": "form",
    "guide": {
     "number": 19,
     "title": "The common cost",
     "role": "The inverse quadratic form assigns one cost to all three directions, so this cost factors out of the sum.",
     "uses": {
      "metric": "The integral vectors must realize the Hermitian matrix and contain every conjugate.",
      "vectors": "The three directions determine the desired inverse form up to scale."
     },
     "usedBy": [
      "height"
     ],
     "passages": [
      "form",
      "cost"
     ]
    },
    "n": 3,
    "k": "L",
    "d": "Lemma 4.4",
    "t": "Equal costs in three directions",
    "fd": 2,
    "p": 9,
    "u": [
     20,
     14
    ],
    "keywords": "FermatGap.Direct.frame FermatGap.Direct.frame_gram FermatGap.Direct.input FermatGap.Direct.adj_value FermatGap.Direct.fee_metric  Let  A+B=C  be a primitive sum of positive integers with  ABC  seven-full. Work over   K=\\Q(\\zeta_3) ,  where  \\zeta_3  is a primitive cube root of unity.  Use  x=(A,C)  and the  three directions . Let   \\delta=\\tfrac14\\log(4/3) .   Let  D_0=C^2+1  and   N=C^2+2AB .  For the family of vectors  (A,C),\\quad (B,C),\\quad (1,1),\\quad \\underbrace{(1,0),\\ldots,(1,0)}_{N\\ \\text{copies}},\\quad (0,0),\\quad (0,0),  the conditions of Section  3.3  hold. For every embedding  \\sigma  and every finite place   v ,   M_\\sigma=D_0\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}, \\qquad h=\\tfrac12\\log(3D_0^2),\\qquad S_v=\\delta .  inverse quadratic form equal cost matrix",
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Construction in this note",
     "description": "OpenAI’s construction specifies the matrix and its cost. The integral vectors in this lemma realize a form with equal cost in the three directions."
    },
    "up": 9
   },
   {
    "id": "spectral",
    "guide": {
     "number": 12,
     "title": "The spectral comparison",
     "role": "OpenAI’s one-interval comparison bounds the sum of local contributions. It is used in the proof of the product estimate for exponents at least seven.",
     "uses": {
      "band": "The local degrees give the averaging weights. The interval contributes its width, ratio and normalization.",
      "directions": "A permitted family has to pass both the local slope tests and a uniform test over all lines.",
      "metric": "The integral, common divisibility, direction cost and height give the four terms in the comparison.",
      "jet": "The bound for every jet is what permits the third entry in the minimum defining the integral."
     },
     "usedBy": [
      "height"
     ],
     "passages": [
      "spectral"
     ]
    },
    "n": 2,
    "k": "T",
    "d": "Theorem 3.4",
    "t": "Spectral comparison on one interval",
    "fd": 2,
    "p": 6,
    "u": [
     19,
     21,
     20,
     22
    ],
    "keywords": "Bound SpectralInequality inequality  Choose a nonzero vector  x=(x_1,x_2)  of algebraic integers in a totally complex Galois number field   K .  Fix a positive interval  I=[a,b)  with   0&lt;a&lt;b .  Choose a  list of integral vectors   u_1,\\ldots,u_{m+2}\\in\\mathcal O_K^2  with   m\\ge0 .  The last two vectors are zero. Each Galois conjugate of  x  must occur. One entry may serve several automorphisms.  Write   [y,z]=y_1 z_2-y_2 z_1 .  At every finite place  v  above   p ,  choose  \\alpha_v,\\beta_v\\in\\Z^2  with   [\\alpha_v,\\beta_v]=1 .  Take real parameters   w_v\\ge0 ,    c_v\\ge0 ,    d_v\\le c_v ,  all zero outside a finite set. Require  [x,\\beta_v]\\ne0  and form the slope  t_v=\\frac{[\\alpha_v,x]}{[x,\\beta_v]}.  Use the embedding at  v  and normalize   |p|_p=p^{-1} .  Even where all three parameters vanish, require  |t_v|_p\\le e^{-c_v},\\qquad |D(t_v)|_p\\le e^{-d_v}  for every  jet   D  at   p .  Assume  uniform stability . For some  \\rho&gt;W=1/a-1/b  and every nonzero   z\\in K^2 ,  the signed sum of the weights  n_vw_v/2  is at least   \\rho .  A term has negative sign exactly when   [\\alpha_v,z]=0 .  Then  \\sum_v n_v\\bigl(\\Psi_v+2W\\Delta_v-w_vS_v\\bigr) \\le W\\bigl(h+2\\log R+4\\theta_I\\bigr).  Here  n_v=[K_v:\\Q_p]/[K:\\Q]  is the  local degree weight . The terms on the left are the local integral   \\Psi_v ,  the common divisibility term  \\Delta_v  and the cost  S_v  of the direction with weight   w_v .  On the right,  h  is the height of the list of vectors. The interval determines   W,R,\\theta_I .  ",
    "L": 4,
    "origin": {
     "group": "oai",
     "label": "OpenAI theorem · spectral comparison",
     "description": "OpenAI proves this one-interval inequality in Lean. Proposition 4.5 applies it to the three directions. Every use in the final proof goes through the product bound.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31",
     "citeName": "inequality"
    },
    "up": 9
   },
   {
    "id": "band",
    "guide": {
     "number": 9,
     "title": "Places and interval",
     "role": "Local degrees prevent counting a prime more than once. The endpoints determine the width, the ratio and the constant on the right.",
     "uses": {},
     "usedBy": [
      "directions",
      "metric",
      "spectral",
      "size",
      "local",
      "error"
     ],
     "passages": [
      "band"
     ]
    },
    "n": 2,
    "k": "S",
    "d": "Normalization · §3.2",
    "t": "Places, degrees and interval width",
    "fd": 2,
    "p": 5,
    "u": [],
    "keywords": "len width theta  Use natural logarithms and write   [u,v]=u_1v_2-u_2v_1 .   Let  K/\\Q  be a totally complex Galois number field with ring of integers   \\mathcal O_K .  For every finite place  v  over   p ,  fix an embedding  K\\hookrightarrow\\overline{\\Q}_p  inducing   v .  Use  |p|_v=p^{-1},\\qquad n_v=\\frac{[K_v:\\Q_p]}{[K:\\Q]} .  In particular   \\sum_{v\\mid p}n_v=1 ,  since  K\\otimes_\\Q\\Q_p\\simeq\\prod_{v\\mid p}K_v  as  \\Q_p -algebras. All sums indexed by  v  below run over finite places. For an interval  I=[a,b)  with   0&lt;a&lt;b ,  put   R=b/a ,   W=1/a-1/b  and  \\theta_I=\\frac12\\left(\\frac{R\\log R}{R-1}-\\log(R-1)-\\gamma-\\log(2\\pi)\\right),  where   \\gamma=\\lim_{j\\to\\infty}(\\sum_{i=1}^j1/i-\\log j) .   A finite place  v  is a choice of  p -adic absolute value on  K  extending the given one on   \\Q ,  and  K_v  is its completion. The weight  n_v  ensures that a rational contribution is counted once above   p .  In the application   I=[1,2) ,  so   R=2 ,   W=1/2  and   2\\theta_I=2\\log 2-\\gamma-\\log(2\\pi) .  The width  W  sets the threshold in the stability condition below. ",
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "The local degree weights are standard. OpenAI fixes the interval width and specifies how Euler’s constant enters the estimate.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L81-L84",
     "citeName": "theta"
    },
    "up": 15
   },
   {
    "id": "metric",
    "guide": {
     "number": 11,
     "title": "Matrix, height and local terms",
     "role": "The same matrix determines both the global height and the cost of each local direction.",
     "uses": {
      "band": "The endpoints bound the integral and the field determines the embeddings to average over.",
      "directions": "The selected direction sets the cost. The two slope bounds and the weight determine the integrand."
     },
     "usedBy": [
      "spectral",
      "local",
      "form"
     ],
     "passages": [
      "metric"
     ]
    },
    "n": 2,
    "k": "S",
    "d": "Notation · §3.3",
    "t": "The Hermitian matrices and local terms",
    "fd": 2,
    "p": 6,
    "u": [
     19,
     21
    ],
    "keywords": "Input Xi psi fee  Use the  field and interval  and  local data  of §3. The direction is   \\alpha_v ,  its weight is   w_v ,  and  c_v,d_v  bound the slope and its jet values in logarithmic units. The variable  u  in the integral is real, while each  u_\\nu  is a vector.  Choose an integer  m\\ge0  and vectors  u_1,\\ldots,u_{m+2}  in   \\mathcal O_K^2 .  The last two must be zero. For each  \\tau\\in\\operatorname{Gal}(K/\\Q)  at least one of the vectors must be   \\tau x .  Different automorphisms may use the same index. For a complex embedding  \\sigma  of   K ,  let  M_\\sigma  be the Hermitian matrix with entries  (M_\\sigma)_{ij}=\\mathbf{1}_{i=j}+ \\sum_{\\nu=1}^{m+2}\\overline{\\sigma(u_{\\nu,i})}\\,\\sigma(u_{\\nu,j}) \\qquad(1\\le i,j\\le2).  The identity term makes  M_\\sigma  positive definite. Write  \\langle\\,\\cdot\\,\\rangle_\\sigma  for the arithmetic mean over all  [K:\\Q]  embeddings into   \\C ,  and regard  \\alpha_v  as a column vector. Put  \\begin{aligned} h&amp;=\\left\\langle \\tfrac12\\log\\det M_\\sigma\\right\\rangle_\\sigma,\\\\ S_v&amp;=\\left\\langle\\tfrac14\\log\\det M_\\sigma+ \\tfrac12\\log(\\alpha_v^{\\tr} M_\\sigma^{-1}\\alpha_v) \\right\\rangle_\\sigma,\\\\ \\Delta_v&amp;=-\\log\\max(\\abs{x_1}_v,\\abs{x_2}_v),\\\\ \\Psi_v&amp;=\\int_a^b\\min\\{w_v,\\,2c_v/u-w_v,\\,d_v/u\\}\\,\\frac{\\dd u}{u}. \\end{aligned}  Both arguments of the logarithms in  S_v  are positive. The quantity  \\Delta_v  is nonnegative by integrality and vanishes at almost all places because at least one coordinate of  x  is nonzero. ",
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "These are the matrix, height and local terms in OpenAI’s Lean statement. Lemma 4.4 supplies the particular matrix used in this application.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L88-L100",
     "citeName": "Input"
    },
    "up": 15
   },
   {
    "id": "directions",
    "guide": {
     "number": 10,
     "title": "Admissibility and stability",
     "role": "Admissibility tests each slope separately. Stability prevents the weight from concentrating on one line.",
     "uses": {
      "band": "The local degrees weight the sum, and the interval width gives its strict threshold.",
      "jet": "Every jet must pass the second test, including at the places with zero weights."
     },
     "usedBy": [
      "metric",
      "spectral",
      "vectors",
      "local",
      "stable"
     ],
     "passages": [
      "directions"
     ]
    },
    "n": 2,
    "k": "D",
    "d": "Definition 3.3",
    "t": "Admissibility and stability",
    "fd": 3,
    "p": 5,
    "u": [
     19,
     22
    ],
    "keywords": "Flag Fits Stable  At a  finite place  above   p ,  write   [u,v]=u_1v_2-u_2v_1 .  In this definition  x  is a vector, and  z  ranges over test vectors. Neither letter stands for a base in Fermat’s equation.  Let  x\\in\\mathcal O_K^2  be nonzero. At every finite place  v\\mid p  choose vectors  \\alpha_v,\\beta_v\\in\\Z^2  with  [\\alpha_v,\\beta_v]=1  and real numbers  w_v,c_v,d_v  satisfying  w_v\\ge0,\\qquad c_v\\ge0,\\qquad d_v\\le c_v .  Require  w_v=c_v=d_v=0  outside a finite set. The data are  admissible at  x   if  [x,\\beta_v]\\ne0  at every finite place and the slope   t_v=[\\alpha_v,x]/[x,\\beta_v] ,  in the chosen embedding, satisfies  \\abs{t_v}_p\\le e^{-c_v},\\qquad \\abs{D(t_v)}_p\\le e^{-d_v}\\quad\\text{for every jet }D\\text{ at }p .  These are precisely the two bounds of Definition  3.1  with exponents  c_v/\\log p  and   d_v/\\log p ,  since   p^{-c_v/\\log p}=e^{-c_v} .  They are required even when all three parameters vanish. The data are  stable for  I   if there is a number  \\rho&gt;W  such that, for every   0\\ne z\\in K^2 ,   \\sum_v n_v\\frac{w_v}{2}\\varepsilon_v(z)\\ge\\rho,\\qquad \\varepsilon_v(z)= \\begin{cases}-1 &amp;[\\alpha_v,z]=0,\\\\ 1 &amp;[\\alpha_v,z]\\ne0.\\end{cases} ",
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "These are OpenAI’s admissibility and stability conditions. Lemmas 4.2 and 4.3 verify them for the three chosen directions.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L72-L75",
     "citeName": "Stable"
    },
    "up": 15
   },
   {
    "id": "jet",
    "guide": {
     "number": 7,
     "title": "Jets and the two local bounds",
     "role": "The ordinary bound tests a number. The second tests its image under every approximate derivation. Both tests are required for each local slope.",
     "uses": {},
     "usedBy": [
      "jetloss",
      "directions",
      "spectral"
     ],
     "passages": [
      "jet"
     ]
    },
    "n": 2,
    "k": "D",
    "d": "Definition 3.1",
    "t": "Approximate derivations at a prime",
    "fd": 3,
    "p": 4,
    "u": [],
    "keywords": "Jet JBound  Fix a rational prime   p .  Use the absolute value  \\abs p_p=p^{-1}  on  \\overline{\\Q}_p  and on its completion   \\C_p .   A  jet  at  p  is a function  D:\\overline{\\Q}_p\\longrightarrow\\C_p  satisfying, for all   s,t ,   \\begin{aligned} \\abs{D(s+t)-D(s)-D(t)}_p&amp;\\le\\max(\\abs{s}_p,\\abs{t}_p),\\\\ \\abs{D(st)-sD(t)-tD(s)}_p&amp;\\le\\abs{s}_p\\abs{t}_p . \\end{aligned}  We say that  t  satisfies the local bounds  (a,b)\\in\\R^2  if  \\abs t_p\\le p^{-a}  and  \\abs{D(t)}_p\\le p^{-b}  for every jet  D  at   p .  ",
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "OpenAI uses these approximate derivations to measure a second kind of local divisibility. The second bound must hold for every jet.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean#L15-L18",
     "citeName": "Jet"
    },
    "up": 18
   },
   {
    "id": "jetloss",
    "guide": {
     "number": 8,
     "title": "Loss of one prime factor",
     "role": "If a prime occurs at least seven times in the numerator of a reduced slope, at least six sevenths of the multiplicity survive every jet.",
     "uses": {
      "jet": "The two error inequalities bound the jet of a prime power and justify division by a unit."
     },
     "usedBy": [
      "size",
      "local"
     ],
     "passages": [
      "jetloss"
     ]
    },
    "n": 2,
    "k": "L",
    "d": "Lemma 3.2",
    "t": "Losing at most one power of a prime",
    "fd": 3,
    "p": 4,
    "u": [
     22
    ],
    "keywords": "JExact.natCast JBound.div_loss FermatGap.Direct.two_layers  Write  \\ord_p(a)  for the exponent of  p  in   a .  The quantifier over jets is the one in  Definition 3.1 .  Let  a,b  be nonzero rational integers with  p\\nmid b  and put   m=\\ord_p(a) .  Then   \\abs{a/b}_p=p^{-m} .  Every jet at  p  satisfies  \\abs{D(a/b)}_p\\le \\begin{cases}1&amp;m=0,\\\\ p^{1-m}&amp;m\\ge1.\\end{cases}  In particular  a/b  satisfies the local bounds  (m,6m/7)  if  m=0  or   m\\ge7 .  ",
    "L": 5,
    "origin": {
     "group": "mixed",
     "label": "OpenAI lemmas · application here",
     "description": "The Lean argument uses OpenAI’s lemmas on integer values and division. The note specializes them to multiplicities at least seven. The proof below also derives the estimate directly.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets/Algebra.lean#L231-L233",
     "citeName": "JBound.div_loss"
    },
    "up": 15
   },
   {
    "id": "mod25",
    "n": 4,
    "k": "L",
    "d": "Reduction · §5",
    "t": "Signs and residues modulo 25",
    "fd": 4,
    "p": 11,
    "u": [
     6
    ],
    "keywords": "zmod25_units_pow_five case_one normalize_parity  If a nonzero signed solution exists, then one exists with pairwise coprime bases, with  x,y  odd and  z  even, and with exactly one base divisible by   5 .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1222-L1225",
     "citeName": "zmod25_units_pow_five"
    },
    "guide": {
     "title": "Signs and residues modulo 25",
     "role": "Signed permutations place the even term on the right. Units modulo 25 cannot solve the equation.",
     "uses": {
      "reduce": "After signs are arranged, primitive reduction gives pairwise coprimality."
     },
     "passages": [
      "mod25"
     ],
     "number": 23,
     "usedBy": [
      "five",
      "shape5"
     ]
    },
    "up": 2,
    "L": 2
   },
   {
    "id": "shape5",
    "n": 4,
    "k": "L",
    "d": "Factorization · §5",
    "t": "Two factorizations",
    "fd": 4,
    "p": 11,
    "u": [
     24
    ],
    "keywords": "shape_extraction shape_extraction_odd int_pow_of_coprime_of_mul_eq_pow  Use the quartics  P(u,v)=u^4+50u^2v^2+125v^4,  Q(u,v)=u^4+10u^2v^2+5v^4.  A hypothetical solution gives coprime integers  q,r  with   5\\nmid q ,   5\\mid r  and   r\\ne0 .  Two coprime factors are fifth powers in each case. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1283-L1377",
     "citeName": "shape_extraction"
    },
    "guide": {
     "title": "Two factorizations",
     "role": "The binomial expansion gives a fourth-degree factor and a multiple of the sum or difference.",
     "uses": {
      "mod25": "The unique multiple of five determines which sum or difference to divide by five."
     },
     "passages": [
      "shape5"
     ],
     "number": 24,
     "usedBy": [
      "five",
      "norm5",
      "start5"
     ]
    },
    "up": 2,
    "L": 2
   },
   {
    "id": "ring5",
    "n": 4,
    "k": "L",
    "d": "Quadratic arithmetic · §5",
    "t": "Units in the quadratic ring",
    "fd": 4,
    "p": 12,
    "u": [],
    "keywords": "eq_pow_five_of_isUnit_of_congruent exists_phi_pow_of_isUnit EuclideanDomain pow_five_congr_int  Put   \\varphi=(1+\\sqrt5)/2 .  The ring  R=\\mathbb Z[\\varphi]  has unique factorization. Each unit congruent to a rational integer modulo  5R  is a fifth power. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L679-L734",
     "citeName": "eq_pow_five_of_isUnit_of_congruent"
    },
    "guide": {
     "title": "Units in the quadratic ring",
     "role": "The norm gives unique factorization. Reduction modulo five makes the unit in the factorization a fifth power.",
     "uses": {},
     "passages": [
      "ring5"
     ],
     "number": 25,
     "usedBy": [
      "norm5"
     ]
    },
    "up": 27,
    "L": 4
   },
   {
    "id": "norm5",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.2",
    "t": "Extracting a fifth root",
    "fd": 4,
    "p": 12,
    "u": [
     25,
     26
    ],
    "keywords": "key_lemma_int key_lemma_half isCoprime_conj_int isCoprime_conj_half eq_pow_five_of_conj_mul  Let  a,b  be coprime integers with  a  odd,   5\\nmid a ,   b&gt;0  and   25\\mid b .  Write  P,Q  for the  two quartics . Let  w  be an integer. In case (i) suppose  b  is even and   a^2-5b^2=w^5 .  In case (ii) suppose  b  is odd and   a^2-5b^2=4w^5 .   There are coprime integers  c,d  with  c  odd,   5\\nmid c ,    5\\mid d ,    d&gt;0 ,  and  d  of the same parity as   b ,  satisfying  La=cP(c,d),\\qquad Lb=5dQ(c,d),  where  L=1  in (i) and  L=16  in (ii). ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L971-L1098",
     "citeName": "key_lemma_int"
    },
    "guide": {
     "title": "Extracting a fifth root",
     "role": "Coprime conjugates and the unit calculation turn a norm equation into two coefficient identities.",
     "uses": {
      "shape5": "The quartics in the two identities are the forms P and Q introduced in the factorizations.",
      "ring5": "Unique factorization and the unit calculation remove the ambiguity in a fifth root."
     },
     "passages": [
      "norm5"
     ],
     "number": 26,
     "usedBy": [
      "start5",
      "step5"
     ]
    },
    "up": 28,
    "L": 3
   },
   {
    "id": "start5",
    "n": 4,
    "k": "L",
    "d": "First extraction · §5",
    "t": "The first pair",
    "fd": 4,
    "p": 13,
    "u": [
     25,
     27
    ],
    "keywords": "Desc1 Desc2 first_instance first_instance_odd  Write  (h,L)=(2,1)  if the even base is divisible by five and  (1,16)  otherwise. Seek coprime  c,d  with  c  odd,   5\\nmid c ,    5\\mid d ,   d&gt;0  and  d  respectively even or odd, for which  h\\cdot5^e d,\\qquad Q(c,d)/L  are fifth powers for some integer   e\\ge0 .  There is such a pair with   e=4 .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1254-L1271",
     "citeName": "Desc1"
    },
    "guide": {
     "title": "The first pair",
     "role": "Both parity cases produce an admissible pair with initial exponent four.",
     "uses": {
      "shape5": "Each factor is a fifth power. The quartic factor can be written as a norm.",
      "norm5": "The coefficient of the square root of five gives the first positive integer d."
     },
     "passages": [
      "start5"
     ],
     "number": 27,
     "usedBy": [
      "five",
      "step5"
     ]
    },
    "up": 2,
    "L": 2
   },
   {
    "id": "step5",
    "n": 4,
    "k": "L",
    "d": "Second extraction · §5",
    "t": "Repeating the extraction",
    "fd": 4,
    "p": 13,
    "u": [
     28,
     27
    ],
    "keywords": "desc1_step desc2_step  Given a pair  c,d  with  the two fifth powers  at exponent   e ,  there is another such pair  c',d'  at exponent  2e+1  satisfying  h d^2=5d'Q(c',d')/L. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1469-L1541",
     "citeName": "desc1_step"
    },
    "guide": {
     "title": "Repeating the extraction",
     "role": "A second norm identity preserves the fifth powers as the auxiliary exponent changes from e to 2e+1.",
     "uses": {
      "start5": "The two fifth powers and parity conditions specify exactly what must be preserved.",
      "norm5": "Apply the same extraction to the new norm formed from the pair."
     },
     "passages": [
      "step5"
     ],
     "number": 28,
     "usedBy": [
      "drop5"
     ]
    },
    "up": 30,
    "L": 3
   },
   {
    "id": "drop5",
    "n": 4,
    "k": "L",
    "d": "Descent · §5",
    "t": "Why the second coordinate decreases",
    "fd": 4,
    "p": 13,
    "u": [
     29
    ],
    "keywords": "desc1_false desc2_false case_two_even case_two_odd  Every admissible pair produces one with a strictly smaller positive second coordinate. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · Lean by Anthropic",
     "description": "The fifth-power argument uses only elementary arithmetic and the quadratic ring. The source link opens the corresponding Lean proof in Anthropic’s development.",
     "cite": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1543-L1553",
     "citeName": "desc1_false"
    },
    "guide": {
     "title": "The strict decrease",
     "role": "The positive term of degree four forces the new second coordinate to be smaller.",
     "uses": {
      "step5": "The new pair satisfies the same two fifth-power conditions and an identity relating the two second coordinates."
     },
     "passages": [
      "drop5"
     ],
     "number": 29,
     "usedBy": [
      "five"
     ]
    },
    "up": 2,
    "L": 2
   },
   {
    "id": "ramified",
    "guide": {
     "number": 31,
     "title": "Orders above three",
     "role": "The distinguished factor has order three times the multiplicity minus two. The other two factors each have order one.",
     "uses": {},
     "usedBy": [
      "cube",
      "factor",
      "decrease"
     ],
     "passages": [
      "ramified"
     ]
    },
    "n": 5,
    "k": "L",
    "d": "First step · §6.1",
    "t": "Orders at the ramified prime",
    "fd": 5,
    "p": 14,
    "u": [],
    "keywords": "lambda_sq_dvd_c exists_Solution_of_Solution'  Let   \\mathcal E=\\Z[\\omega] ,  with  \\omega  a primitive cube root of unity, and   \\lambda=\\omega-1 .  Suppose that  \\epsilon  is a unit and  a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1.  Put   m=\\ord_\\lambda(c) .  Then  m\\ge2  and the factors  P_i=a+\\omega^i b  have orders  3m-2,1,1  in a suitable order. ",
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This is the ramified-prime step in the classical descent for cubes. The Mathlib proof works in the third cyclotomic field.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L279-L290",
     "citeName": "lambda_sq_dvd_c"
    },
    "up": 3
   },
   {
    "id": "factor",
    "guide": {
     "number": 32,
     "title": "Extracting cubes",
     "role": "After removing the ramified prime, unique factorization produces three coprime cubes up to units.",
     "uses": {
      "ramified": "The exact orders determine the remaining power of the ramified prime."
     },
     "usedBy": [
      "cube",
      "decrease"
     ],
     "passages": [
      "factor"
     ]
    },
    "n": 5,
    "k": "L",
    "d": "Second step · §6.1",
    "t": "Extracting cubes from the factors",
    "fd": 5,
    "p": 15,
    "u": [
     31
    ],
    "keywords": "x_spec exists_cube_associated  Under the  conditions of the first step , rotate  b  so that  P_0  has order   3m-2 .  There are units  u,v  and pairwise coprime nonzero  X,Y,Z  prime to  \\lambda  for which  Y^3+uZ^3=v(\\lambda^{m-1}X)^3. ",
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This step uses unique factorization in the Eisenstein integers. Mathlib supplies the corresponding extraction of cubes up to units.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L567-L579",
     "citeName": "exists_cube_associated"
    },
    "up": 3
   },
   {
    "id": "decrease",
    "guide": {
     "number": 33,
     "title": "Strict cubic descent",
     "role": "The remaining unit is a sign, yielding a new solution with smaller positive multiplicity.",
     "uses": {
      "factor": "The factored equation identifies the unit to eliminate.",
      "ramified": "The congruence for cubes forces the unit to be a sign and the original order is at least two."
     },
     "usedBy": [
      "cube"
     ],
     "passages": [
      "decrease"
     ]
    },
    "n": 5,
    "k": "L",
    "d": "Third step · §6.1",
    "t": "Lowering the multiplicity by one",
    "fd": 5,
    "p": 15,
    "u": [
     32,
     31
    ],
    "keywords": "formula2 u₄_eq_one_or_neg_one exists_Solution_multiplicity_lt  In the  factored equation    Y^3+uZ^3=v(\\lambda^{m-1}X)^3 ,  the unit  u  equals   \\pm1 .  A solution of multiplicity  m  therefore gives one of multiplicity   m-1 .  ",
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This is the strict decrease in the cubic descent. Mathlib expresses it as the existence of a solution with lower multiplicity.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L735-L738",
     "citeName": "exists_Solution_multiplicity_lt"
    },
    "up": 3
   },
   {
    "id": "triangle",
    "guide": {
     "number": 35,
     "title": "Primitive right triangles",
     "role": "Factoring the square of half the even leg gives coprime parameters of opposite parity.",
     "uses": {},
     "usedBy": [
      "four"
     ],
     "passages": [
      "descent4"
     ]
    },
    "n": 5,
    "k": "L",
    "d": "Parametrization · §6.2",
    "t": "Primitive right triangles",
    "fd": 5,
    "p": 15,
    "u": [],
    "keywords": "not_minimal  If  X^2+Y^2=W^2  for positive integers with  \\gcd(X,Y)=1  and  Y  even, then  X=m^2-l^2,\\qquad Y=2ml,\\qquad W=m^2+l^2  with  m&gt;l&gt;0  coprime and of opposite parity. ",
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This is the classical parametrization of primitive Pythagorean triples. The linked Mathlib argument uses it in the fourth-power descent.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L154-L253",
     "citeName": "not_minimal"
    },
    "up": 4
   }
  ],
  "deepest": 5,
  "counts": [
   1,
   4,
   11,
   5,
   8,
   6
  ],
  "sources": {
   "release": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/README.md#L1-L7",
   "scope": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md#L10-L14",
   "edition": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/README.md#L3-L9",
   "spectral": "#p=fermat,large,bound,height,spectral",
   "product": "#p=fermat,large,bound",
   "gap": "#p=fermat,large,gap",
   "case5": "#p=fermat,five",
   "case3": "#p=fermat,cube",
   "case4": "#p=fermat,four",
   "height": "#p=fermat,large,bound,height",
   "spectralProof": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31",
   "spectralDef": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L129-L131",
   "target": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Basic.lean#L52-L64",
   "fifthProof": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1948-L1989",
   "previous": "https://github.com/nasqret/flt-short/blob/84042b9d7bab4ec0a152448ad3f7d990d03bc847/fermat.pdf",
   "drop": "#p=fermat,five,drop5",
   "fifthRing": "#p=fermat,five,start5,norm5,ring5"
  }
 },
 "note": {
  "items": {
   "fermat": {
    "ti": "Fermat’s Last Theorem",
    "st": "<p>For every integer <span class=\"m\">n\\ge3</span> and all positive integers <span class=\"nw\"><span class=\"m\">x,y,z</span>,</span></p><div class=\"dm\">x^n+y^n\\ne z^n .</div>",
    "pf": [
     {
      "html": "<p>Suppose that a solution exists. For <span class=\"nw\"><span class=\"m\">n\\ge7</span>,</span> <a class=\"r\" href=\"#p=large\" data-n=\"large\">Corollary 2.3</a> gives a contradiction. To see the key step, divide out the common factor and put <span class=\"nw\"><span class=\"m\">A=x^n</span>,</span> <span class=\"m\">B=y^n</span> and <span class=\"nw\"><span class=\"m\">C=z^n</span>.</span> After interchanging <span class=\"m\">x,y</span> if necessary, the gap between successive powers and the height estimate give</p><div class=\"dm\">C^{13}\\le (AB)^7 &lt; C^{13}.</div><p>The first inequality comes from <span class=\"nw\"><span class=\"m\">z-y\\ge1</span>.</span> The strict inequality follows from the height estimate. In the large-product range this estimate uses OpenAI’s spectral comparison and the prime multiplicities of <span class=\"nw\"><span class=\"m\">ABC</span>.</span></p><p>For <span class=\"nw\"><span class=\"m\">n=5</span>,</span> <a class=\"r\" href=\"#p=five\" data-n=\"five\">Proposition 5.1</a> uses classical descent in <span class=\"m\">\\mathbb Q(\\sqrt5)</span>. The cases <span class=\"m\">n=3</span> and <span class=\"m\">n=4</span> follow by <a class=\"r\" href=\"#p=cube\" data-n=\"cube\">descent for cubes</a> and <a class=\"r\" href=\"#p=four\" data-n=\"four\">descent for fourth powers</a>. Finally, a solution for <span class=\"m\">n=6</span> would give</p><div class=\"dm\">(x^2)^3+(y^2)^3=(z^2)^3,</div><p>contradicting the cubic case. This exhausts the exponents.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.fermat",
      "kind": "closed",
      "own": true,
      "statement": "theorem fermat : FermatLastTheorem :=\n  assemble product_bound five",
      "walk": true
     },
     {
      "name": "FermatLastTheoremWith",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Basic.lean#L52-L64",
      "file": "Basic.lean",
      "lines": [
       52,
       64
      ],
      "statement": "def FermatLastTheoremWith (R : Type*) [Semiring R] (n : ℕ) : Prop :=\n  ∀ a b c : R, a ≠ 0 → b ≠ 0 → c ≠ 0 → a ^ n + b ^ n ≠ c ^ n\n\n/-- Statement of Fermat's Last Theorem over the naturals for a given exponent. -/\ndef FermatLastTheoremFor (n : ℕ) : Prop := FermatLastTheoremWith ℕ n\n\n/-- Statement of Fermat's Last Theorem: `a ^ n + b ^ n = c ^ n` has no nontrivial natural solution\nwhen `n ≥ 3`.\n\nThis is now a theorem of Wiles and Taylor--Wiles; see\nhttps://github.com/ImperialCollegeLondon/FLT for an ongoing Lean formalisation of\na proof. -/\ndef FermatLastTheorem : Prop := ∀ n ≥ 3, FermatLastTheoremFor n",
      "project": "Mathlib"
     },
     {
      "name": "FermatGap.Direct.assemble",
      "kind": "deduction",
      "own": true
     }
    ]
   },
   "large": {
    "ti": "Exponents at least seven",
    "st": "<p>For every integer <span class=\"m\">n\\ge7</span> there are no positive integers <span class=\"m\">x,y,z</span> with <span class=\"nw\"><span class=\"m\">x^n+y^n=z^n</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Use <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">Lemma 2.1</a> to obtain a primitive solution and take <span class=\"nw\"><span class=\"m\">x\\le y</span>.</span> Write <span class=\"nw\"><span class=\"m\">A=x^n</span>,</span> <span class=\"nw\"><span class=\"m\">B=y^n</span>,</span> <span class=\"nw\"><span class=\"m\">C=z^n</span>.</span> Since <span class=\"nw\"><span class=\"m\">0&lt;y&lt;z</span>,</span> <a class=\"r\" href=\"#p=gap\" data-n=\"gap\">Lemma 2.2</a> gives <span class=\"nw\"><span class=\"m\">C^{13}\\le(AB)^7</span>.</span></p><p>Every prime in <span class=\"m\">ABC</span> occurs at least <span class=\"m\">n</span> times, hence at least seven times. Now <a class=\"r\" href=\"#p=bound\" data-n=\"bound\">Theorem 1.2</a> gives <span class=\"nw\"><span class=\"m\">(AB)^7&lt;C^{13}</span>,</span> a contradiction. This also covers <span class=\"nw\"><span class=\"m\">n=7</span>,</span> where <span class=\"nw\"><span class=\"m\">z^7=C</span>.</span> In fact <span class=\"m\">4B^2&lt;nB^2</span> already makes the lower bound strict for <span class=\"nw\"><span class=\"m\">n\\ge7</span>.</span> The proof uses only the weak lower bound stated in Lemma 2.2.</p><p>Taking logarithms of that lower bound gives <span class=\"nw\"><span class=\"m\">\\log(AB)\\ge(13/7)\\log C</span>.</span> Since <span class=\"nw\"><span class=\"m\">13/7&gt;3/2</span>,</span> a putative Fermat solution always lies in the range <span class=\"m\">2\\log(AB)\\ge3\\log C</span> where the proof of Theorem 1.2 uses spectral comparison.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.large_exponents",
      "kind": "closed",
      "own": true,
      "walk": true
     },
     {
      "name": "FermatGap.theorem2",
      "kind": "deduction",
      "own": true
     }
    ]
   },
   "five": {
    "ti": "Fifth powers",
    "st": "<p>For nonzero integers <span class=\"m\">x,y,z</span> one has</p><div class=\"dm\">x^5+y^5\\ne z^5.</div>",
    "pf": [
     {
      "html": "<p>Suppose there were a solution. <a class=\"r\" href=\"#p=mod25\" data-n=\"mod25\">Signs and a test modulo 25</a> put the even base on the right and show that exactly one base is divisible by <span class=\"nw\"><span class=\"m\">5</span>.</span> The parity of that base gives <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">two factorizations</a>. Both lead to the same strategy.</p><p>Extract a fifth root in <span class=\"nw\"><span class=\"m\">\\mathbb Z[(1+\\sqrt5)/2]</span>.</span> It supplies <a class=\"r\" href=\"#p=start5\" data-n=\"start5\">a pair of coprime integers</a> <span class=\"m\">c,d</span> with <span class=\"nw\"><span class=\"m\">d&gt;0</span>.</span> Choose a pair with <span class=\"m\">d</span> as small as possible. A second extraction gives <span class=\"nw\"><span class=\"m\">0&lt;d'&lt;d</span>,</span> a <a class=\"r\" href=\"#p=drop5\" data-n=\"drop5\">contradiction</a>.</p><p>The quantity that decreases is the auxiliary integer <span class=\"nw\"><span class=\"m\">d</span>.</span> No upper bound on the original solution is needed.</p>"
     }
    ],
    "heading": "Why descent works",
    "lean": [
     {
      "name": "FermatGap.Direct.five",
      "kind": "closed",
      "own": true,
      "walk": true,
      "statement": "theorem five : FermatLastTheoremFor 5 :=\n  P2MW.S_fermatLastTheoremFive.solution"
     },
     {
      "name": "solution",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1987-L1989",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1987,
       1989
      ],
      "statement": "theorem solution : FermatLastTheoremFor 5 := by\n  rw [fermatLastTheoremFor_iff_int]\n  exact FLT5.flt_five_int",
      "project": "Anthropic"
     },
     {
      "name": "flt_five_int",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1961-L1982",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1961,
       1982
      ],
      "statement": "theorem flt_five_int : FermatLastTheoremWith ℤ 5 := by\n  refine fermatLastTheoremWith_of_fermatLastTheoremWith_coprime\n    (fun x y z hx hy hz Hgcd ↦ ?_)\n  intro heq\n  have Hg : Finset.gcd {x, y, -z} id = 1 := by\n    simp only [← Hgcd, Finset.gcd_insert, Finset.gcd_singleton, id_eq,\n      ← Int.abs_eq_normalize, abs_neg]\n  have Hg2 : Finset.gcd {y, -z, x} id = 1 := by\n    rw [Finset.pair_comm (-z) x, Finset.insert_comm y x]; exact Hg\n  have Hg3 : Finset.gcd {x, -z, y} id = 1 := by\n    rw [Finset.pair_comm (-z) y]; exact Hg\n  have hxy : IsCoprime x y :=\n    isCoprime_of_gcd_eq_one_of_FLT Hg (n := 5) (by linear_combination heq)\n  have hyz : IsCoprime y z := by\n    have h := isCoprime_of_gcd_eq_one_of_FLT Hg2 (n := 5) (by linear_combination heq)\n    simpa using h.neg_right\n  have hxz : IsCoprime x z := by\n    have h := isCoprime_of_gcd_eq_one_of_FLT Hg3 (n := 5) (by linear_combination heq)\n    simpa using h.neg_right\n  obtain ⟨a, b, c, ha, hb, hc, hao, hbo, hce, hab, hbc, hac, heq5, -⟩ :=\n    normalize_parity hx hy hz hxy hyz hxz heq\n  exact flt_five_coprime ha hb hc hao hbo hce hab hbc hac heq5",
      "project": "Anthropic"
     },
     {
      "name": "flt_five_coprime",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1948-L1959",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1948,
       1959
      ],
      "statement": "theorem flt_five_coprime {a b c : ℤ} (ha : a ≠ 0) (hb : b ≠ 0) (hc : c ≠ 0)\n    (hao : Odd a) (hbo : Odd b) (hce : Even c)\n    (hab : IsCoprime a b) (hbc : IsCoprime b c) (hac : IsCoprime a c) :\n    a ^ 5 + b ^ 5 ≠ c ^ 5 := by\n  by_cases h5c : (5:ℤ) ∣ c\n  · exact case_two_even hc hao hbo hab h5c\n  by_cases h5a : (5:ℤ) ∣ a\n  · exact case_two_odd ha hao hbo hce hbc h5a\n  by_cases h5b : (5:ℤ) ∣ b\n  · rw [add_comm]\n    exact case_two_odd hb hbo hao hce hac h5b\n  exact case_one h5a h5b h5c",
      "project": "Anthropic"
     }
    ]
   },
   "cube": {
    "ti": "Descent in the Eisenstein integers",
    "st": "<p>For all positive integers <span class=\"m\">x,y,z</span> one has <span class=\"nw\"><span class=\"m\">x^3+y^3\\ne z^3</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Suppose otherwise. By Lemma <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">2.1</a> take a primitive solution. The cubes modulo <span class=\"m\">9</span> are <span class=\"nw\"><span class=\"m\">0,1,-1</span>.</span> Three numbers in <span class=\"m\">\\{1,-1\\}</span> cannot have sum zero modulo <span class=\"nw\"><span class=\"m\">9</span>.</span> Hence exactly one of the three bases is divisible by <span class=\"nw\"><span class=\"m\">3</span>.</span> After permuting the terms and changing signs, we have</p><div class=\"dm\">a^3+b^3=c^3,\\qquad 3\\nmid ab,\\quad 3\\mid c,\\quad c\\ne0,\\quad \\gcd(a,b)=1</div><p>with <span class=\"nw\"><span class=\"m\">a,b,c\\in\\Z</span>.</span> Let <span class=\"m\">\\omega</span> be a primitive cube root of unity and put <span class=\"nw\"><span class=\"m\">\\mathcal E=\\Z[\\omega]</span>,</span> <span class=\"nw\"><span class=\"m\">\\lambda=\\omega-1</span>.</span> The norm <span class=\"m\">N(s+t\\omega)=s^2-st+t^2</span> is Euclidean. Indeed, rounding the two rational coordinates of a quotient to the nearest integers leaves an error of norm at most <span class=\"nw\"><span class=\"m\">3/4</span>.</span> Thus <span class=\"m\">\\mathcal E</span> is a unique factorization domain. The six units, obtained by solving <span class=\"nw\"><span class=\"m\">N=1</span>,</span> are <span class=\"nw\"><span class=\"m\">\\pm1,\\pm\\omega,\\pm\\omega^2</span>.</span> We have <span class=\"nw\"><span class=\"m\">\\lambda^2=-3\\omega</span>,</span> and <span class=\"m\">\\mathcal E/(\\lambda)=\\mathbb F_3</span> by sending <span class=\"m\">\\omega</span> to <span class=\"nw\"><span class=\"m\">1</span>.</span> We enlarge the equation to allow a unit on the right. Among <span class=\"m\">a,b,c\\in\\mathcal E</span> and units <span class=\"m\">\\epsilon</span> satisfying</p><div class=\"dm\">a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1 ,</div><p>choose a solution with the least <span class=\"nw\"><span class=\"m\">m=\\ord_\\lambda(c)</span>.</span> Here <span class=\"m\">(a,b)=1</span> means that <span class=\"m\">a</span> and <span class=\"m\">b</span> generate the unit ideal. The integer solution above belongs to this class by Bézout’s identity.</p><p>The <a class=\"r\" href=\"#p=ramified\" data-n=\"ramified\">orders of the three factors</a> are <span class=\"m\">3m-2,1,1</span> after a rotation. <a class=\"r\" href=\"#p=factor\" data-n=\"factor\">Extracting cubes</a> from the factors and <a class=\"r\" href=\"#p=decrease\" data-n=\"decrease\">eliminating a unit</a> give a new solution with multiplicity <span class=\"nw\"><span class=\"m\">m-1\\ge1</span>.</span> This contradicts the choice of <span class=\"nw\"><span class=\"m\">m</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "fermatLastTheoremThree",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L751-L771",
      "file": "Three.lean",
      "lines": [
       751,
       771
      ],
      "statement": "public theorem fermatLastTheoremThree : FermatLastTheoremFor 3 := by\n  let K := CyclotomicField 3 ℚ\n  let hζ := IsCyclotomicExtension.zeta_spec 3 ℚ K\n  have : NumberField K := IsCyclotomicExtension.numberField {3} ℚ _\n  apply FermatLastTheoremForThree_of_FermatLastTheoremThreeGen hζ\n  intro a b c u hc ha hb hcdvd coprime H\n  let S' : FermatLastTheoremForThreeGen.Solution' hζ :=\n  { a := a\n    b := b\n    c := c\n    u := u\n    ha := ha\n    hb := hb\n    hc := hc\n    coprime := coprime\n    hcdvd := hcdvd\n    H := H }\n  obtain ⟨S, -⟩ := FermatLastTheoremForThreeGen.exists_Solution_of_Solution' S'\n  obtain ⟨Smin, hSmin⟩ := S.exists_minimal\n  obtain ⟨Sfin, hSfin⟩ := Smin.exists_Solution_multiplicity_lt\n  linarith [hSmin Sfin]",
      "project": "Mathlib"
     },
     {
      "name": "FermatLastTheoremForThreeGen",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L161-L178",
      "file": "Three.lean",
      "lines": [
       161,
       178
      ],
      "statement": "def FermatLastTheoremForThreeGen : Prop :=\n  ∀ a b c : 𝓞 K, ∀ u : (𝓞 K)ˣ, c ≠ 0 → ¬ λ ∣ a → ¬ λ ∣ b → λ ∣ c → IsCoprime a b →\n    a ^ 3 + b ^ 3 ≠ u * c ^ 3\n\n/-- To prove `FermatLastTheoremFor 3`, it is enough to prove `FermatLastTheoremForThreeGen`. -/\nlemma FermatLastTheoremForThree_of_FermatLastTheoremThreeGen\n    [NumberField K] [IsCyclotomicExtension {3} ℚ K] :\n    FermatLastTheoremForThreeGen hζ → FermatLastTheoremFor 3 := by\n  intro H\n  refine fermatLastTheoremThree_of_three_dvd_only_c (fun a b c hc ha hb ⟨x, hx⟩ hcoprime h ↦ ?_)\n  refine H a b c 1 (by simp [hc]) (fun hdvd ↦ ha ?_) (fun hdvd ↦ hb ?_) ?_ ?_ ?_\n  · rwa [← Ideal.norm_dvd_iff (hζ.prime_norm_toInteger_sub_one_of_prime_ne_two' (by decide)),\n      hζ.norm_toInteger_sub_one_of_prime_ne_two' (by decide)] at hdvd\n  · rwa [← Ideal.norm_dvd_iff (hζ.prime_norm_toInteger_sub_one_of_prime_ne_two' (by decide)),\n      hζ.norm_toInteger_sub_one_of_prime_ne_two' (by decide)] at hdvd\n  · exact dvd_trans hζ.toInteger_sub_one_dvd_prime' ⟨x, by simp [hx]⟩\n  · exact IsCoprime.intCast hcoprime\n  · simpa using mod_cast h",
      "project": "Mathlib"
     }
    ]
   },
   "four": {
    "ti": "Two right triangles and a smaller square",
    "st": "<p>For all nonzero integers <span class=\"m\">x,y</span> and every integer <span class=\"nw\"><span class=\"m\">w</span>,</span> <span class=\"nw\"><span class=\"m\">x^4+y^4\\ne w^2</span>.</span> In particular <span class=\"m\">x^4+y^4\\ne z^4</span> for all positive integers <span class=\"nw\"><span class=\"m\">x,y,z</span>.</span></p>",
    "pf": [
     {
      "html": "<p>We use the <a class=\"r\" href=\"#p=triangle\" data-n=\"triangle\">parametrization of primitive right triangles</a> twice.</p><p>Taking absolute values, choose a solution of <span class=\"m\">x^4+y^4=w^2</span> in positive integers with least <span class=\"nw\"><span class=\"m\">w</span>.</span> A common prime divisor of <span class=\"m\">x,y</span> would have its square dividing <span class=\"nw\"><span class=\"m\">w</span>,</span> contradicting minimality after division. Reduction modulo <span class=\"m\">4</span> rules out two odd bases, so we may assume <span class=\"m\">y</span> even. Applying the parametrization to <span class=\"m\">(x^2,y^2,w)</span> gives</p><div class=\"dm\">x^2=m^2-l^2,\\qquad y^2=2ml,\\qquad w=m^2+l^2 .</div><p>If <span class=\"m\">m</span> were even, <span class=\"m\">x^2</span> would be <span class=\"m\">3</span> modulo <span class=\"nw\"><span class=\"m\">4</span>.</span> Thus <span class=\"m\">l</span> is even, and <span class=\"m\">m</span> and <span class=\"m\">l/2</span> are coprime with square product <span class=\"nw\"><span class=\"m\">(y/2)^2</span>.</span> Write <span class=\"m\">m=u^2</span> and <span class=\"nw\"><span class=\"m\">l=2v^2</span>.</span> The equation <span class=\"m\">x^2+l^2=m^2</span> gives a second primitive right triangle, since a common prime divisor of <span class=\"m\">x,l</span> would divide <span class=\"nw\"><span class=\"m\">m</span>.</span> Applying the parametrization again gives</p><div class=\"dm\">v^2=ab,\\qquad u^2=a^2+b^2,\\qquad (a,b)=1</div><p>for positive integers <span class=\"nw\"><span class=\"m\">a,b</span>.</span> Hence <span class=\"nw\"><span class=\"m\">a=c^2</span>,</span> <span class=\"m\">b=d^2</span> and <span class=\"nw\"><span class=\"m\">c^4+d^4=u^2</span>.</span> The inequality <span class=\"m\">u\\le m&lt;m^2+l^2=w</span> gives the contradiction. Taking <span class=\"m\">w=z^2</span> proves the last assertion.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "not_fermat_42",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L257-L261",
      "file": "Four.lean",
      "lines": [
       257,
       261
      ],
      "statement": "theorem not_fermat_42 {a b c : ℤ} (ha : a ≠ 0) (hb : b ≠ 0) : a ^ 4 + b ^ 4 ≠ c ^ 2 := by\n  intro h\n  obtain ⟨a0, b0, c0, ⟨hf, h2, hp⟩⟩ :=\n    Fermat42.exists_pos_odd_minimal (And.intro ha (And.intro hb h))\n  apply Fermat42.not_minimal hf h2 hp",
      "project": "Mathlib"
     },
     {
      "name": "fermatLastTheoremFour",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L267-L271",
      "file": "Four.lean",
      "lines": [
       267,
       271
      ],
      "statement": "theorem fermatLastTheoremFour : FermatLastTheoremFor 4 := by\n  rw [fermatLastTheoremFor_iff_int]\n  intro a b c ha hb _ heq\n  apply @not_fermat_42 _ _ (c ^ 2) ha hb\n  rw [heq]; ring",
      "project": "Mathlib"
     },
     {
      "name": "not_minimal",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L154-L253",
      "file": "Four.lean",
      "lines": [
       154,
       253
      ],
      "statement": "theorem not_minimal {a b c : ℤ} (h : Minimal a b c) (ha2 : a % 2 = 1) (hc : 0 < c) : False := by\n  -- Use the fact that a ^ 2, b ^ 2, c form a pythagorean triple to obtain m and n such that\n  -- a ^ 2 = m ^ 2 - n ^ 2, b ^ 2 = 2 * m * n and c = m ^ 2 + n ^ 2\n  -- first the formula:\n  have ht : PythagoreanTriple (a ^ 2) (b ^ 2) c := by\n    delta PythagoreanTriple\n    linear_combination h.1.2.2\n  -- coprime requirement:\n  have h2 : Int.gcd (a ^ 2) (b ^ 2) = 1 :=\n    Int.isCoprime_iff_gcd_eq_one.mp (coprime_of_minimal h).pow\n  -- in order to reduce the possibilities we get from the classification of pythagorean triples\n  -- it helps if we know the parity of a ^ 2 (and the sign of c):\n  have ha22 : a ^ 2 % 2 = 1 := by\n    rw [sq, Int.mul_emod, ha2]\n    decide\n  obtain ⟨m, n, ht1, ht2, ht3, ht4, ht5, ht6⟩ := ht.coprime_classification' h2 ha22 hc\n  -- Now a, n, m form a pythagorean triple and so we can obtain r and s such that\n  -- a = r ^ 2 - s ^ 2, n = 2 * r * s and m = r ^ 2 + s ^ 2\n  -- formula:\n  have htt : PythagoreanTriple a n m := by\n    delta PythagoreanTriple\n    linear_combination ht1\n  -- a and n are coprime, because a ^ 2 = m ^ 2 - n ^ 2 and m and n are coprime.\n  have h3 : Int.gcd a n = 1 := by\n    apply Int.isCoprime_iff_gcd_eq_one.mp\n    apply @IsCoprime.of_mul_left_left _ _ _ a\n    rw [← sq, ht1, (by ring : m ^ 2 - n ^ 2 = m ^ 2 + -n * n)]\n    exact (Int.isCoprime_iff_gcd_eq_one.mpr ht4).pow_left.add_mul_right_left (-n)\n  -- m is positive because b is non-zero and b ^ 2 = 2 * m * n and we already have 0 ≤ m.\n  have hb20 : b ^ 2 ≠ 0 := pow_ne_zero _ h.1.2.1\n  have h4 : 0 < m := by\n    apply lt_of_le_of_ne ht6\n    rintro rfl\n    lia\n  obtain ⟨r, s, _, htt2, htt3, htt4, htt5, htt6⟩ := htt.coprime_classification' h3 ha2 h4\n  -- Now use the fact that (b / 2) ^ 2 = m * r * s, and m, r and s are pairwise coprime to obtain\n  -- i, j and k such that m = i ^ 2, r = j ^ 2 and s = k ^ 2.\n  -- m and r * s are coprime because m = r ^ 2 + s ^ 2 and r and s are coprime.\n  have hcp : Int.gcd m (r * s) = 1 := by\n    rw [htt3]\n    exact Int.isCoprime_iff_gcd_eq_one.mp\n      (Int.isCoprime_of_sq_sum' (Int.isCoprime_iff_gcd_eq_one.mpr htt4))\n  -- b is even because b ^ 2 = 2 * m * n.\n  have hb2 : 2 ∣ b := by\n    apply @Int.Prime.dvd_pow' _ 2 _ Nat.prime_two\n    rw [ht2, mul_assoc]\n    exact dvd_mul_right 2 (m * n)\n  obtain ⟨b', hb2'⟩ := hb2\n  have hs : b' ^ 2 = m * (r * s) := by\n    apply (mul_right_inj' (by simp : (4 : ℤ) ≠ 0)).mp\n    linear_combination (-b - 2 * b') * hb2' + ht2 + 2 * m * htt2\n  have hrsz : r * s ≠ 0 := by grind\n  have h2b0 : b' ≠ 0 := by grind\n  obtain ⟨i, hi⟩ := Int.sq_of_gcd_eq_one hcp hs.symm\n  -- use m is positive to exclude m = - i ^ 2\n  have hi' : ¬m = -i ^ 2 := by\n    by_contra h1\n    have hit : -i ^ 2 ≤ 0 := neg_nonpos.mpr (sq_nonneg i)\n    rw [← h1] at hit\n    apply absurd h4 (not_lt.mpr hit)\n  replace hi : m = i ^ 2 := Or.resolve_right hi hi'\n  rw [mul_comm] at hs\n  rw [Int.gcd_comm] at hcp\n  -- obtain d such that r * s = d ^ 2\n  obtain ⟨d, hd⟩ := Int.sq_of_gcd_eq_one hcp hs.symm\n  -- (b / 2) ^ 2 and m are positive so r * s is positive\n  have hd' : ¬r * s = -d ^ 2 := by\n    by_contra h1\n    rw [h1] at hs\n    have h2 : b' ^ 2 ≤ 0 := by\n      rw [hs, (by ring : -d ^ 2 * m = -(d ^ 2 * m))]\n      exact neg_nonpos.mpr ((mul_nonneg_iff_of_pos_right h4).mpr (sq_nonneg d))\n    have h2' : 0 ≤ b' ^ 2 := by apply sq_nonneg b'\n    exact absurd (lt_of_le_of_ne h2' (Ne.symm (pow_ne_zero _ h2b0))) (not_lt.mpr h2)\n  replace hd : r * s = d ^ 2 := Or.resolve_right hd hd'\n  -- r = +/- j ^ 2\n  obtain ⟨j, hj⟩ := Int.sq_of_gcd_eq_one htt4 hd\n  have hj0 : j ≠ 0 := by grind\n  rw [mul_comm] at hd\n  rw [Int.gcd_comm] at htt4\n  -- s = +/- k ^ 2\n  obtain ⟨k, hk⟩ := Int.sq_of_gcd_eq_one htt4 hd\n  have hk0 : k ≠ 0 := by grind\n  have hj2 : r ^ 2 = j ^ 4 := by grind\n  have hk2 : s ^ 2 = k ^ 4 := by grind\n  -- from m = r ^ 2 + s ^ 2 we now get a new solution to a ^ 4 + b ^ 4 = c ^ 2:\n  have hh : i ^ 2 = j ^ 4 + k ^ 4 := by grind\n  have hn : n ≠ 0 := by grind\n  -- and it has a smaller c: from c = m ^ 2 + n ^ 2 we see that m is smaller than c, and i ^ 2 = m.\n  have hic : Int.natAbs i < Int.natAbs c := by\n    apply Int.ofNat_lt.mp\n    rw [← Int.eq_natAbs_of_nonneg (le_of_lt hc)]\n    apply lt_of_le_of_lt (Int.natAbs_le_self_sq i)\n    rw [← hi, ht3]\n    apply lt_of_le_of_lt (Int.le_self_sq m)\n    exact lt_add_of_pos_right (m ^ 2) (sq_pos_of_ne_zero hn)\n  have hic' : Int.natAbs c ≤ Int.natAbs i := by\n    apply h.2 j k i\n    exact ⟨hj0, hk0, hh.symm⟩\n  apply absurd (not_le_of_gt hic) (not_not.mpr hic')",
      "project": "Mathlib"
     }
    ]
   },
   "gap": {
    "ti": "The lower bound from consecutive powers",
    "st": "<p>Suppose that <span class=\"nw\"><span class=\"m\">n\\ge4</span>,</span> <span class=\"m\">0&lt;y&lt;z</span> are integers, and <span class=\"m\">0&lt;A\\le B=y^n</span> with <span class=\"nw\"><span class=\"m\">A+B=C=z^n</span>.</span> Then</p><div class=\"dm\">C^2\\le zAB .</div><p>If <span class=\"nw\"><span class=\"m\">n\\ge7</span>,</span> it follows that <span class=\"nw\"><span class=\"m\">C^{13}\\le(AB)^7</span>.</span></p>",
    "pf": [
     {
      "html": "<p>For each integer <span class=\"m\">j\\ge0</span> we have</p><div class=\"dm\">(z+j)y^j\\le z^{j+1}.</div><p>There is equality for <span class=\"nw\"><span class=\"m\">j=0</span>.</span> For the induction step observe that</p><div class=\"dm\">(z+j)z-(z+j+1)y=(z+j)(z-y)-y\\ge z+j-y&gt;0 .</div><p>Multiplying by <span class=\"m\">y^j</span> and applying (2.1) proves the assertion for <span class=\"nw\"><span class=\"m\">j+1</span>.</span> Taking <span class=\"m\">j=n</span> and cancelling <span class=\"m\">zB</span> gives <span class=\"nw\"><span class=\"m\">nB\\le zA</span>.</span> Consequently</p><div class=\"dm\">C^2\\le4B^2\\le nB^2\\le zAB.</div><p>For <span class=\"nw\"><span class=\"m\">n\\ge7</span>,</span> raise <span class=\"m\">C^2\\le zAB</span> to the seventh power and use <span class=\"nw\"><span class=\"m\">z^7\\le C</span>.</span> Thus <span class=\"nw\"><span class=\"m\">C^{14}\\le z^7(AB)^7\\le C(AB)^7</span>.</span> Divide by <span class=\"nw\"><span class=\"m\">C</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.growth",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.product_gap",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.seventh_power",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.exclude",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "reduce": {
    "ti": "Removing a common factor",
    "st": "<p>Let <span class=\"m\">n\\ge1</span> and let <span class=\"m\">x,y,z</span> be positive integers satisfying <span class=\"nw\"><span class=\"m\">x^n+y^n=z^n</span>.</span> If <span class=\"nw\"><span class=\"m\">g=\\gcd(x,y)</span>,</span> then <span class=\"m\">g\\mid z</span> and <span class=\"m\">(x/g)^n+(y/g)^n=(z/g)^n</span> is primitive. Its three terms have <span class=\"m\">n</span>-full product.</p>",
    "pf": [
     {
      "html": "<p>Since <span class=\"nw\"><span class=\"m\">g^n\\mid z^n</span>,</span> comparison of the exponents of every prime gives <span class=\"nw\"><span class=\"m\">g\\mid z</span>.</span> Divide by <span class=\"nw\"><span class=\"m\">g^n</span>.</span> The first two terms are coprime, and a prime dividing either term and their sum divides both. The product is itself an <span class=\"m\">n</span>th power.</p><p>By <a class=\"r\" href=\"#p=full\" data-n=\"full\">Definition 1.1</a>, this gives precisely the two conditions needed before applying a height bound.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.primitive_reduction",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.coprime_sum",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.sevenFull_product",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "full": {
    "ti": "Primitive sums and full powers",
    "st": "<p>For an integer <span class=\"nw\"><span class=\"m\">k\\ge1</span>,</span> a positive integer <span class=\"m\">m</span> is <em><span class=\"m\">k</span>-full</em> if <span class=\"m\">p^k\\mid m</span> for every prime <span class=\"nw\"><span class=\"m\">p\\mid m</span>.</span> We call a sum <span class=\"m\">A+B=C</span> <em>primitive</em> if <span class=\"m\">A,B,C</span> are pairwise coprime positive integers.</p>",
    "pf": [
     {
      "html": "<p>For example, <span class=\"m\">2^8 3^7</span> is <span class=\"m\">7</span>-full even though it is not a seventh power. Every <span class=\"m\">n</span>th power of a positive integer is <span class=\"m\">k</span>-full for <span class=\"nw\"><span class=\"m\">1\\le k\\le n</span>,</span> because its prime multiplicities are multiples of <span class=\"nw\"><span class=\"m\">n</span>.</span></p>"
     }
    ],
    "heading": "Example",
    "lean": [
     {
      "name": "FermatGap.SevenFull",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.Data",
      "kind": "definition",
      "own": true
     }
    ]
   },
   "bound": {
    "ti": "The strict product estimate",
    "st": "<p>The words primitive and seven-full refer to <a class=\"r\" href=\"#p=full\" data-n=\"full\">Definition 1.1</a>.</p><p>For every primitive sum <span class=\"m\">A+B=C</span> for which <span class=\"m\">ABC</span> is <span class=\"m\">7</span>-full,</p><div class=\"dm\">(AB)^7&lt;C^{13}.</div>",
    "pf": [
     {
      "html": "<p>Why does <span class=\"m\">7/20</span> enter the calculation? Taking logarithms in the desired inequality and adding <span class=\"m\">7\\log C</span> on both sides gives the equivalent condition</p><div class=\"dm\">7\\log(ABC)&lt;20\\log C.</div><p>By <a class=\"r\" href=\"#p=height\" data-n=\"height\">Proposition 4.5</a> we have <span class=\"nw\"><span class=\"m\">q\\log(ABC)&lt;\\log C</span>.</span> The calculation of <a class=\"r\" href=\"#p=integral\" data-n=\"integral\">Lemma 4.1</a> gives <span class=\"nw\"><span class=\"m\">q&gt;7/20</span>.</span> Since <span class=\"nw\"><span class=\"m\">ABC&gt;1</span>,</span> these two inequalities prove the claim.</p><p>For <span class=\"m\">x=(A,C)</span> and <span class=\"m\">\\alpha</span> equal to <span class=\"nw\"><span class=\"m\">(0,1)</span>,</span> <span class=\"m\">(1,1)</span> and <span class=\"m\">(1,0)</span> in turn, the slope numerators <span class=\"m\">[\\alpha,x]</span> are <span class=\"nw\"><span class=\"m\">-A,B,C</span>.</span> The inverse quadratic form assigns the same value to all three directions. This is what allows the logarithms to combine.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.product_bound",
      "kind": "closed",
      "own": true,
      "walk": true
     },
     {
      "name": "FermatGap.Direct.product",
      "kind": "deduction",
      "own": true
     },
     {
      "name": "FermatGap.Direct.proposition1",
      "kind": "deduction",
      "own": true
     }
    ]
   },
   "height": {
    "ti": "The logarithmic height inequality",
    "st": "<p>Let <span class=\"m\">A+B=C</span> be primitive with <span class=\"m\">ABC</span> <span class=\"m\">7</span>-full. With <span class=\"m\">q</span> as in <a class=\"r\" href=\"#p=size\" data-n=\"size\">(4.2)</a>, one has</p><div class=\"dm\">q\\log(ABC)&lt;\\log C .</div><p>Here <span class=\"nw\"><span class=\"m\">X=\\log(AB)</span>,</span> <span class=\"m\">Y=\\log C</span> and <span class=\"m\">q=J-k\\delta</span> with the <a class=\"r\" href=\"#p=size\" data-n=\"size\">constants of §4</a>.</p>",
    "pf": [
     {
      "html": "<p>First <a class=\"r\" href=\"#p=split\" data-n=\"split\">separate the two ranges</a>. If <span class=\"nw\"><span class=\"m\">2X&lt;3Y</span>,</span> <a class=\"r\" href=\"#p=integral\" data-n=\"integral\">Lemma 4.1</a> gives <span class=\"nw\"><span class=\"m\">q(X+Y)&lt;15Y/16</span>.</span> Assume <span class=\"nw\"><span class=\"m\">2X\\ge3Y</span>.</span> The <a class=\"r\" href=\"#p=local\" data-n=\"local\">finite places</a>, <a class=\"r\" href=\"#p=stable\" data-n=\"stable\">stability estimate</a> and <a class=\"r\" href=\"#p=form\" data-n=\"form\">quadratic form</a> verify the hypotheses of OpenAI’s <a class=\"r\" href=\"#p=spectral\" data-n=\"spectral\">Theorem 3.4</a> for <span class=\"nw\"><span class=\"m\">I=[1,2)</span>.</span> Put <span class=\"nw\"><span class=\"m\">D_0=C^2+1</span>.</span> Since <span class=\"nw\"><span class=\"m\">w_v=kc_v</span>,</span></p><div class=\"dm\">\\sum_v n_v(\\Psi_v-w_vS_v) =\\sum_v n_v c_v(J-k\\delta)=q\\log(ABC).</div><p>Dropping the nonnegative terms <span class=\"m\">2W\\Delta_v</span> from the left of <a class=\"r\" href=\"#p=spectral\" data-n=\"spectral\">(3.2)</a> and using <span class=\"m\">2\\theta_I=2\\log2-\\gamma-\\log(2\\pi)</span> gives</p><div class=\"dm\">\\begin{aligned} q\\log(ABC) &amp;\\le\\tfrac12\\bigl(\\tfrac12\\log(3D_0^2)+2\\log2+4\\theta_I\\bigr)\\\\ &amp;=\\log C+\\tfrac12\\log(1+C^{-2})+\\tfrac14\\log3+ 3\\log2-\\gamma-\\log(2\\pi). \\end{aligned}</div><p>The <a class=\"r\" href=\"#p=error\" data-n=\"error\">remaining real terms</a> have strictly negative sum. This proves the claimed inequality.</p><p>At primes dividing <span class=\"nw\"><span class=\"m\">ABC</span>,</span> the bound for every jet permits <span class=\"nw\"><span class=\"m\">d_v=6c_v/7&gt;0</span>.</span> It supplies the middle part of the integral in <span class=\"nw\"><span class=\"m\">\\Psi_v=c_vJ</span>.</span> At all other primes <span class=\"nw\"><span class=\"m\">w_v=c_v=d_v=0</span>,</span> so both sides vanish. The cost <span class=\"m\">S_v</span> is the same at every place, so the coefficient of <span class=\"m\">\\log(ABC)</span> is <span class=\"nw\"><span class=\"m\">J-k\\delta</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.logarithmic_bound",
      "kind": "closed",
      "own": true,
      "walk": true
     },
     {
      "name": "FermatGap.Direct.charge",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.height",
      "kind": "deduction",
      "own": true
     }
    ]
   },
   "size": {
    "ti": "Constants for the interval <span class=\"m\">[1,2)</span>",
    "st": "<p>Suppose that <span class=\"m\">A+B=C</span> is primitive and <span class=\"m\">ABC</span> is <span class=\"m\">7</span>-full. Every prime divides at most one of <span class=\"nw\"><span class=\"m\">A,B,C</span>.</span> In particular, each is <span class=\"m\">7</span>-full. Since <span class=\"m\">C\\ge2</span> has a prime divisor,</p><div class=\"dm\">C\\ge2^7=128,\\qquad \\log C&gt;4 .</div><p>Write <span class=\"m\">X=\\log(AB)</span> and <span class=\"nw\"><span class=\"m\">Y=\\log C</span>.</span> We use the interval <span class=\"nw\"><span class=\"m\">[1,2)</span>,</span> for which <span class=\"m\">W=1/2</span> and <span class=\"nw\"><span class=\"m\">R=2</span>.</span> Put <span class=\"nw\"><span class=\"m\">k=27/40</span>,</span> <span class=\"m\">r=6/7</span> and <span class=\"nw\"><span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span>.</span> Define</p><div class=\"dm\">J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .</div><p>Here <span class=\"m\">r</span> is a lower bound for the fraction of each nonzero multiplicity retained under every jet, <span class=\"m\">k</span> gives the local weight per unit of logarithmic multiplicity, and <span class=\"m\">\\delta</span> is the cost per unit of weight. Thus <span class=\"m\">q</span> is the coefficient that remains after the direction cost is subtracted.</p>",
    "pf": [
     {
      "html": "<p>For a rational slope with denominator prime to <span class=\"m\">p</span> and numerator of order <span class=\"nw\"><span class=\"m\">m\\ge1</span>,</span> every jet value has absolute value at most <span class=\"nw\"><span class=\"m\">p^{1-m}</span>.</span> For <span class=\"m\">m\\ge7</span> this leaves <span class=\"nw\"><span class=\"m\">m-1\\ge6m/7</span>.</span> That is the origin of <span class=\"nw\"><span class=\"m\">r</span>.</span> The choice of <span class=\"m\">k</span> leaves a small positive margin above <span class=\"nw\"><span class=\"m\">7/20</span>.</span></p><p>For the <a class=\"r\" href=\"#p=band\" data-n=\"band\">chosen interval</a>, <span class=\"m\">W=1/2</span> and <span class=\"nw\"><span class=\"m\">R=2</span>.</span> The estimate for <span class=\"m\">r</span> comes from <a class=\"r\" href=\"#p=jetloss\" data-n=\"jetloss\">Lemma 3.2</a>. The <a class=\"r\" href=\"#p=full\" data-n=\"full\">seven-full hypothesis</a> excludes multiplicities between one and six.</p>"
     }
    ],
    "heading": "Choice of parameters",
    "lean": [
     {
      "name": "FermatGap.Direct.order_of_factor",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.Data.big",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.Data.logC",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "split": {
    "ti": "When stability is needed",
    "st": "<p>Let <span class=\"m\">A+B=C</span> be primitive with <span class=\"m\">ABC</span> seven-full. We seek <span class=\"m\">q\\log(ABC)&lt;\\log C</span> for the <a class=\"r\" href=\"#p=size\" data-n=\"size\">coefficient</a> <span class=\"nw\"><span class=\"m\">q=J-k\\delta</span>.</span></p><p>With <span class=\"nw\"><span class=\"m\">X=\\log(AB)</span>,</span> <span class=\"nw\"><span class=\"m\">Y=\\log C</span>,</span> it suffices to treat the range <span class=\"nw\"><span class=\"m\">2X\\ge3Y</span>.</span></p>",
    "pf": [
     {
      "html": "<p>We seek <span class=\"nw\"><span class=\"m\">q(X+Y)&lt;Y</span>.</span> If <span class=\"nw\"><span class=\"m\">2X&lt;3Y</span>,</span> Lemma <a class=\"r\" href=\"#p=integral\" data-n=\"integral\">4.1</a> immediately gives <span class=\"nw\"><span class=\"m\">q(X+Y)&lt;15Y/16</span>.</span> In the complementary range</p><div class=\"dm\">2X\\ge3Y,</div><p>we have enough room to meet the strict stability condition.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.Large",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.net",
      "kind": "deduction",
      "own": true
     }
    ]
   },
   "integral": {
    "ti": "An explicit coefficient above <span class=\"m\">7/20</span>",
    "st": "<p>The <a class=\"r\" href=\"#p=size\" data-n=\"size\">constants</a> come from the weight, the jet estimate and the common cost. The variable <span class=\"m\">u</span> ranges over <span class=\"nw\"><span class=\"m\">[1,2)</span>.</span></p><p>Let <span class=\"nw\"><span class=\"m\">k=27/40</span>,</span> <span class=\"m\">r=6/7</span> and <span class=\"nw\"><span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span>.</span> Set</p><div class=\"dm\">J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .</div><p>We have</p><div class=\"dm\">J=\\frac7{20}+k\\log\\frac{12800}{11907}, \\qquad \\frac7{20}&lt;q&lt;\\frac38.</div>",
    "pf": [
     {
      "html": "<p>The minimum in <a class=\"r\" href=\"#p=size\" data-n=\"size\">(4.2)</a> changes at <span class=\"m\">s=r/k=80/63</span> and <span class=\"nw\"><span class=\"m\">t=(2-r)/k=320/189</span>.</span> It equals <span class=\"m\">ku</span> up to <span class=\"nw\"><span class=\"m\">s</span>,</span> the jet ratio <span class=\"m\">r</span> from <span class=\"m\">s</span> to <span class=\"nw\"><span class=\"m\">t</span>,</span> and <span class=\"m\">2-ku</span> thereafter. The middle interval contributes <span class=\"nw\"><span class=\"m\">r(1/s-1/t)</span>.</span> Thus</p><div class=\"dm\">\\begin{aligned} J&amp;=k\\log s+r(1/s-1/t)+2/t-1-k\\log(2/t)\\\\ &amp;=2k-1+k\\log\\frac{r(2-r)}{2k^2}. \\end{aligned}</div><p>This gives the stated value. Writing <span class=\"nw\"><span class=\"m\">a=12800/11907</span>,</span> we have <span class=\"m\">\\log a&gt;\\tfrac14\\log(4/3)</span> because</p><div class=\"dm\">3\\cdot12800^4-4\\cdot11907^4=128163993323196&gt;0 .</div><p>For the upper bound apply <span class=\"m\">\\log u\\le u-1</span> to <span class=\"m\">a</span> and <span class=\"nw\"><span class=\"m\">3/4</span>.</span> It follows that</p><div class=\"dm\">q\\le\\frac7{20}+\\frac{27}{40} \\left(\\frac{893}{11907}-\\frac1{16}\\right)&lt;\\frac38 .</div>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.J",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.J_log",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.J_eval",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.coefficient",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.coefficient_upper",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "error": {
    "ti": "The sign of the error",
    "st": "<p>The constant <span class=\"m\">\\log(2\\pi)</span> and Euler’s constant enter through the <a class=\"r\" href=\"#p=band\" data-n=\"band\">interval normalization</a>.</p><p>For <span class=\"m\">C\\ge128</span> and Euler’s constant <span class=\"nw\"><span class=\"m\">\\gamma</span>,</span></p><div class=\"dm\">\\begin{aligned} &amp;\\tfrac12\\log(1+C^{-2})+\\tfrac14\\log3\\\\ &amp;\\quad +3\\log2-\\gamma-\\log(2\\pi)&lt;0. \\end{aligned}</div>",
    "pf": [
     {
      "html": "<p>The sign of the error matters. By <a class=\"r\" href=\"#p=size\" data-n=\"size\">(4.1)</a>, <span class=\"nw\"><span class=\"m\">\\log(1+C^{-2})\\le C^{-2}&lt;10^{-4}</span>.</span> We use</p><div class=\"dm\">0.693&lt;\\log2&lt;0.694,\\qquad \\log3&lt;1.1,\\qquad \\log(2\\pi)&gt;1.83.</div><p>For completeness, these bounds follow by taking <span class=\"m\">t=2,3,6.28</span> and <span class=\"m\">u=(t-1)/(t+1)</span> in</p><div class=\"dm\">0\\le \\log t-2\\sum_{j=0}^{23}\\frac{u^{2j+1}}{2j+1} \\le\\frac{2u^{49}}{49(1-u^2)} .</div><p>Integrate the geometric series for <span class=\"m\">2/(1-u^2)</span> to obtain the inequality, and use <span class=\"m\">\\pi&gt;3.14</span> in the last case. Also <span class=\"nw\"><span class=\"m\">H_m-\\log(m+1)</span>,</span> where <span class=\"nw\"><span class=\"m\">H_m=\\sum_{i=1}^m1/i</span>,</span> increases strictly to <span class=\"m\">\\gamma</span> because <span class=\"m\">\\log(1+t)&lt;t</span> for <span class=\"nw\"><span class=\"m\">t&gt;0</span>.</span> Thus <span class=\"nw\"><span class=\"m\">\\gamma&gt;H_{15}-\\log16&gt;3.318-4(0.694)&gt;0.54</span>.</span> The error is strictly smaller than</p><div class=\"dm\">\\frac1{20000}+\\frac{1.1}{4}+3(0.694)-0.54-1.83 =-\\frac{259}{20000}&lt;0.</div>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.euler_lower",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.real_bound",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "vectors": {
    "ti": "The three directions at finite places",
    "st": "<p>We seek slopes with numerators <span class=\"m\">-A,B,C</span> as prescribed by the <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">determinant formula</a>. For a <a class=\"r\" href=\"#p=full\" data-n=\"full\">primitive sum</a> each denominator in the table is a unit at the indicated prime. The <a class=\"r\" href=\"#p=size\" data-n=\"size\">constants</a> <span class=\"m\">k</span> and <span class=\"m\">r</span> then fix the weights.</p><p>Assume <span class=\"m\">A+B=C</span> is primitive and <span class=\"m\">ABC</span> is <span class=\"m\">7</span>-full. Put <span class=\"nw\"><span class=\"m\">k=27/40</span>,</span> <span class=\"m\">r=6/7</span> and <span class=\"nw\"><span class=\"m\">[u,v]=u_1v_2-u_2v_1</span>.</span></p><p>Take <span class=\"nw\"><span class=\"m\">K=\\Q(\\zeta_3)</span>,</span> where <span class=\"m\">\\zeta_3</span> is a primitive cube root of unity. This imaginary quadratic field is totally complex and Galois. Put <span class=\"nw\"><span class=\"m\">x=(A,C)</span>.</span> For <span class=\"m\">v\\mid p</span> let</p><div class=\"dm\">m_p=\\ord_p(ABC),\\qquad c_v=m_p\\log p,\\qquad w_v=kc_v,\\qquad d_v=rc_v.</div><p>Choose the two vectors in the following table. The last case includes all primes outside <span class=\"nw\"><span class=\"m\">ABC</span>.</span></p><div class=\"dm\">\\begin{array}{ccccc} &amp;\\alpha_v&amp;\\beta_v&amp;[x,\\beta_v]&amp;[\\alpha_v,x]/[x,\\beta_v]\\\\ \\hline p\\mid A &amp;(0,1)&amp;(-1,0)&amp; C&amp;-A/C\\\\ p\\mid B &amp;(1,1)&amp;(0,1)&amp; A&amp;B/A\\\\ p\\nmid AB &amp;(1,0)&amp;(0,1)&amp; A&amp;C/A\\\\ \\end{array}</div>",
    "pf": [
     {
      "html": "<p>Each determinant <span class=\"m\">[\\alpha_v,\\beta_v]</span> is <span class=\"nw\"><span class=\"m\">1</span>.</span> For example, when <span class=\"nw\"><span class=\"m\">p\\mid B</span>,</span> the numerator is <span class=\"m\">C-A=B</span> and the denominator is <span class=\"nw\"><span class=\"m\">A</span>.</span> The denominator in each case is a <span class=\"m\">p</span>-adic unit. In particular, the first ratio has a minus sign. Its numerator has the same order as <span class=\"nw\"><span class=\"m\">A</span>.</span> These slopes are the numbers <span class=\"m\">t_v</span> of Definition <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">3.3</a>.</p>"
     }
    ],
    "heading": "Determinants",
    "lean": [
     {
      "name": "FermatGap.Direct.basis",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.basis_det",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.flag",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.Data.fits_prime",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "local": {
    "ti": "Adding the contributions of all primes",
    "st": "<p>Let <span class=\"m\">A+B=C</span> be primitive with <span class=\"m\">ABC</span> seven-full. Put <span class=\"nw\"><span class=\"m\">x=(A,C)</span>,</span> <span class=\"m\">X=\\log(AB)</span> and <span class=\"nw\"><span class=\"m\">Y=\\log C</span>.</span> For <span class=\"m\">v</span> above <span class=\"nw\"><span class=\"m\">p</span>,</span> take <span class=\"nw\"><span class=\"m\">c_v=\\ord_p(ABC)\\log p</span>,</span> <span class=\"m\">w_v=kc_v</span> and <span class=\"nw\"><span class=\"m\">d_v=rc_v</span>,</span> with <span class=\"m\">k=27/40</span> and <span class=\"nw\"><span class=\"m\">r=6/7</span>.</span> Write <span class=\"m\">m_p=\\ord_p(ABC)</span> and let <span class=\"m\">\\Psi_v</span> be the <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">local integral</a> for the slope <span class=\"m\">t_v</span> of Definition 3.3. Here <span class=\"m\">J</span> denotes the integral of <span class=\"m\">\\min\\{ku,r,2-ku\\}/u^2</span> from <span class=\"m\">1</span> to <span class=\"nw\"><span class=\"m\">2</span>.</span></p><p>Take the <a class=\"r\" href=\"#p=vectors\" data-n=\"vectors\">three directions</a> with <span class=\"m\">I=[1,2)</span> and the <a class=\"r\" href=\"#p=size\" data-n=\"size\">constants of §4</a>.</p><p>These data are admissible at <span class=\"nw\"><span class=\"m\">x</span>,</span> and</p><div class=\"dm\">\\Psi_v=c_v J,\\qquad \\sum_v n_v c_v=X+Y .</div>",
    "pf": [
     {
      "html": "<p>The numerator of the slope <span class=\"m\">t_v</span> in the table has order <span class=\"nw\"><span class=\"m\">m_p</span>.</span> The denominator is a unit. If <span class=\"nw\"><span class=\"m\">m_p\\ge7</span>,</span> Lemma <a class=\"r\" href=\"#p=jetloss\" data-n=\"jetloss\">3.2</a> gives</p><div class=\"dm\">\\abs{t_v}_p=p^{-m_p}=e^{-c_v},\\qquad \\abs{D(t_v)}_p\\le p^{1-m_p}\\le p^{-rm_p}=e^{-d_v}</div><p>for every jet <span class=\"nw\"><span class=\"m\">D</span>.</span> If <span class=\"nw\"><span class=\"m\">m_p=0</span>,</span> both absolute values are at most one by the same lemma. All three parameters then vanish. This proves admissibility, including at the primes outside <span class=\"nw\"><span class=\"m\">ABC</span>.</span></p><p>Substitute <span class=\"m\">w_v=kc_v</span> and <span class=\"m\">d_v=rc_v</span> in the integral of Section <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">3.3</a>. For <span class=\"m\">u&gt;0</span> its integrand is</p><div class=\"dm\">\\min\\{w_v,2c_v/u-w_v,d_v/u\\}\\frac{1}{u} = c_v\\frac{\\min\\{ku,2-ku,r\\}}{u^2}.</div><p>Thus <span class=\"nw\"><span class=\"m\">\\Psi_v=c_vJ</span>.</span> In particular the third term <span class=\"m\">r</span> in the minimum is justified by the estimate for every jet. Finally <span class=\"m\">\\sum_{v\\mid p}n_v=1</span> and unique factorization give <span class=\"nw\"><span class=\"m\">\\sum_v n_v c_v=\\sum_p m_p\\log p=\\log(ABC)</span>.</span></p><p>For the particular slope <span class=\"m\">128/37</span> at <span class=\"nw\"><span class=\"m\">2</span>,</span> take <span class=\"m\">c_v=7\\log2</span> and <span class=\"nw\"><span class=\"m\">d_v=6\\log2</span>.</span> At <span class=\"m\">u=3/2</span> the normalized minimum is <span class=\"nw\"><span class=\"m\">\\min\\{81/80,79/80,6/7\\}=6/7</span>.</span> Thus the bound on every jet determines the value in the middle interval.</p><p>The <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">admissibility test</a> is required even where <span class=\"nw\"><span class=\"m\">c_v=d_v=w_v=0</span>.</span> The <a class=\"r\" href=\"#p=band\" data-n=\"band\">normalization of the place weights</a> counts each prime once.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.Data.fits",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.finite_flags",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.psi_scaled",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.total_mass",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "stable": {
    "ti": "Uniform stability for all test vectors",
    "st": "<p>Let <span class=\"m\">A+B=C</span> be primitive with <span class=\"m\">ABC</span> seven-full. Set <span class=\"nw\"><span class=\"m\">X=\\log(AB)</span>,</span> <span class=\"m\">Y=\\log C</span> and <span class=\"nw\"><span class=\"m\">k=27/40</span>.</span> In the <a class=\"r\" href=\"#p=split\" data-n=\"split\">large-product range</a>, a nonzero test vector <span class=\"m\">z</span> contributes a minus sign exactly for the directions parallel to it.</p><p>With the <a class=\"r\" href=\"#p=size\" data-n=\"size\">parameters of §4</a>, assume <span class=\"nw\"><span class=\"m\">2X\\ge3Y</span>.</span> The <a class=\"r\" href=\"#p=vectors\" data-n=\"vectors\">local data</a> are stable for <span class=\"nw\"><span class=\"m\">[1,2)</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The three directions have total weights <span class=\"nw\"><span class=\"m\">k\\log A</span>,</span> <span class=\"m\">k\\log B</span> and <span class=\"nw\"><span class=\"m\">k\\log C</span>,</span> respectively. A nonzero vector <span class=\"m\">z\\in K^2</span> is parallel to at most one of them. The largest possible weight with negative sign in <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">(3.1)</a> is therefore <span class=\"nw\"><span class=\"m\">k\\log C</span>.</span> For every such <span class=\"m\">z</span> we have</p><div class=\"dm\">\\sum_v n_v\\frac{w_v}{2}\\varepsilon_v(z) \\ge\\frac k2(X+Y)-kY =\\frac k2(X-Y)\\ge\\frac{kY}{4}&gt;\\frac12 .</div><p>The last step uses <a class=\"r\" href=\"#p=size\" data-n=\"size\">(4.1)</a>. The number <span class=\"m\">k(X-Y)/2</span> is independent of <span class=\"m\">z</span> and serves as <span class=\"nw\"><span class=\"m\">\\rho</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.Data.signed_mass",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.Data.balance_le",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.Data.stable",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "form": {
    "ti": "Equal costs in three directions",
    "st": "<p>Let <span class=\"m\">A+B=C</span> be a primitive sum of positive integers with <span class=\"m\">ABC</span> seven-full. Work over <span class=\"nw\"><span class=\"m\">K=\\Q(\\zeta_3)</span>,</span> where <span class=\"m\">\\zeta_3</span> is a primitive cube root of unity.</p><p>Use <span class=\"m\">x=(A,C)</span> and the <a class=\"r\" href=\"#p=vectors\" data-n=\"vectors\">three directions</a>. Let <span class=\"nw\"><span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span>.</span></p><p>Let <span class=\"m\">D_0=C^2+1</span> and <span class=\"nw\"><span class=\"m\">N=C^2+2AB</span>.</span> For the family of vectors</p><div class=\"dm\">(A,C),\\quad (B,C),\\quad (1,1),\\quad \\underbrace{(1,0),\\ldots,(1,0)}_{N\\ \\text{copies}},\\quad (0,0),\\quad (0,0),</div><p>the conditions of Section <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">3.3</a> hold. For every embedding <span class=\"m\">\\sigma</span> and every finite place <span class=\"nw\"><span class=\"m\">v</span>,</span></p><div class=\"dm\">M_\\sigma=D_0\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}, \\qquad h=\\tfrac12\\log(3D_0^2),\\qquad S_v=\\delta .</div>",
    "pf": [
     {
      "html": "<p>We want <span class=\"m\">S_v</span> to be independent of the direction <span class=\"nw\"><span class=\"m\">\\alpha_v</span>.</span> We seek a single real matrix <span class=\"m\">M</span> common to all embeddings. Write its inverse quadratic form as <span class=\"nw\"><span class=\"m\">as^2+2bst+ct^2</span>.</span> Equality of its values at <span class=\"m\">(1,0)</span> and <span class=\"m\">(0,1)</span> forces <span class=\"nw\"><span class=\"m\">a=c</span>.</span> Equality at <span class=\"m\">(1,1)</span> then gives <span class=\"nw\"><span class=\"m\">2b=-a</span>.</span> Within this class, <span class=\"m\">M</span> is determined up to a positive scalar. The next step is to realize it by integral vectors among which <span class=\"m\">x</span> occurs.</p><p>Every automorphism fixes <span class=\"nw\"><span class=\"m\">x=(A,C)</span>,</span> so the first vector suffices for all conjugates. All embeddings give the same real matrix. Including the identity term gives</p><div class=\"dm\">M_\\sigma= \\begin{pmatrix} A^2+B^2+N+2 &amp; C(A+B)+1\\\\ C(A+B)+1 &amp; 2C^2+2 \\end{pmatrix}.</div><p>Since <span class=\"nw\"><span class=\"m\">A+B=C</span>,</span> the stated formula follows. Its determinant is <span class=\"m\">3D_0^2</span> and its inverse is</p><div class=\"dm\">\\frac1{3D_0}\\begin{pmatrix}2&amp;-1\\\\-1&amp;2\\end{pmatrix}.</div><p>For each of our three vectors <span class=\"m\">\\alpha_v</span> the inverse form therefore takes the value <span class=\"nw\"><span class=\"m\">2/(3D_0)</span>.</span> Hence</p><div class=\"dm\">S_v=\\tfrac14\\log(3D_0^2)+\\tfrac12\\log\\frac{2}{3D_0} =\\tfrac14\\log\\frac43 .</div>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.frame",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.frame_gram",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.input",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Direct.adj_value",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Direct.fee_metric",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "spectral": {
    "ti": "Spectral comparison on one interval",
    "st": "<p>Choose a nonzero vector <span class=\"m\">x=(x_1,x_2)</span> of algebraic integers in a totally complex Galois number field <span class=\"nw\"><span class=\"m\">K</span>.</span> Fix a positive interval <span class=\"m\">I=[a,b)</span> with <span class=\"nw\"><span class=\"m\">0&lt;a&lt;b</span>.</span> Choose a <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">list of integral vectors</a> <span class=\"m\">u_1,\\ldots,u_{m+2}\\in\\mathcal O_K^2</span> with <span class=\"nw\"><span class=\"m\">m\\ge0</span>.</span> The last two vectors are zero. Each Galois conjugate of <span class=\"m\">x</span> must occur. One entry may serve several automorphisms.</p><p>Write <span class=\"nw\"><span class=\"m\">[y,z]=y_1 z_2-y_2 z_1</span>.</span> At every finite place <span class=\"m\">v</span> above <span class=\"nw\"><span class=\"m\">p</span>,</span> choose <span class=\"m\">\\alpha_v,\\beta_v\\in\\Z^2</span> with <span class=\"nw\"><span class=\"m\">[\\alpha_v,\\beta_v]=1</span>.</span> Take real parameters <span class=\"nw\"><span class=\"m\">w_v\\ge0</span>,</span> <span class=\"nw\"><span class=\"m\">c_v\\ge0</span>,</span> <span class=\"nw\"><span class=\"m\">d_v\\le c_v</span>,</span> all zero outside a finite set. Require <span class=\"m\">[x,\\beta_v]\\ne0</span> and form the slope</p><div class=\"dm\">t_v=\\frac{[\\alpha_v,x]}{[x,\\beta_v]}.</div><p>Use the embedding at <span class=\"m\">v</span> and normalize <span class=\"nw\"><span class=\"m\">|p|_p=p^{-1}</span>.</span> Even where all three parameters vanish, require</p><div class=\"dm\">|t_v|_p\\le e^{-c_v},\\qquad |D(t_v)|_p\\le e^{-d_v}</div><p>for every <a class=\"r\" href=\"#p=jet\" data-n=\"jet\">jet</a> <span class=\"m\">D</span> at <span class=\"nw\"><span class=\"m\">p</span>.</span> Assume <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">uniform stability</a>. For some <span class=\"m\">\\rho&gt;W=1/a-1/b</span> and every nonzero <span class=\"nw\"><span class=\"m\">z\\in K^2</span>,</span> the signed sum of the weights <span class=\"m\">n_vw_v/2</span> is at least <span class=\"nw\"><span class=\"m\">\\rho</span>.</span> A term has negative sign exactly when <span class=\"nw\"><span class=\"m\">[\\alpha_v,z]=0</span>.</span> Then</p><div class=\"dm\">\\sum_v n_v\\bigl(\\Psi_v+2W\\Delta_v-w_vS_v\\bigr) \\le W\\bigl(h+2\\log R+4\\theta_I\\bigr).</div><p>Here <span class=\"m\">n_v=[K_v:\\Q_p]/[K:\\Q]</span> is the <a class=\"r\" href=\"#p=band\" data-n=\"band\">local degree weight</a>. The terms on the left are the local integral <span class=\"nw\"><span class=\"m\">\\Psi_v</span>,</span> the common divisibility term <span class=\"m\">\\Delta_v</span> and the cost <span class=\"m\">S_v</span> of the direction with weight <span class=\"nw\"><span class=\"m\">w_v</span>.</span> On the right, <span class=\"m\">h</span> is the height of the list of vectors. The interval determines <span class=\"nw\"><span class=\"m\">W,R,\\theta_I</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Start with a single prime. The slope <span class=\"m\">t_v</span> measures how close <span class=\"m\">x</span> is to the chosen direction. The number <span class=\"m\">c_v</span> measures divisibility of this slope in logarithmic units. The number <span class=\"m\">d_v</span> measures the divisibility guaranteed after applying any jet. They enter different parts of the same integral.</p><div class=\"dm\">\\Psi_v=\\int_a^b\\min\\left\\{w_v,\\frac{2c_v}{u}-w_v, \\frac{d_v}{u}\\right\\}\\frac{\\dd u}{u}.</div><p>The three entries are the chosen weight, the limit from ordinary divisibility and the limit from jets. The smallest entry controls the integral at each <span class=\"nw\"><span class=\"m\">u</span>.</span> If we could certify only <span class=\"nw\"><span class=\"m\">d_v=0</span>,</span> the integral would be nonpositive.</p><p>For example, at <span class=\"m\">p=2</span> take <span class=\"nw\"><span class=\"m\">t_v=128/37</span>.</span> Its two bounds allow <span class=\"m\">c_v=7\\log2</span> and <span class=\"nw\"><span class=\"m\">d_v=6\\log2</span>.</span> With <span class=\"m\">w_v=(27/40)c_v</span> and <span class=\"nw\"><span class=\"m\">u=3/2</span>,</span> multiply each entry of the minimum by <span class=\"nw\"><span class=\"m\">u/c_v</span>.</span> The three numbers become</p><div class=\"dm\">\\frac{81}{80},\\quad \\frac{79}{80},\\quad \\frac67 .</div><p>The last is the smallest. Here the jet estimate actually determines the contribution.</p><p>Now sum over the places. The <a class=\"r\" href=\"#p=band\" data-n=\"band\">weights</a> <span class=\"m\">n_v</span> above any one prime sum to one. The term <span class=\"m\">\\Delta_v=-\\log\\max(|x_1|_v,|x_2|_v)</span> measures common divisibility. It is zero for coprime rational integers. The <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">matrix and its inverse</a> give the global height <span class=\"m\">h</span> and the direction cost <span class=\"nw\"><span class=\"m\">S_v</span>.</span></p><p>Finally <span class=\"m\">R=b/a</span> and <span class=\"nw\"><span class=\"m\">W=1/a-1/b</span>.</span> On <span class=\"m\">[1,2)</span> we have <span class=\"nw\"><span class=\"m\">R=2</span>,</span> <span class=\"m\">W=1/2</span> and <span class=\"nw\"><span class=\"m\">2\\theta_I=2\\log 2-\\gamma-\\log(2\\pi)</span>,</span> where <span class=\"m\">\\gamma</span> is Euler’s constant. Thus only <span class=\"m\">h</span> on the right varies with the list of vectors.</p><p>For the application, take pairwise coprime positive integers <span class=\"m\">A+B=C</span> with <span class=\"m\">ABC</span> seven-full. We use the comparison when <span class=\"nw\"><span class=\"m\">2\\log(AB)\\ge3\\log C</span>.</span> Put <span class=\"m\">x=(A,C)</span> in <span class=\"nw\"><span class=\"m\">K=\\Q(\\zeta_3)</span>,</span> where <span class=\"m\">\\zeta_3</span> is a primitive cube root of unity. Coprimality gives <span class=\"nw\"><span class=\"m\">\\Delta_v=0</span>.</span> Set <span class=\"nw\"><span class=\"m\">c_v=\\ord_p(ABC)\\log p</span>,</span> <span class=\"m\">w_v=kc_v</span> and <span class=\"m\">d_v=(6/7)c_v</span> with <span class=\"nw\"><span class=\"m\">k=27/40</span>.</span></p><p>The three directions give the same cost <span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span> and <span class=\"nw\"><span class=\"m\">\\Psi_v=c_vJ</span>,</span> where <span class=\"m\">J</span> is the integral per unit of <span class=\"nw\"><span class=\"m\">c_v</span>.</span> Thus the left side is <span class=\"m\">q\\log(ABC)</span> with <span class=\"nw\"><span class=\"m\">q=J-k\\delta</span>.</span> Proposition 4.5 shows that the right side is strictly smaller than <span class=\"nw\"><span class=\"m\">\\log C</span>.</span> For <span class=\"nw\"><span class=\"m\">2\\log(AB)&lt;3\\log C</span>,</span> the estimate <span class=\"m\">q&lt;3/8</span> alone gives <span class=\"nw\"><span class=\"m\">q\\log(ABC)&lt;(15/16)\\log C</span>.</span></p>"
     }
    ],
    "heading": "How to read the inequality",
    "lean": [
     {
      "name": "Bound",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L121-L124",
      "file": "Spectral.lean",
      "lines": [
       121,
       124
      ],
      "statement": "def Bound : Prop :=\n  ∑ᶠ v, v.place.weight *\n    ((s.flag v).psi s.band + 2 * s.band.width * s.δ v - (s.flag v).w * s.S v) ≤\n  s.band.width * (s.j + 2 * s.band.len + 4 * theta s.band)",
      "project": "OpenAI"
     },
     {
      "name": "SpectralInequality",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L129-L131",
      "file": "Spectral.lean",
      "lines": [
       129,
       131
      ],
      "statement": "def SpectralInequality : Prop :=\n  ∀ {K : Type} [Field K] [NumberField K] [IsGalois ℚ K] [IsTotallyComplex K]\n    (s : Input K), s.Bound",
      "project": "OpenAI"
     },
     {
      "name": "inequality",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31",
      "file": "Inequality.lean",
      "lines": [
       21,
       31
      ],
      "statement": "public theorem inequality : SpectralInequality := by\n  intro K _ _ _ _ s\n  have := Cone.costs\n  have := bose\n  have := univBose\n  have := profiles\n  have := Degree.penaltyTheory\n  obtain ⟨P⟩ := WindowPrice.from_inputs Gauss.existence WindowPrice.sensorFormula K\n  have := Jets.jets K\n  have h := SpectralBound.source P s (NeutralSubstitution.rule PrimeEstimate.result P s)\n  exact SpectralBound.bound PrimeEstimate.result h (Calibration.calibrate s P)",
      "project": "OpenAI"
     }
    ]
   },
   "band": {
    "ti": "Places, degrees and interval width",
    "st": "<p>Use natural logarithms and write <span class=\"nw\"><span class=\"m\">[u,v]=u_1v_2-u_2v_1</span>.</span></p><p>Let <span class=\"m\">K/\\Q</span> be a totally complex Galois number field with ring of integers <span class=\"nw\"><span class=\"m\">\\mathcal O_K</span>.</span> For every finite place <span class=\"m\">v</span> over <span class=\"nw\"><span class=\"m\">p</span>,</span> fix an embedding <span class=\"m\">K\\hookrightarrow\\overline{\\Q}_p</span> inducing <span class=\"nw\"><span class=\"m\">v</span>.</span> Use</p><div class=\"dm\">|p|_v=p^{-1},\\qquad n_v=\\frac{[K_v:\\Q_p]}{[K:\\Q]} .</div><p>In particular <span class=\"nw\"><span class=\"m\">\\sum_{v\\mid p}n_v=1</span>,</span> since <span class=\"m\">K\\otimes_\\Q\\Q_p\\simeq\\prod_{v\\mid p}K_v</span> as <span class=\"m\">\\Q_p</span>-algebras. All sums indexed by <span class=\"m\">v</span> below run over finite places. For an interval <span class=\"m\">I=[a,b)</span> with <span class=\"nw\"><span class=\"m\">0&lt;a&lt;b</span>,</span> put <span class=\"nw\"><span class=\"m\">R=b/a</span>,</span> <span class=\"m\">W=1/a-1/b</span> and</p><div class=\"dm\">\\theta_I=\\frac12\\left(\\frac{R\\log R}{R-1}-\\log(R-1)-\\gamma-\\log(2\\pi)\\right),</div><p>where <span class=\"nw\"><span class=\"m\">\\gamma=\\lim_{j\\to\\infty}(\\sum_{i=1}^j1/i-\\log j)</span>.</span></p><p>A finite place <span class=\"m\">v</span> is a choice of <span class=\"m\">p</span>-adic absolute value on <span class=\"m\">K</span> extending the given one on <span class=\"nw\"><span class=\"m\">\\Q</span>,</span> and <span class=\"m\">K_v</span> is its completion. The weight <span class=\"m\">n_v</span> ensures that a rational contribution is counted once above <span class=\"nw\"><span class=\"m\">p</span>.</span> In the application <span class=\"nw\"><span class=\"m\">I=[1,2)</span>,</span> so <span class=\"nw\"><span class=\"m\">R=2</span>,</span> <span class=\"m\">W=1/2</span> and <span class=\"nw\"><span class=\"m\">2\\theta_I=2\\log 2-\\gamma-\\log(2\\pi)</span>.</span> The width <span class=\"m\">W</span> sets the threshold in the stability condition below.</p>",
    "pf": [
     {
      "html": "<p>A rational prime can give several absolute values on the number field. For a quantity <span class=\"m\">s_p</span> depending only on the rational prime, the weighted sum is <span class=\"nw\"><span class=\"m\">\\sum_{v\\mid p}n_vs_p=s_p</span>.</span> Hence the multiplicity of a prime is counted exactly once. The endpoint ratio <span class=\"m\">R</span> and <span class=\"m\">\\theta_I</span> give the additive correction on the right of Theorem 3.4.</p>"
     }
    ],
    "heading": "Why these weights occur",
    "lean": [
     {
      "name": "len",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Band.lean#L48-L48",
      "file": "Band.lean",
      "lines": [
       48,
       48
      ],
      "statement": "def len : ℝ := Real.log (I.hi / I.lo)",
      "project": "OpenAI"
     },
     {
      "name": "width",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Band.lean#L59-L59",
      "file": "Band.lean",
      "lines": [
       59,
       59
      ],
      "statement": "def width : ℝ := 1 / I.lo - 1 / I.hi",
      "project": "OpenAI"
     },
     {
      "name": "theta",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L81-L84",
      "file": "Spectral.lean",
      "lines": [
       81,
       84
      ],
      "statement": "def theta (band : Band) : ℝ :=\n  let q := band.hi / band.lo\n  (1 - eulerMascheroniConstant + q / (q - 1) * log q - log (q - 1)) / 2 -\n    log (2 * π * exp 1) / 2",
      "project": "OpenAI"
     }
    ]
   },
   "metric": {
    "ti": "The Hermitian matrices and local terms",
    "st": "<p>Use the <a class=\"r\" href=\"#p=band\" data-n=\"band\">field and interval</a> and <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">local data</a> of §3. The direction is <span class=\"nw\"><span class=\"m\">\\alpha_v</span>,</span> its weight is <span class=\"nw\"><span class=\"m\">w_v</span>,</span> and <span class=\"m\">c_v,d_v</span> bound the slope and its jet values in logarithmic units. The variable <span class=\"m\">u</span> in the integral is real, while each <span class=\"m\">u_\\nu</span> is a vector.</p><p>Choose an integer <span class=\"m\">m\\ge0</span> and vectors <span class=\"m\">u_1,\\ldots,u_{m+2}</span> in <span class=\"nw\"><span class=\"m\">\\mathcal O_K^2</span>.</span> The last two must be zero. For each <span class=\"m\">\\tau\\in\\operatorname{Gal}(K/\\Q)</span> at least one of the vectors must be <span class=\"nw\"><span class=\"m\">\\tau x</span>.</span> Different automorphisms may use the same index. For a complex embedding <span class=\"m\">\\sigma</span> of <span class=\"nw\"><span class=\"m\">K</span>,</span> let <span class=\"m\">M_\\sigma</span> be the Hermitian matrix with entries</p><div class=\"dm\">(M_\\sigma)_{ij}=\\mathbf{1}_{i=j}+ \\sum_{\\nu=1}^{m+2}\\overline{\\sigma(u_{\\nu,i})}\\,\\sigma(u_{\\nu,j}) \\qquad(1\\le i,j\\le2).</div><p>The identity term makes <span class=\"m\">M_\\sigma</span> positive definite. Write <span class=\"m\">\\langle\\,\\cdot\\,\\rangle_\\sigma</span> for the arithmetic mean over all <span class=\"m\">[K:\\Q]</span> embeddings into <span class=\"nw\"><span class=\"m\">\\C</span>,</span> and regard <span class=\"m\">\\alpha_v</span> as a column vector. Put</p><div class=\"dm\">\\begin{aligned} h&amp;=\\left\\langle \\tfrac12\\log\\det M_\\sigma\\right\\rangle_\\sigma,\\\\ S_v&amp;=\\left\\langle\\tfrac14\\log\\det M_\\sigma+ \\tfrac12\\log(\\alpha_v^{\\tr} M_\\sigma^{-1}\\alpha_v) \\right\\rangle_\\sigma,\\\\ \\Delta_v&amp;=-\\log\\max(\\abs{x_1}_v,\\abs{x_2}_v),\\\\ \\Psi_v&amp;=\\int_a^b\\min\\{w_v,\\,2c_v/u-w_v,\\,d_v/u\\}\\,\\frac{\\dd u}{u}. \\end{aligned}</div><p>Both arguments of the logarithms in <span class=\"m\">S_v</span> are positive. The quantity <span class=\"m\">\\Delta_v</span> is nonnegative by integrality and vanishes at almost all places because at least one coordinate of <span class=\"m\">x</span> is nonzero.</p>",
    "pf": [
     {
      "html": "<p>The determinant of <span class=\"m\">M_\\sigma</span> gives the height <span class=\"m\">h</span> after taking half the logarithm and averaging over embeddings. The inverse matrix measures the length of the chosen direction. The determinant term in <span class=\"m\">S_v</span> normalizes that length so that scaling the matrix by a positive constant leaves <span class=\"m\">S_v</span> unchanged.</p><p>The term <span class=\"m\">\\Delta_v</span> is zero when one coordinate is a unit. The integral <span class=\"m\">\\Psi_v</span> uses the smaller of three limits at each <span class=\"nw\"><span class=\"m\">u</span>.</span> The last limit <span class=\"m\">d_v/u</span> is justified by the bound on every jet in Definition 3.3. Theorem 3.4 adds these local terms and compares them with <span class=\"nw\"><span class=\"m\">h</span>.</span></p>"
     }
    ],
    "heading": "What the four terms measure",
    "lean": [
     {
      "name": "Input",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L88-L100",
      "file": "Spectral.lean",
      "lines": [
       88,
       100
      ],
      "statement": "structure Input (K : Type) [Field K] [NumberField K] where\n  band : Band\n  x : Fin 2 → 𝓞 K\n  x_ne_zero : x ≠ 0\n  flag : FinPlace K → Flag\n  fits : ∀ v, (flag v).Fits v (fun i ↦ x i)\n  stable : Stable band flag\n  finite : {v | ¬ (flag v).Null}.Finite\n  m : ℕ\n  L : Matrix (Fin m ⊕ Fin 2) (Fin 2) (𝓞 K)\n  slot : Gal(K/ℚ) → Fin m ⊕ Fin 2\n  slot_eq : ∀ τ i, L (slot τ) i = τ (x i : K)\n  Ldummy : ∀ i j, L (.inr i) j = 0",
      "project": "OpenAI"
     },
     {
      "name": "Xi",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L108-L110",
      "file": "Spectral.lean",
      "lines": [
       108,
       110
      ],
      "statement": "def Xi (σ : K →+* ℂ) : Matrix (Fin 2) (Fin 2) ℂ :=\n  let T := s.L.map fun x ↦ σ x\n  1 + Tᴴ * T",
      "project": "OpenAI"
     },
     {
      "name": "psi",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L59-L61",
      "file": "Spectral.lean",
      "lines": [
       59,
       61
      ],
      "statement": "def psi (band : Band) : ℝ :=\n  ∫ u in band, min F.w (min (2 * F.c / u - F.w) (F.d / u))\n    ∂(volume.map exp)",
      "project": "OpenAI"
     },
     {
      "name": "fee",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L64-L66",
      "file": "Spectral.lean",
      "lines": [
       64,
       66
      ],
      "statement": "def fee (M : Matrix (Fin 2) (Fin 2) ℂ) : ℝ :=\n  let a : Fin 2 → ℂ := fun i ↦ F.α i\n  log ‖M.det‖ / 4 + log ‖(a ᵥ* M⁻¹) ⬝ᵥ a‖ / 2",
      "project": "OpenAI"
     }
    ]
   },
   "directions": {
    "ti": "Admissibility and stability",
    "st": "<p>At a <a class=\"r\" href=\"#p=band\" data-n=\"band\">finite place</a> above <span class=\"nw\"><span class=\"m\">p</span>,</span> write <span class=\"nw\"><span class=\"m\">[u,v]=u_1v_2-u_2v_1</span>.</span> In this definition <span class=\"m\">x</span> is a vector, and <span class=\"m\">z</span> ranges over test vectors. Neither letter stands for a base in Fermat’s equation.</p><p>Let <span class=\"m\">x\\in\\mathcal O_K^2</span> be nonzero. At every finite place <span class=\"m\">v\\mid p</span> choose vectors <span class=\"m\">\\alpha_v,\\beta_v\\in\\Z^2</span> with <span class=\"m\">[\\alpha_v,\\beta_v]=1</span> and real numbers <span class=\"m\">w_v,c_v,d_v</span> satisfying</p><div class=\"dm\">w_v\\ge0,\\qquad c_v\\ge0,\\qquad d_v\\le c_v .</div><p>Require <span class=\"m\">w_v=c_v=d_v=0</span> outside a finite set. The data are <em>admissible at <span class=\"m\">x</span></em> if <span class=\"m\">[x,\\beta_v]\\ne0</span> at every finite place and the slope <span class=\"nw\"><span class=\"m\">t_v=[\\alpha_v,x]/[x,\\beta_v]</span>,</span> in the chosen embedding, satisfies</p><div class=\"dm\">\\abs{t_v}_p\\le e^{-c_v},\\qquad \\abs{D(t_v)}_p\\le e^{-d_v}\\quad\\text{for every jet }D\\text{ at }p .</div><p>These are precisely the two bounds of Definition <a class=\"r\" href=\"#p=jet\" data-n=\"jet\">3.1</a> with exponents <span class=\"m\">c_v/\\log p</span> and <span class=\"nw\"><span class=\"m\">d_v/\\log p</span>,</span> since <span class=\"nw\"><span class=\"m\">p^{-c_v/\\log p}=e^{-c_v}</span>.</span> They are required even when all three parameters vanish. The data are <em>stable for <span class=\"m\">I</span></em> if there is a number <span class=\"m\">\\rho&gt;W</span> such that, for every <span class=\"nw\"><span class=\"m\">0\\ne z\\in K^2</span>,</span></p><div class=\"dm\">\\sum_v n_v\\frac{w_v}{2}\\varepsilon_v(z)\\ge\\rho,\\qquad \\varepsilon_v(z)= \\begin{cases}-1 &amp;[\\alpha_v,z]=0,\\\\ 1 &amp;[\\alpha_v,z]\\ne0.\\end{cases}</div>",
    "pf": [
     {
      "html": "<p>Write <span class=\"nw\"><span class=\"m\">x=s\\alpha_v+t\\beta_v</span>.</span> The determinant condition gives <span class=\"m\">[x,\\beta_v]=s</span> and <span class=\"nw\"><span class=\"m\">[\\alpha_v,x]=t</span>.</span> The slope <span class=\"m\">t_v=t/s</span> measures deviation from the first direction. Admissibility requires a nonzero denominator and two estimates, one on the slope itself and one on its value under every <a class=\"r\" href=\"#p=jet\" data-n=\"jet\">jet</a>. If <span class=\"m\">p=2</span> and <span class=\"nw\"><span class=\"m\">t_v=128/37</span>,</span> the exponents are <span class=\"m\">7</span> and <span class=\"nw\"><span class=\"m\">6</span>.</span></p><p>For stability, fix a line through the origin with nonzero vector <span class=\"nw\"><span class=\"m\">z</span>.</span> Every direction on that line contributes negatively and every other direction contributes positively. The signed sum must exceed <span class=\"m\">W</span> by a margin independent of the line. This second test uses the weights <span class=\"nw\"><span class=\"m\">w_v</span>.</span> It gives no estimate on jets.</p>"
     }
    ],
    "heading": "Two different tests",
    "lean": [
     {
      "name": "Flag",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L23-L31",
      "file": "Spectral.lean",
      "lines": [
       23,
       31
      ],
      "statement": "structure Flag where\n  mat : Matrix (Fin 2) (Fin 2) ℤ\n  det : mat.det = 1\n  w : ℝ\n  c : ℝ\n  d : ℝ\n  w_nonneg : 0 ≤ w\n  c_nonneg : 0 ≤ c\n  d_le : d ≤ c",
      "project": "OpenAI"
     },
     {
      "name": "Fits",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L53-L55",
      "file": "Spectral.lean",
      "lines": [
       53,
       55
      ],
      "statement": "def Fits (v : FinPlace K) (z : Fin 2 → K) : Prop :=\n  F.pivot z ≠ 0 ∧ JBound (v.embedding (F.slope z))\n    (F.c / log v.resPrime.val) (F.d / log v.resPrime.val)",
      "project": "OpenAI"
     },
     {
      "name": "Stable",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L72-L75",
      "file": "Spectral.lean",
      "lines": [
       72,
       75
      ],
      "statement": "def Stable (band : Band) (flag : FinPlace K → Flag) : Prop :=\n  ∃ ρ > band.width, ∀ z : Fin 2 → K, z ≠ 0 →\n    ρ ≤ ∑ᶠ v, v.place.weight *\n        (if (flag v).cross z = 0 then -(flag v).w/2 else (flag v).w/2)",
      "project": "OpenAI"
     }
    ]
   },
   "jet": {
    "ti": "Approximate derivations at a prime",
    "st": "<p>Fix a rational prime <span class=\"nw\"><span class=\"m\">p</span>.</span> Use the absolute value <span class=\"m\">\\abs p_p=p^{-1}</span> on <span class=\"m\">\\overline{\\Q}_p</span> and on its completion <span class=\"nw\"><span class=\"m\">\\C_p</span>.</span></p><p>A <em>jet</em> at <span class=\"m\">p</span> is a function <span class=\"m\">D:\\overline{\\Q}_p\\longrightarrow\\C_p</span> satisfying, for all <span class=\"nw\"><span class=\"m\">s,t</span>,</span></p><div class=\"dm\">\\begin{aligned} \\abs{D(s+t)-D(s)-D(t)}_p&amp;\\le\\max(\\abs{s}_p,\\abs{t}_p),\\\\ \\abs{D(st)-sD(t)-tD(s)}_p&amp;\\le\\abs{s}_p\\abs{t}_p . \\end{aligned}</div><p>We say that <span class=\"m\">t</span> satisfies the local bounds <span class=\"m\">(a,b)\\in\\R^2</span> if <span class=\"m\">\\abs t_p\\le p^{-a}</span> and <span class=\"m\">\\abs{D(t)}_p\\le p^{-b}</span> for every jet <span class=\"m\">D</span> at <span class=\"nw\"><span class=\"m\">p</span>.</span></p>",
    "pf": [
     {
      "html": "<p>A jet obeys the sum and product rules up to the two errors displayed above. The zero map is one jet, but checking only that map would give no information about the others. The second exponent has to work simultaneously for every such <span class=\"nw\"><span class=\"m\">D</span>.</span></p><p>Take the slope <span class=\"m\">128/37</span> at <span class=\"nw\"><span class=\"m\">2</span>.</span> Its denominator is odd. The ordinary bound has exponent <span class=\"nw\"><span class=\"m\">7</span>.</span> Lemma 3.2 proves that the second exponent can be taken to be <span class=\"m\">6</span> because every jet satisfies <span class=\"nw\"><span class=\"m\">|D(128/37)|_2\\le2^{-6}</span>.</span></p><p>Definition 3.3 records these two exponents as <span class=\"m\">c_v=7\\log 2</span> and <span class=\"nw\"><span class=\"m\">d_v=6\\log 2</span>.</span> The term <span class=\"m\">d_v/u</span> in the integral of Theorem 3.4 then uses the second number. At each prime dividing a seven-full product <span class=\"nw\"><span class=\"m\">ABC</span>,</span> the ratio <span class=\"m\">d_v/c_v=6/7</span> controls the middle part of that integral.</p>"
     }
    ],
    "heading": "Why every jet matters",
    "lean": [
     {
      "name": "Jet",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean#L15-L18",
      "file": "Jets.lean",
      "lines": [
       15,
       18
      ],
      "statement": "structure Jet where\n  D : PadicAlgCl p → ℂ_[p]\n  add (x y : PadicAlgCl p) : ‖D (x + y) - D x - D y‖ ≤ max ‖x‖ ‖y‖\n  mul (x y : PadicAlgCl p) : ‖D (x * y) - x * D y - y * D x‖ ≤ ‖x‖ * ‖y‖",
      "project": "OpenAI"
     },
     {
      "name": "JBound",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean#L29-L31",
      "file": "Jets.lean",
      "lines": [
       29,
       31
      ],
      "statement": "structure JBound (x : PadicAlgCl p) (c d : ℝ) : Prop where\n  val : VBound p x c\n  der (j : Jet p) : VBound p (j.D x) d",
      "project": "OpenAI"
     }
    ]
   },
   "jetloss": {
    "ti": "Losing at most one power of a prime",
    "st": "<p>Write <span class=\"m\">\\ord_p(a)</span> for the exponent of <span class=\"m\">p</span> in <span class=\"nw\"><span class=\"m\">a</span>.</span> The quantifier over jets is the one in <a class=\"r\" href=\"#p=jet\" data-n=\"jet\">Definition 3.1</a>.</p><p>Let <span class=\"m\">a,b</span> be nonzero rational integers with <span class=\"m\">p\\nmid b</span> and put <span class=\"nw\"><span class=\"m\">m=\\ord_p(a)</span>.</span> Then <span class=\"nw\"><span class=\"m\">\\abs{a/b}_p=p^{-m}</span>.</span> Every jet at <span class=\"m\">p</span> satisfies</p><div class=\"dm\">\\abs{D(a/b)}_p\\le \\begin{cases}1&amp;m=0,\\\\ p^{1-m}&amp;m\\ge1.\\end{cases}</div><p>In particular <span class=\"m\">a/b</span> satisfies the local bounds <span class=\"m\">(m,6m/7)</span> if <span class=\"m\">m=0</span> or <span class=\"nw\"><span class=\"m\">m\\ge7</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The addition inequality at zero gives <span class=\"nw\"><span class=\"m\">D(0)=0</span>.</span> The product inequality at <span class=\"m\">1</span> gives <span class=\"nw\"><span class=\"m\">\\abs{D(1)}_p\\le1</span>.</span> Repeated addition and then addition of opposite integers show that <span class=\"m\">\\abs{D(h)}_p\\le1</span> for every <span class=\"nw\"><span class=\"m\">h\\in\\Z</span>.</span> For <span class=\"m\">m\\ge1</span> induction gives <span class=\"nw\"><span class=\"m\">\\abs{D(p^m)}_p\\le p^{1-m}</span>.</span> Indeed the error in the product rule for <span class=\"m\">p\\cdot p^m</span> is at most <span class=\"nw\"><span class=\"m\">p^{-m-1}</span>,</span> and the two main terms have absolute value at most <span class=\"nw\"><span class=\"m\">p^{-m}</span>.</span> Writing <span class=\"m\">a=p^m h</span> gives the same bound for <span class=\"nw\"><span class=\"m\">D(a)</span>.</span> Finally apply the product inequality to <span class=\"nw\"><span class=\"m\">b\\cdot(a/b)</span>.</span> Since <span class=\"nw\"><span class=\"m\">\\abs b_p=1</span>,</span></p><div class=\"dm\">\\abs{D(a/b)}_p\\le\\max\\{\\abs{D(a)}_p,p^{-m}\\}.</div><p>For <span class=\"m\">m\\ge7</span> we have <span class=\"nw\"><span class=\"m\">m-1\\ge6m/7</span>.</span></p><p>With <span class=\"nw\"><span class=\"m\">a=128</span>,</span> <span class=\"m\">b=37</span> and <span class=\"nw\"><span class=\"m\">p=2</span>,</span> the <a class=\"r\" href=\"#p=jet\" data-n=\"jet\">two local exponents</a> are <span class=\"m\">7</span> and <span class=\"nw\"><span class=\"m\">6</span>.</span> With <span class=\"nw\"><span class=\"m\">a=91</span>,</span> <span class=\"m\">b=37</span> and <span class=\"nw\"><span class=\"m\">p=7</span>,</span> this lemma gives exponents <span class=\"m\">1</span> and <span class=\"nw\"><span class=\"m\">0</span>.</span> The latter estimate alone cannot justify a positive bound for the jet exponent.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "JExact.natCast",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets/Cast.lean#L29-L38",
      "file": "Cast.lean",
      "lines": [
       29,
       38
      ],
      "statement": "theorem JExact.natCast {n : ℕ} (hn : n ≠ 0) :\n    JExact (n : PadicAlgCl p) (padicValNat p n) (padicValNat p n - 1 : ℝ) := by\n  refine ⟨VExact.natCast hn, ?_⟩\n  generalize hm : padicValNat p n = m\n  obtain ⟨k,hk⟩ : p^m ∣ n := hm ▸ pow_padicValNat_dvd\n  rw [hk, Nat.cast_mul, Nat.cast_pow]\n  have h := (self (p:=p)).pow_loss m\n  have h' := h.bound.mul_loss ((JBound.natCast k).mono le_rfl (by norm_num))\n  rw [mul_one, add_zero] at h'\n  exact h'.der",
      "project": "OpenAI"
     },
     {
      "name": "JBound.div_loss",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets/Algebra.lean#L231-L233",
      "file": "Algebra.lean",
      "lines": [
       231,
       233
      ],
      "statement": "theorem JBound.div_loss (hx : JBound x a (a-d)) (hy : JExact y b (b-d)) :\n    JBound (x/y) (a-b) (a-b-d) :=\n  (hx.div hy).mono le_rfl (le_min (by linarith) (by linarith))",
      "project": "OpenAI"
     },
     {
      "name": "FermatGap.Direct.two_layers",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "ramified": {
    "ti": "Orders at the ramified prime",
    "st": "<p>Let <span class=\"nw\"><span class=\"m\">\\mathcal E=\\Z[\\omega]</span>,</span> with <span class=\"m\">\\omega</span> a primitive cube root of unity, and <span class=\"nw\"><span class=\"m\">\\lambda=\\omega-1</span>.</span> Suppose that <span class=\"m\">\\epsilon</span> is a unit and</p><div class=\"dm\">a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1.</div><p>Put <span class=\"nw\"><span class=\"m\">m=\\ord_\\lambda(c)</span>.</span> Then <span class=\"m\">m\\ge2</span> and the factors <span class=\"m\">P_i=a+\\omega^i b</span> have orders <span class=\"m\">3m-2,1,1</span> in a suitable order.</p>",
    "pf": [
     {
      "html": "<p>For <span class=\"m\">t\\in\\mathcal E</span> prime to <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> write <span class=\"m\">t=s+\\lambda d</span> with <span class=\"nw\"><span class=\"m\">s=\\pm1</span>.</span> As <span class=\"nw\"><span class=\"m\">3=-\\omega^2\\lambda^2</span>,</span></p><div class=\"dm\">t^3\\equiv s+\\lambda^3(d^3-\\omega^2d)\\equiv s\\pmod{\\lambda^4}.</div><p>The second congruence follows by reducing <span class=\"m\">d</span> modulo <span class=\"nw\"><span class=\"m\">\\lambda</span>.</span> The two signs for <span class=\"m\">a^3</span> and <span class=\"m\">b^3</span> must cancel modulo <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> so <span class=\"nw\"><span class=\"m\">\\lambda^4\\mid c^3</span>.</span> Consequently <span class=\"nw\"><span class=\"m\">m\\ge2</span>.</span> Put <span class=\"m\">P_i=a+\\omega^i b</span> for <span class=\"nw\"><span class=\"m\">i=0,1,2</span>.</span> Every <span class=\"m\">P_i</span> is divisible by <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> and their product is <span class=\"nw\"><span class=\"m\">\\epsilon c^3</span>.</span> For <span class=\"m\">i\\ne j</span> the difference <span class=\"m\">P_i-P_j</span> has order exactly one at <span class=\"nw\"><span class=\"m\">\\lambda</span>.</span> It follows that exactly one factor has order greater than one. Replacing <span class=\"m\">b</span> by <span class=\"m\">\\omega^i b</span> if necessary, take it to be <span class=\"nw\"><span class=\"m\">P_0</span>.</span> The orders of the three factors are then <span class=\"nw\"><span class=\"m\">3m-2,1,1</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "lambda_sq_dvd_c",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L279-L290",
      "file": "Three.lean",
      "lines": [
       279,
       290
      ],
      "statement": "lemma lambda_sq_dvd_c : λ ^ 2 ∣ S'.c := by\n  have hm := S'.multiplicity_lambda_c_finite\n  have := lambda_pow_four_dvd_c_cube S'\n  rw [pow_dvd_iff_le_emultiplicity, emultiplicity_pow hζ.zeta_sub_one_prime',\n    hm.emultiplicity_eq_multiplicity] at this\n  norm_cast at this\n  exact (FiniteMultiplicity.pow_dvd_iff_le_multiplicity hm).mpr (by lia)\n\n/-- Given `S' : Solution'`, we have that `2 ≤ S'.multiplicity`. -/\nlemma Solution'.two_le_multiplicity : 2 ≤ S'.multiplicity := by\n  simpa [Solution'.multiplicity] using\n    S'.multiplicity_lambda_c_finite.le_multiplicity_of_pow_dvd (lambda_sq_dvd_c S')",
      "project": "Mathlib"
     },
     {
      "name": "exists_Solution_of_Solution'",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L360-L373",
      "file": "Three.lean",
      "lines": [
       360,
       373
      ],
      "statement": "lemma exists_Solution_of_Solution' : ∃ (S₁ : Solution hζ), S₁.multiplicity = S'.multiplicity := by\n  obtain ⟨a, b, H, coprime, ha, hb, hab⟩ := ex_cube_add_cube_eq_and_isCoprime_and_not_dvd_and_dvd S'\n  exact ⟨\n  { a := a\n    b := b\n    c := S'.c\n    u := S'.u\n    ha := ha\n    hb := hb\n    hc := S'.hc\n    coprime := coprime\n    hcdvd := S'.hcdvd\n    H := H\n    hab := hab }, rfl⟩",
      "project": "Mathlib"
     }
    ]
   },
   "factor": {
    "ti": "Extracting cubes from the factors",
    "st": "<p>Under the <a class=\"r\" href=\"#p=ramified\" data-n=\"ramified\">conditions of the first step</a>, rotate <span class=\"m\">b</span> so that <span class=\"m\">P_0</span> has order <span class=\"nw\"><span class=\"m\">3m-2</span>.</span> There are units <span class=\"m\">u,v</span> and pairwise coprime nonzero <span class=\"m\">X,Y,Z</span> prime to <span class=\"m\">\\lambda</span> for which</p><div class=\"dm\">Y^3+uZ^3=v(\\lambda^{m-1}X)^3.</div>",
    "pf": [
     {
      "html": "<p>Each difference <span class=\"m\">P_i-P_j</span> with <span class=\"m\">i\\ne j</span> is a unit times <span class=\"nw\"><span class=\"m\">\\lambda b</span>.</span> A prime not associated to <span class=\"m\">\\lambda</span> dividing two factors would therefore divide <span class=\"m\">b</span> and hence <span class=\"nw\"><span class=\"m\">a</span>.</span> Unique factorization therefore gives units <span class=\"m\">u_1,u_2,u_3</span> and nonzero pairwise coprime <span class=\"nw\"><span class=\"m\">X,Y,Z\\in\\mathcal E</span>,</span> all prime to <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> such that</p><div class=\"dm\">P_0=u_1\\lambda^{3m-2}X^3,\\qquad P_1=u_2\\lambda Y^3,\\qquad P_2=u_3\\lambda Z^3 .</div><p>The relation <span class=\"nw\"><span class=\"m\">P_0+\\omega P_1+\\omega^2P_2=0</span>,</span> divided by <span class=\"nw\"><span class=\"m\">\\omega u_2\\lambda</span>,</span> becomes</p><div class=\"dm\">Y^3+uZ^3=v(\\lambda^{m-1}X)^3,\\qquad u=\\omega u_3/u_2,\\quad v=-\\omega^2 u_1/u_2.</div>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "x_spec",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L496-L497",
      "file": "Three.lean",
      "lines": [
       496,
       497
      ],
      "statement": "lemma x_spec : S.a + S.b = λ ^ (3 * S.multiplicity - 2) * S.x :=\n  (lambda_pow_dvd_a_add_b S).choose_spec",
      "project": "Mathlib"
     },
     {
      "name": "exists_cube_associated",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L567-L579",
      "file": "Three.lean",
      "lines": [
       567,
       579
      ],
      "statement": "lemma exists_cube_associated :\n    (∃ X, Associated (X ^ 3) S.x) ∧ (∃ Y, Associated (Y ^ 3) S.y) ∧\n      ∃ Z, Associated (Z ^ 3) S.z := by\n  have h₁ := S.isCoprime_x_z.mul_left S.isCoprime_y_z\n  have h₂ : Associated (S.w ^ 3) (S.x * S.y * S.z) :=\n    ⟨S.u, by rw [x_mul_y_mul_z_eq_u_mul_w_cube S, mul_comm]⟩\n  obtain ⟨T, h₃⟩ := exists_associated_pow_of_associated_pow_mul h₁ h₂\n  exact ⟨exists_associated_pow_of_associated_pow_mul S.isCoprime_x_y h₃,\n    exists_associated_pow_of_associated_pow_mul S.isCoprime_x_y.symm (mul_comm _ S.x ▸ h₃),\n    exists_associated_pow_of_associated_pow_mul h₁.symm (mul_comm _ S.z ▸ h₂)⟩\n\n/-- Given `S : Solution`, we let `S.u₁` and `S.X` be any elements such that\n`S.X ^ 3 * S.u₁ = S.x` -/",
      "project": "Mathlib"
     }
    ]
   },
   "decrease": {
    "ti": "Lowering the multiplicity by one",
    "st": "<p>In the <a class=\"r\" href=\"#p=factor\" data-n=\"factor\">factored equation</a> <span class=\"nw\"><span class=\"m\">Y^3+uZ^3=v(\\lambda^{m-1}X)^3</span>,</span> the unit <span class=\"m\">u</span> equals <span class=\"nw\"><span class=\"m\">\\pm1</span>.</span> A solution of multiplicity <span class=\"m\">m</span> therefore gives one of multiplicity <span class=\"nw\"><span class=\"m\">m-1</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Since <span class=\"nw\"><span class=\"m\">m\\ge2</span>,</span> reduction modulo <span class=\"m\">\\lambda^2</span> shows that <span class=\"nw\"><span class=\"m\">u\\equiv\\pm1\\pmod{\\lambda^2}</span>,</span> using again the congruence for cubes. Among the six units only <span class=\"m\">1</span> and <span class=\"m\">-1</span> have this property, since <span class=\"m\">\\omega-1</span> and <span class=\"m\">\\omega^2-1</span> have order one. Thus <span class=\"nw\"><span class=\"m\">uZ^3=(uZ)^3</span>.</span> The triple <span class=\"m\">(Y,uZ,\\lambda^{m-1}X)</span> satisfies <a class=\"r\" href=\"#p=ramified\" data-n=\"ramified\">(6.1)</a> with unit <span class=\"m\">v</span> and multiplicity <span class=\"nw\"><span class=\"m\">m-1\\ge1</span>.</span> This contradicts minimality.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "formula2",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L637-L654",
      "file": "Three.lean",
      "lines": [
       637,
       654
      ],
      "statement": "lemma formula2 :\n    S.Y ^ 3 + S.u₄ * S.Z ^ 3 = S.u₅ * (λ ^ (S.multiplicity - 1) * S.X) ^ 3 := by\n  rw [u₅_def, neg_mul, neg_mul, Units.val_neg, neg_mul, eq_neg_iff_add_eq_zero, add_assoc,\n    add_comm (S.u₄ * S.Z ^ 3), ← add_assoc, add_comm (S.Y ^ 3)]\n  apply mul_right_cancel₀ <| mul_ne_zero\n    (mul_ne_zero hζ.zeta_sub_one_prime'.ne_zero S.u₂.isUnit.ne_zero) (Units.isUnit η).ne_zero\n  simp only [zero_mul, add_mul]\n  rw [← formula1 S]\n  congrm ?_ + ?_ + ?_\n  · have : (S.multiplicity-1)*3+1 = 3*S.multiplicity-2 := by have := S.two_le_multiplicity; lia\n    calc _ = S.X^3 *(S.u₂*S.u₂⁻¹)*(η^3*S.u₁)*(λ^((S.multiplicity-1)*3)*λ) := by push_cast; ring\n    _ = S.X^3*S.u₁*λ^(3*S.multiplicity-2) := by simp [hζ.toInteger_cube_eq_one, ← pow_succ, this]\n  · ring\n  · simp only [u₄_def, inv_eq_one_div, mul_div_assoc', mul_one, val_div_eq_divp, Units.val_mul,\n      IsUnit.unit_spec, divp_mul_eq_mul_divp, divp_eq_iff_mul_eq]\n    ring\n\n-- This is just a computation and the formulas are too long.",
      "project": "Mathlib"
     },
     {
      "name": "u₄_eq_one_or_neg_one",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L663-L687",
      "file": "Three.lean",
      "lines": [
       663,
       687
      ],
      "statement": "lemma u₄_eq_one_or_neg_one : S.u₄ = 1 ∨ S.u₄ = -1 := by\n  have : λ ^ 2 ∣ λ ^ 4 := ⟨λ ^ 2, by ring⟩\n  have h := S.lambda_sq_div_u₅_mul\n  apply IsCyclotomicExtension.Rat.Three.eq_one_or_neg_one_of_unit_of_congruent hζ\n  rcases h with ⟨X, hX⟩\n  rcases lambda_pow_four_dvd_cube_sub_one_or_add_one_of_lambda_not_dvd hζ S.lambda_not_dvd_Y with\n    HY | HY <;> rcases lambda_pow_four_dvd_cube_sub_one_or_add_one_of_lambda_not_dvd\n      hζ S.lambda_not_dvd_Z with HZ | HZ <;> replace HY := this.trans HY <;> replace HZ :=\n      this.trans HZ <;> rcases HY with ⟨Y, hY⟩ <;> rcases HZ with ⟨Z, hZ⟩\n  · refine ⟨-1, X - Y - S.u₄ * Z, ?_⟩\n    rw [show λ ^ 2 * (X - Y - S.u₄ * Z) = λ ^ 2 * X - λ ^ 2 * Y - S.u₄ * (λ ^ 2 * Z) by ring,\n      ← hX, ← hY, ← hZ, ← formula2]\n    ring\n  · refine ⟨1, -X + Y + S.u₄ * Z, ?_⟩\n    rw [show λ ^ 2 * (-X + Y + S.u₄ * Z) = -(λ ^ 2 * X - λ ^ 2 * Y - S.u₄ * (λ ^ 2 * Z)) by ring,\n      ← hX, ← hY, ← hZ, ← formula2]\n    ring\n  · refine ⟨1, X - Y - S.u₄ * Z, ?_⟩\n    rw [show λ ^ 2 * (X - Y - S.u₄ * Z) = λ ^ 2 * X - λ ^ 2 * Y - S.u₄ * (λ ^ 2 * Z) by ring,\n      ← hX, ← hY, ← hZ, ← formula2]\n    ring\n  · refine ⟨-1, -X + Y + S.u₄ * Z, ?_⟩\n    rw [show λ ^ 2 * (-X + Y + S.u₄ * Z) = -(λ ^ 2 * X - λ ^ 2 * Y - S.u₄ * (λ ^ 2 * Z)) by ring,\n      ← hX, ← hY, ← hZ, ← formula2]\n    ring",
      "project": "Mathlib"
     },
     {
      "name": "exists_Solution_multiplicity_lt",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L735-L738",
      "file": "Three.lean",
      "lines": [
       735,
       738
      ],
      "statement": "theorem exists_Solution_multiplicity_lt :\n    ∃ S₁ : Solution hζ, S₁.multiplicity < S.multiplicity := by\n  obtain ⟨S', hS'⟩ := exists_Solution_of_Solution' (Solution'_descent S)\n  exact ⟨S', hS' ▸ Solution'_descent_multiplicity_lt S⟩",
      "project": "Mathlib"
     }
    ]
   },
   "triangle": {
    "ti": "Primitive right triangles",
    "st": "<p>If <span class=\"m\">X^2+Y^2=W^2</span> for positive integers with <span class=\"m\">\\gcd(X,Y)=1</span> and <span class=\"m\">Y</span> even, then</p><div class=\"dm\">X=m^2-l^2,\\qquad Y=2ml,\\qquad W=m^2+l^2</div><p>with <span class=\"m\">m&gt;l&gt;0</span> coprime and of opposite parity.</p>",
    "pf": [
     {
      "html": "<p>Both <span class=\"m\">X</span> and <span class=\"m\">W</span> are odd. The positive integers</p><p><span class=\"m\">(W+X)/2</span> and <span class=\"m\">(W-X)/2</span> are coprime since their sum and difference are coprime. Their product is <span class=\"nw\"><span class=\"m\">(Y/2)^2</span>,</span> so both are squares. Writing them as <span class=\"m\">m^2</span> and <span class=\"m\">l^2</span> gives</p><div class=\"dm\">X=m^2-l^2,\\qquad Y=2ml,\\qquad W=m^2+l^2</div><p>with <span class=\"m\">m&gt;l&gt;0</span> coprime and of opposite parity.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "not_minimal",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L154-L253",
      "file": "Four.lean",
      "lines": [
       154,
       253
      ],
      "statement": "theorem not_minimal {a b c : ℤ} (h : Minimal a b c) (ha2 : a % 2 = 1) (hc : 0 < c) : False := by\n  -- Use the fact that a ^ 2, b ^ 2, c form a pythagorean triple to obtain m and n such that\n  -- a ^ 2 = m ^ 2 - n ^ 2, b ^ 2 = 2 * m * n and c = m ^ 2 + n ^ 2\n  -- first the formula:\n  have ht : PythagoreanTriple (a ^ 2) (b ^ 2) c := by\n    delta PythagoreanTriple\n    linear_combination h.1.2.2\n  -- coprime requirement:\n  have h2 : Int.gcd (a ^ 2) (b ^ 2) = 1 :=\n    Int.isCoprime_iff_gcd_eq_one.mp (coprime_of_minimal h).pow\n  -- in order to reduce the possibilities we get from the classification of pythagorean triples\n  -- it helps if we know the parity of a ^ 2 (and the sign of c):\n  have ha22 : a ^ 2 % 2 = 1 := by\n    rw [sq, Int.mul_emod, ha2]\n    decide\n  obtain ⟨m, n, ht1, ht2, ht3, ht4, ht5, ht6⟩ := ht.coprime_classification' h2 ha22 hc\n  -- Now a, n, m form a pythagorean triple and so we can obtain r and s such that\n  -- a = r ^ 2 - s ^ 2, n = 2 * r * s and m = r ^ 2 + s ^ 2\n  -- formula:\n  have htt : PythagoreanTriple a n m := by\n    delta PythagoreanTriple\n    linear_combination ht1\n  -- a and n are coprime, because a ^ 2 = m ^ 2 - n ^ 2 and m and n are coprime.\n  have h3 : Int.gcd a n = 1 := by\n    apply Int.isCoprime_iff_gcd_eq_one.mp\n    apply @IsCoprime.of_mul_left_left _ _ _ a\n    rw [← sq, ht1, (by ring : m ^ 2 - n ^ 2 = m ^ 2 + -n * n)]\n    exact (Int.isCoprime_iff_gcd_eq_one.mpr ht4).pow_left.add_mul_right_left (-n)\n  -- m is positive because b is non-zero and b ^ 2 = 2 * m * n and we already have 0 ≤ m.\n  have hb20 : b ^ 2 ≠ 0 := pow_ne_zero _ h.1.2.1\n  have h4 : 0 < m := by\n    apply lt_of_le_of_ne ht6\n    rintro rfl\n    lia\n  obtain ⟨r, s, _, htt2, htt3, htt4, htt5, htt6⟩ := htt.coprime_classification' h3 ha2 h4\n  -- Now use the fact that (b / 2) ^ 2 = m * r * s, and m, r and s are pairwise coprime to obtain\n  -- i, j and k such that m = i ^ 2, r = j ^ 2 and s = k ^ 2.\n  -- m and r * s are coprime because m = r ^ 2 + s ^ 2 and r and s are coprime.\n  have hcp : Int.gcd m (r * s) = 1 := by\n    rw [htt3]\n    exact Int.isCoprime_iff_gcd_eq_one.mp\n      (Int.isCoprime_of_sq_sum' (Int.isCoprime_iff_gcd_eq_one.mpr htt4))\n  -- b is even because b ^ 2 = 2 * m * n.\n  have hb2 : 2 ∣ b := by\n    apply @Int.Prime.dvd_pow' _ 2 _ Nat.prime_two\n    rw [ht2, mul_assoc]\n    exact dvd_mul_right 2 (m * n)\n  obtain ⟨b', hb2'⟩ := hb2\n  have hs : b' ^ 2 = m * (r * s) := by\n    apply (mul_right_inj' (by simp : (4 : ℤ) ≠ 0)).mp\n    linear_combination (-b - 2 * b') * hb2' + ht2 + 2 * m * htt2\n  have hrsz : r * s ≠ 0 := by grind\n  have h2b0 : b' ≠ 0 := by grind\n  obtain ⟨i, hi⟩ := Int.sq_of_gcd_eq_one hcp hs.symm\n  -- use m is positive to exclude m = - i ^ 2\n  have hi' : ¬m = -i ^ 2 := by\n    by_contra h1\n    have hit : -i ^ 2 ≤ 0 := neg_nonpos.mpr (sq_nonneg i)\n    rw [← h1] at hit\n    apply absurd h4 (not_lt.mpr hit)\n  replace hi : m = i ^ 2 := Or.resolve_right hi hi'\n  rw [mul_comm] at hs\n  rw [Int.gcd_comm] at hcp\n  -- obtain d such that r * s = d ^ 2\n  obtain ⟨d, hd⟩ := Int.sq_of_gcd_eq_one hcp hs.symm\n  -- (b / 2) ^ 2 and m are positive so r * s is positive\n  have hd' : ¬r * s = -d ^ 2 := by\n    by_contra h1\n    rw [h1] at hs\n    have h2 : b' ^ 2 ≤ 0 := by\n      rw [hs, (by ring : -d ^ 2 * m = -(d ^ 2 * m))]\n      exact neg_nonpos.mpr ((mul_nonneg_iff_of_pos_right h4).mpr (sq_nonneg d))\n    have h2' : 0 ≤ b' ^ 2 := by apply sq_nonneg b'\n    exact absurd (lt_of_le_of_ne h2' (Ne.symm (pow_ne_zero _ h2b0))) (not_lt.mpr h2)\n  replace hd : r * s = d ^ 2 := Or.resolve_right hd hd'\n  -- r = +/- j ^ 2\n  obtain ⟨j, hj⟩ := Int.sq_of_gcd_eq_one htt4 hd\n  have hj0 : j ≠ 0 := by grind\n  rw [mul_comm] at hd\n  rw [Int.gcd_comm] at htt4\n  -- s = +/- k ^ 2\n  obtain ⟨k, hk⟩ := Int.sq_of_gcd_eq_one htt4 hd\n  have hk0 : k ≠ 0 := by grind\n  have hj2 : r ^ 2 = j ^ 4 := by grind\n  have hk2 : s ^ 2 = k ^ 4 := by grind\n  -- from m = r ^ 2 + s ^ 2 we now get a new solution to a ^ 4 + b ^ 4 = c ^ 2:\n  have hh : i ^ 2 = j ^ 4 + k ^ 4 := by grind\n  have hn : n ≠ 0 := by grind\n  -- and it has a smaller c: from c = m ^ 2 + n ^ 2 we see that m is smaller than c, and i ^ 2 = m.\n  have hic : Int.natAbs i < Int.natAbs c := by\n    apply Int.ofNat_lt.mp\n    rw [← Int.eq_natAbs_of_nonneg (le_of_lt hc)]\n    apply lt_of_le_of_lt (Int.natAbs_le_self_sq i)\n    rw [← hi, ht3]\n    apply lt_of_le_of_lt (Int.le_self_sq m)\n    exact lt_add_of_pos_right (m ^ 2) (sq_pos_of_ne_zero hn)\n  have hic' : Int.natAbs c ≤ Int.natAbs i := by\n    apply h.2 j k i\n    exact ⟨hj0, hk0, hh.symm⟩\n  apply absurd (not_le_of_gt hic) (not_not.mpr hic')",
      "project": "Mathlib"
     }
    ]
   },
   "mod25": {
    "ti": "Signs and residues modulo 25",
    "st": "<p>If a nonzero signed solution exists, then one exists with pairwise coprime bases, with <span class=\"m\">x,y</span> odd and <span class=\"m\">z</span> even, and with exactly one base divisible by <span class=\"nw\"><span class=\"m\">5</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Move signs to obtain a sum of positive fifth powers. <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">Primitive reduction</a> makes the bases pairwise coprime. Exactly one is even. Permute the terms in <span class=\"m\">x^5+y^5+(-z)^5=0</span> and change signs to place that even base on the right. We now allow negative integers.</p><p>Since <span class=\"nw\"><span class=\"m\">(u+5k)^5\\equiv u^5\\pmod{25}</span>,</span> the fifth powers of units modulo <span class=\"m\">25</span> are precisely <span class=\"nw\"><span class=\"m\">\\pm1,\\pm7</span>.</span> No sum of two elements of this set belongs to it. Thus at least one base is divisible by <span class=\"nw\"><span class=\"m\">5</span>,</span> and coprimality permits only one.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "zmod25_units_pow_five",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1222-L1225",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1222,
       1225
      ],
      "statement": "theorem zmod25_units_pow_five :\n    ∀ x y z : ZMod 25, IsUnit x → IsUnit y → IsUnit z →\n      x ^ 5 + y ^ 5 ≠ z ^ 5 := by\n  decide",
      "project": "Anthropic"
     },
     {
      "name": "case_one",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1227-L1247",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1227,
       1247
      ],
      "statement": "theorem case_one {x y z : ℤ} (hx : ¬(5:ℤ) ∣ x) (hy : ¬(5:ℤ) ∣ y)\n    (hz : ¬(5:ℤ) ∣ z) : x ^ 5 + y ^ 5 ≠ z ^ 5 := by\n  have hunit : ∀ a : ℤ, ¬(5:ℤ) ∣ a → IsUnit ((a : ZMod 25)) := by\n    intro a ha\n    have h5 : Prime (5:ℤ) := by norm_num\n    have hc : IsCoprime (5:ℤ) a := (h5.coprime_iff_not_dvd).mpr ha\n    have hc25 : IsCoprime a (25:ℤ) := by\n      have h : (25:ℤ) = 5 ^ 2 := by norm_num\n      rw [h]\n      exact hc.symm.pow_right\n    have hm := hc25.map (Int.castRingHom (ZMod 25))\n    simp only [eq_intCast] at hm\n    have h0 : ((25:ℤ) : ZMod 25) = 0 := by decide\n    rw [h0] at hm\n    exact isCoprime_zero_right.mp hm\n  intro h\n  apply zmod25_units_pow_five (x : ZMod 25) (y : ZMod 25) (z : ZMod 25)\n    (hunit x hx) (hunit y hy) (hunit z hz)\n  have hc := congrArg (fun t : ℤ => (t : ZMod 25)) h\n  push_cast at hc\n  exact hc",
      "project": "Anthropic"
     },
     {
      "name": "normalize_parity",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1906-L1946",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1906,
       1946
      ],
      "statement": "theorem normalize_parity {x y z : ℤ} (hx : x ≠ 0) (hy : y ≠ 0) (hz : z ≠ 0)\n    (hxy : IsCoprime x y) (hyz : IsCoprime y z) (hxz : IsCoprime x z)\n    (heq : x ^ 5 + y ^ 5 = z ^ 5) :\n    ∃ a b c : ℤ, a ≠ 0 ∧ b ≠ 0 ∧ c ≠ 0 ∧\n      Odd a ∧ Odd b ∧ Even c ∧\n      IsCoprime a b ∧ IsCoprime b c ∧ IsCoprime a c ∧\n      a ^ 5 + b ^ 5 = c ^ 5 ∧\n      (a * b * c).natAbs = (x * y * z).natAbs := by\n  rcases Int.even_or_odd x with hxe | hxo\n  ·\n    have hyo : Odd y := by\n      rcases Int.even_or_odd y with hye | hyo\n      · exact absurd (Int.isUnit_iff.mp (hxy.isUnit_of_dvd' hxe.two_dvd hye.two_dvd))\n          (by norm_num)\n      · exact hyo\n    have hzo : Odd z := by\n      have h5 : Odd (z ^ 5) := by\n        rw [← heq]\n        exact (Int.even_pow.mpr ⟨hxe, by norm_num⟩).add_odd hyo.pow\n      exact (Int.odd_pow.mp h5).resolve_right (by norm_num)\n    refine ⟨y, -z, -x, hy, neg_ne_zero.mpr hz, neg_ne_zero.mpr hx,\n      hyo, hzo.neg, hxe.neg, hyz.neg_right, ?_, hxy.symm.neg_right,\n      by linear_combination heq, by rw [show y * -z * -x = x * y * z by ring]⟩\n    exact hxz.symm.neg_left.neg_right\n  · rcases Int.even_or_odd y with hye | hyo\n    ·\n      have hzo : Odd z := by\n        have h5 : Odd (z ^ 5) := by\n          rw [← heq, add_comm]\n          exact (Int.even_pow.mpr ⟨hye, by norm_num⟩).add_odd hxo.pow\n        exact (Int.odd_pow.mp h5).resolve_right (by norm_num)\n      refine ⟨x, -z, -y, hx, neg_ne_zero.mpr hz, neg_ne_zero.mpr hy,\n        hxo, hzo.neg, hye.neg, hxz.neg_right, ?_, hxy.neg_right,\n        by linear_combination heq, by rw [show x * -z * -y = x * y * z by ring]⟩\n      exact hyz.symm.neg_left.neg_right\n    ·\n      have hze : Even z := by\n        have h5 : Even (z ^ 5) := by\n          rw [← heq]; exact hxo.pow.add_odd hyo.pow\n        exact (Int.even_pow.mp h5).1\n      exact ⟨x, y, z, hx, hy, hz, hxo, hyo, hze, hxy, hyz, hxz, heq, rfl⟩",
      "project": "Anthropic"
     }
    ]
   },
   "shape5": {
    "ti": "Two factorizations",
    "st": "<p>Use the quartics</p><div class=\"dm\">P(u,v)=u^4+50u^2v^2+125v^4,</div><div class=\"dm\">Q(u,v)=u^4+10u^2v^2+5v^4.</div><p>A hypothetical solution gives coprime integers <span class=\"m\">q,r</span> with <span class=\"nw\"><span class=\"m\">5\\nmid q</span>,</span> <span class=\"m\">5\\mid r</span> and <span class=\"nw\"><span class=\"m\">r\\ne0</span>.</span> Two coprime factors are fifth powers in each case.</p>",
    "pf": [
     {
      "html": "<p>The <a class=\"r\" href=\"#p=mod25\" data-n=\"mod25\">unique multiple of five</a> is either the even base <span class=\"m\">z</span> or, after interchanging <span class=\"nw\"><span class=\"m\">x,y</span>,</span> the odd base <span class=\"nw\"><span class=\"m\">x</span>.</span></p><p>(i) If <span class=\"nw\"><span class=\"m\">5\\mid z</span>,</span> put <span class=\"m\">p=(x+y)/2</span> and <span class=\"nw\"><span class=\"m\">q=(x-y)/2</span>.</span> They are coprime and of opposite parity.</p><p>(ii) If <span class=\"nw\"><span class=\"m\">5\\mid x</span>,</span> put <span class=\"nw\"><span class=\"m\">p=z-y</span>,</span> <span class=\"nw\"><span class=\"m\">q=z+y</span>.</span> Both are odd, and any common prime would divide <span class=\"nw\"><span class=\"m\">y,z</span>.</span></p><p>In both cases <span class=\"m\">p=5r</span> by reduction modulo five. Expand <span class=\"m\">(p+q)^5+(p-q)^5=2pQ(p,q)</span> and use <span class=\"nw\"><span class=\"m\">Q(5r,q)=5P(q,r)</span>.</span> Thus</p><div class=\"dm\">\\text{(i)}\\quad z^5=(2\\cdot 5^2r)P(q,r),</div><div class=\"dm\">\\text{(ii)}\\quad x^5=(5^2r)P(q,r)/16.</div><p>In (ii), the terms before taking fifth powers are <span class=\"m\">2z</span> and <span class=\"nw\"><span class=\"m\">-2y</span>.</span> For odd <span class=\"nw\"><span class=\"m\">q,r</span>,</span> the quartic <span class=\"m\">P(q,r)</span> is <span class=\"m\">16</span> modulo <span class=\"nw\"><span class=\"m\">32</span>.</span> In (i) it is odd. It is prime to <span class=\"m\">5r</span> since it reduces to <span class=\"m\">q^4</span> modulo <span class=\"m\">5</span> and modulo <span class=\"nw\"><span class=\"m\">r</span>.</span> Each factor is a fifth power. The order of <span class=\"m\">5</span> in <span class=\"m\">r</span> plus two must be a multiple of five, so <span class=\"nw\"><span class=\"m\">5\\mid r</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "shape_extraction",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1283-L1377",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1283,
       1377
      ],
      "statement": "theorem shape_extraction {x y z : ℤ} (hz0 : z ≠ 0) (hx : Odd x) (hy : Odd y)\n    (hcop : IsCoprime x y) (h5 : (5:ℤ) ∣ z) (heq : x ^ 5 + y ^ 5 = z ^ 5) :\n    ∃ q r : ℤ, IsCoprime q r ∧ Odd (q + r) ∧ ¬(5:ℤ) ∣ q ∧ (5:ℤ) ∣ r ∧\n      r ≠ 0 ∧\n      IsFifthPower (2 * 5 ^ 2 * r) ∧\n      IsFifthPower (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n  have p5 : Prime (5:ℤ) := by norm_num\n  obtain ⟨p, q, hxpq, hypq, hpq, hoddpq⟩ := exists_half_sum_diff hx hy hcop\n  have hz5 : z ^ 5 = 2 * p * (p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4) := by\n    rw [← heq, hxpq, hypq]; ring\n\n  have h5p : (5:ℤ) ∣ p := by\n    have h5z5 : (5:ℤ) ∣ z ^ 5 := dvd_pow h5 (by norm_num)\n    rw [hz5] at h5z5\n    rcases p5.dvd_mul.mp h5z5 with h | h\n    · rcases p5.dvd_mul.mp h with h' | h'\n      · norm_num at h'\n      · exact h'\n    · have h'' : (5:ℤ) ∣ 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4 :=\n        ⟨2 * p ^ 2 * q ^ 2 + q ^ 4, by ring⟩\n      have h4 := dvd_sub h h''\n      have he : p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4 -\n          (10 * p ^ 2 * q ^ 2 + 5 * q ^ 4) = p ^ 4 := by ring\n      rw [he] at h4\n      exact p5.dvd_of_dvd_pow h4\n  have h5q : ¬(5:ℤ) ∣ q := fun hq =>\n    absurd (Int.isUnit_iff.mp (hpq.isUnit_of_dvd' h5p hq)) (by norm_num)\n  obtain ⟨r, hr⟩ := h5p\n  subst hr\n  have hqr : IsCoprime q r := hpq.of_mul_left_right.symm\n  obtain ⟨k, hk⟩ := hoddpq\n  have hoddqr : Odd (q + r) := ⟨k - 2 * r, by omega⟩\n  have hz5' : z ^ 5 =\n      (2 * 5 ^ 2 * r) * (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n    rw [hz5]; ring\n  have h5T : ¬(5:ℤ) ∣ (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n    intro h\n    have h'' : (5:ℤ) ∣ 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 :=\n      ⟨10 * q ^ 2 * r ^ 2 + 25 * r ^ 4, by ring⟩\n    have h4 := dvd_sub h h''\n    have he : q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 -\n        (50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) = q ^ 4 := by ring\n    rw [he] at h4\n    exact h5q (p5.dvd_of_dvd_pow h4)\n\n  have h5r : (5:ℤ) ∣ r := by\n    obtain ⟨u, hu⟩ := h5\n    have h1 : (25:ℤ) * (2 * r * (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4)) =\n        25 * (5 ^ 3 * u ^ 5) := by\n      linear_combination (-1 : ℤ) * hz5' + (z ^ 4 + 5 * u * z ^ 3 +\n        25 * u ^ 2 * z ^ 2 + 125 * u ^ 3 * z + 625 * u ^ 4) * hu\n    have h2 := mul_left_cancel₀ (by norm_num : (25:ℤ) ≠ 0) h1\n    have h5lhs : (5:ℤ) ∣ 2 * r * (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n      rw [h2]; exact ⟨5 ^ 2 * u ^ 5, by ring⟩\n    rcases p5.dvd_mul.mp h5lhs with h | h\n    · rcases p5.dvd_mul.mp h with h' | h'\n      · norm_num at h'\n      · exact h'\n    · exact absurd h h5T\n  have hr0 : r ≠ 0 := by\n    intro h0\n    apply hz0\n    have hzz : z ^ 5 = 0 := by rw [hz5', h0]; ring\n    exact (pow_eq_zero_iff (by norm_num : (5:ℕ) ≠ 0)).mp hzz\n  have hoddT : Odd (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n    rcases Int.even_or_odd q with ⟨m, hm⟩ | ⟨m, hm⟩ <;>\n      rcases Int.even_or_odd r with ⟨n, hn⟩ | ⟨n, hn⟩\n    · omega\n    · exact ⟨8 * m ^ 4 + 400 * m ^ 2 * n ^ 2 + 400 * m ^ 2 * n + 100 * m ^ 2 +\n        1000 * n ^ 4 + 2000 * n ^ 3 + 1500 * n ^ 2 + 500 * n + 62,\n        by subst hm hn; ring⟩\n    · exact ⟨8 * m ^ 4 + 16 * m ^ 3 + 12 * m ^ 2 + 4 * m + 400 * m ^ 2 * n ^ 2 +\n        400 * m * n ^ 2 + 100 * n ^ 2 + 1000 * n ^ 4, by subst hm hn; ring⟩\n    · omega\n  have hAT : IsCoprime (2 * 5 ^ 2 * r)\n      (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n    have h2T : IsCoprime (2:ℤ) (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n      obtain ⟨t, ht⟩ := hoddT\n      exact ⟨-t, 1, by rw [ht]; ring⟩\n    have h5T' : IsCoprime (5:ℤ) (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n      have hq5 : IsCoprime (5:ℤ) (q ^ 4) :=\n        (p5.coprime_iff_not_dvd).mpr fun h => h5q (p5.dvd_of_dvd_pow h)\n      have h := hq5.add_mul_left_right (10 * q ^ 2 * r ^ 2 + 25 * r ^ 4)\n      have he : q ^ 4 + 5 * (10 * q ^ 2 * r ^ 2 + 25 * r ^ 4) =\n          q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 := by ring\n      rwa [he] at h\n    have hrT : IsCoprime r (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4) := by\n      have h := (hqr.symm.pow_right (n := 4)).add_mul_left_right\n        (50 * q ^ 2 * r + 125 * r ^ 3)\n      have he : q ^ 4 + r * (50 * q ^ 2 * r + 125 * r ^ 3) =\n          q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 := by ring\n      rwa [he] at h\n    exact (h2T.mul_left (h5T'.pow_left (m := 2))).mul_left hrT\n  obtain ⟨hP1, hP2⟩ := int_pow_pow_of_coprime_of_mul_eq_pow hAT hz5'.symm\n  exact ⟨q, r, hqr, hoddqr, h5q, h5r, hr0, hP1, hP2⟩",
      "project": "Anthropic"
     },
     {
      "name": "shape_extraction_odd",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1586-L1693",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1586,
       1693
      ],
      "statement": "theorem shape_extraction_odd {x y z : ℤ} (_hx0 : x ≠ 0) (hy : Odd y)\n    (hz : Even z) (hcop : IsCoprime y z) (h5x : (5:ℤ) ∣ x)\n    (heq : x ^ 5 + y ^ 5 = z ^ 5) :\n    ∃ q r : ℤ, IsCoprime q r ∧ Odd q ∧ Odd r ∧ ¬(5:ℤ) ∣ q ∧ (5:ℤ) ∣ r ∧\n      IsFifthPower (5 ^ 2 * r) ∧\n      (∃ w : ℤ, q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 = 16 * w ^ 5) := by\n  have hp5 : Prime (5 : ℤ) := by norm_num\n  obtain ⟨p, hp_def⟩ : ∃ p : ℤ, p = z - y := ⟨_, rfl⟩\n  obtain ⟨q, hq_def⟩ : ∃ q : ℤ, q = z + y := ⟨_, rfl⟩\n  obtain ⟨m, hm⟩ := hy\n  obtain ⟨n, hn⟩ := hz\n  have hpodd : Odd p := ⟨n - m - 1, by omega⟩\n  have hqodd : Odd q := ⟨n + m, by omega⟩\n\n  have hkey : 32 * x ^ 5 = 2 * p * (p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4) := by\n    rw [hp_def, hq_def]\n    linear_combination 32 * heq\n\n  have hpq : IsCoprime p q := by\n    obtain ⟨u, v, huv⟩ := hcop\n    obtain ⟨k, hk⟩ := hpodd\n    refine ⟨1 - k * (v - u), -(k * (v + u)), ?_⟩\n    rw [hp_def] at hk\n    rw [hp_def, hq_def]\n    linear_combination hk - 2 * k * huv\n\n  have h5p : (5:ℤ) ∣ p := by\n    have h1 : (5:ℤ) ∣ 2 * p * (p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4) := by\n      rw [← hkey]\n      exact Dvd.dvd.mul_left (dvd_pow h5x (by norm_num)) 32\n    rcases hp5.dvd_mul.mp h1 with h2 | h2\n    · rcases hp5.dvd_mul.mp h2 with h3 | h3\n      · norm_num at h3\n      · exact h3\n    · have h4 : (5:ℤ) ∣ p ^ 4 := by\n        have hrw : p ^ 4 =\n            (p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4) -\n              5 * (2 * p ^ 2 * q ^ 2 + q ^ 4) := by ring\n        rw [hrw]\n        exact dvd_sub h2 ⟨2 * p ^ 2 * q ^ 2 + q ^ 4, rfl⟩\n      exact hp5.dvd_of_dvd_pow h4\n\n  have h5q : ¬(5:ℤ) ∣ q := by\n    intro h\n    have hu := hpq.isUnit_of_dvd' h5p h\n    rw [Int.isUnit_iff] at hu\n    norm_num at hu\n  obtain ⟨r, hr⟩ := h5p\n  have hrodd : Odd r := by\n    rw [Int.odd_iff] at hpodd ⊢\n    omega\n  have hqr : IsCoprime q r :=\n    hpq.symm.of_isCoprime_of_dvd_right ⟨5, by rw [hr]; ring⟩\n\n  obtain ⟨Q, hQdef⟩ : ∃ Q : ℤ, Q = q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 :=\n    ⟨_, rfl⟩\n  have hkey2 : 32 * x ^ 5 = 2 * 5 ^ 2 * r * Q := by\n    rw [hQdef, hkey, hr]; ring\n\n  have h5Q : ¬(5:ℤ) ∣ Q := by\n    intro h\n    have h4 : (5:ℤ) ∣ q ^ 4 := by\n      have hrw : q ^ 4 = Q - 5 * (10 * q ^ 2 * r ^ 2 + 25 * r ^ 4) := by\n        rw [hQdef]; ring\n      rw [hrw]\n      exact dvd_sub h ⟨10 * q ^ 2 * r ^ 2 + 25 * r ^ 4, rfl⟩\n    exact h5q (hp5.dvd_of_dvd_pow h4)\n\n  have h5r : (5:ℤ) ∣ r := by\n    obtain ⟨t, ht⟩ := pow_dvd_pow_of_dvd h5x 5\n    have h3 : (5:ℤ) ^ 2 * (2 * r * Q) = 5 ^ 2 * (5 ^ 3 * 32 * t) := by\n      linear_combination -hkey2 + 32 * ht\n    have h4 := mul_left_cancel₀ (by norm_num : ((5:ℤ) ^ 2) ≠ 0) h3\n    have h5 : (5:ℤ) ∣ 2 * r * Q := ⟨5 ^ 2 * 32 * t, by rw [h4]; ring⟩\n    rcases hp5.dvd_mul.mp h5 with h6 | h6\n    · rcases hp5.dvd_mul.mp h6 with h7 | h7\n      · norm_num at h7\n      · exact h7\n    · exact absurd h6 h5Q\n\n  have hmod : (p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4) % 32 = 16 :=\n    quartic_mod_32 hpodd hqodd\n  have h5Qeq : p ^ 4 + 10 * p ^ 2 * q ^ 2 + 5 * q ^ 4 = 5 * Q := by\n    rw [hQdef, hr]; ring\n  have hQmod : Q % 32 = 16 := by rw [h5Qeq] at hmod; omega\n  obtain ⟨Q', hQ'⟩ : ∃ Q' : ℤ, Q = 16 * Q' := ⟨Q / 16, by omega⟩\n\n  have h32 : (32:ℤ) * x ^ 5 = 32 * (5 ^ 2 * r * Q') := by\n    linear_combination hkey2 + 2 * 5 ^ 2 * r * hQ'\n  have hx5 : 5 ^ 2 * r * Q' = x ^ 5 :=\n    (mul_left_cancel₀ (by norm_num : (32:ℤ) ≠ 0) h32).symm\n\n  have hQ'dvd : Q' ∣ Q := ⟨16, by rw [hQ']; ring⟩\n  have h5Q' : ¬(5:ℤ) ∣ Q' := fun h => h5Q (h.trans hQ'dvd)\n  have hrQ : IsCoprime r Q := by\n    have h1 : IsCoprime r (q ^ 4) := hqr.symm.pow_right\n    have h2 := h1.add_mul_left_right (50 * q ^ 2 * r + 125 * r ^ 3)\n    have hrw : Q = q ^ 4 + r * (50 * q ^ 2 * r + 125 * r ^ 3) := by\n      rw [hQdef]; ring\n    rw [hrw]; exact h2\n  have hrQ' : IsCoprime r Q' := hrQ.of_isCoprime_of_dvd_right hQ'dvd\n  have hcop' : IsCoprime (5 ^ 2 * r) Q' :=\n    ((hp5.coprime_iff_not_dvd.mpr h5Q').pow_left).mul_left hrQ'\n\n  obtain ⟨hfifth, hQ'fifth⟩ := int_pow_pow_of_coprime_of_mul_eq_pow hcop' hx5\n  obtain ⟨w, hw⟩ := hQ'fifth\n  exact ⟨q, r, hqr, hqodd, hrodd, h5q, h5r, hfifth,\n    ⟨w, by linear_combination -hQdef + hQ' + 16 * hw⟩⟩",
      "project": "Anthropic"
     },
     {
      "name": "int_pow_of_coprime_of_mul_eq_pow",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L770-L776",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       770,
       776
      ],
      "statement": "theorem int_pow_of_coprime_of_mul_eq_pow {a b c : ℤ} (hab : IsCoprime a b)\n    (h : a * b = c ^ 5) : IsFifthPower a := by\n  have hu : IsUnit (gcd a b) := hab.isUnit_of_dvd' (gcd_dvd_left a b) (gcd_dvd_right a b)\n  obtain ⟨d, hd⟩ := exists_associated_pow_of_mul_eq_pow hu h\n  rcases Int.associated_iff.mp hd with h1 | h1\n  · exact ⟨d, h1.symm⟩\n  · exact ⟨-d, by rw [← neg_neg a, ← h1]; ring⟩",
      "project": "Anthropic"
     }
    ]
   },
   "ring5": {
    "ti": "Units in the quadratic ring",
    "st": "<p>Put <span class=\"nw\"><span class=\"m\">\\varphi=(1+\\sqrt5)/2</span>.</span> The ring <span class=\"m\">R=\\mathbb Z[\\varphi]</span> has unique factorization. Each unit congruent to a rational integer modulo <span class=\"m\">5R</span> is a fifth power.</p>",
    "pf": [
     {
      "html": "<p>The norm of <span class=\"m\">u+v\\varphi</span> is <span class=\"nw\"><span class=\"m\">u^2+uv-v^2</span>.</span> Round both coefficients of a quotient independently. The error has absolute norm at most <span class=\"nw\"><span class=\"m\">3/4</span>,</span> so the absolute norm gives Euclidean division.</p><p>A unit can be multiplied by a sign and a power of <span class=\"m\">\\varphi</span> to give <span class=\"nw\"><span class=\"m\">1\\le t&lt;\\varphi</span>.</span> If <span class=\"nw\"><span class=\"m\">t&gt;1</span>,</span> its trace is <span class=\"m\">t+t^{-1}</span> or <span class=\"nw\"><span class=\"m\">t-t^{-1}</span>.</span> These lie respectively between <span class=\"m\">2</span> and <span class=\"nw\"><span class=\"m\">\\sqrt5</span>,</span> or <span class=\"m\">0</span> and <span class=\"nw\"><span class=\"m\">1</span>,</span> contradicting integrality. Thus every unit is <span class=\"m\">\\pm\\varphi^j</span> for some integer <span class=\"nw\"><span class=\"m\">j</span>.</span></p><p>In <span class=\"m\">R/5R</span> write <span class=\"nw\"><span class=\"m\">\\epsilon=\\sqrt5\\bmod 5R</span>.</span> Then <span class=\"m\">1,\\epsilon</span> are a basis over <span class=\"m\">\\mathbb F_5</span> and <span class=\"nw\"><span class=\"m\">\\epsilon^2=0</span>,</span> so <span class=\"nw\"><span class=\"m\">\\varphi^j=2^{-j}(1+j\\epsilon)</span>.</span> A scalar unit has <span class=\"nw\"><span class=\"m\">5\\mid j</span>.</span> Its sign is itself a fifth power.</p><p>The formal proof uses induction on coefficients and Fibonacci numbers for the unit calculation.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "eq_pow_five_of_isUnit_of_congruent",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L679-L734",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       679,
       734
      ],
      "statement": "theorem eq_pow_five_of_isUnit_of_congruent (u : Zphi) (hu : IsUnit u)\n    (m : ℤ) (hm : (5 : Zphi) ∣ (u - (m : Zphi))) :\n    ∃ v : Zphi, IsUnit v ∧ u = v ^ 5 := by\n  obtain ⟨c, hc⟩ := hm\n  have h5im : (5:ℤ) ∣ u.im := ⟨c.im, by simpa using congrArg im hc⟩\n  obtain ⟨n, hn | hn | hn | hn⟩ := exists_phi_pow_of_isUnit u hu\n  ·\n    have h5fib : (5:ℕ) ∣ Nat.fib n := by\n      have h1 : (5:ℤ) ∣ (Nat.fib n : ℤ) := by rw [← im_phi_pow, ← hn]; exact h5im\n      exact_mod_cast h1\n    obtain ⟨k, rfl⟩ := (fib_five_dvd_iff n).mp h5fib\n    exact ⟨phi ^ k, isUnit_phi.pow k, by rw [hn, ← pow_mul, mul_comm k 5]⟩\n  ·\n    have h5fib : (5:ℕ) ∣ Nat.fib n := by\n      have h1 : (5:ℤ) ∣ -(Nat.fib n : ℤ) := by\n        rw [← im_phi_pow]\n        simpa [hn] using h5im\n      have h2 := (dvd_neg).mp h1\n      exact_mod_cast h2\n    obtain ⟨k, rfl⟩ := (fib_five_dvd_iff n).mp h5fib\n    refine ⟨-(phi ^ k), (isUnit_phi.pow k).neg, ?_⟩\n    rw [hn, Odd.neg_pow (by norm_num : Odd 5), ← pow_mul, mul_comm k 5]\n  ·\n    have hu_eq : u = (phi - 1) ^ n := by\n      have hinv : phi ^ n * (phi - 1) ^ n = 1 := by\n        rw [← mul_pow, phi_mul_phi_sub_one, one_pow]\n      calc u = u * (phi ^ n * (phi - 1) ^ n) := by rw [hinv, mul_one]\n        _ = (u * phi ^ n) * (phi - 1) ^ n := by ring\n        _ = (phi - 1) ^ n := by rw [hn, one_mul]\n    have h5fib : (5:ℕ) ∣ Nat.fib n := by\n      have h2 : (5:ℤ) ∣ (-1)^(n+1) * (Nat.fib n : ℤ) := by\n        have h : u.im = (-1)^(n+1) * (Nat.fib n : ℤ) := by\n          rw [hu_eq, phi_sub_one_pow_coords]\n        rwa [h] at h5im\n      have h3 := Int.natAbs_dvd_natAbs.mpr h2\n      simpa [Int.natAbs_mul, Int.natAbs_pow] using h3\n    obtain ⟨k, rfl⟩ := (fib_five_dvd_iff n).mp h5fib\n    exact ⟨(phi - 1) ^ k, isUnit_phi_sub_one.pow k,\n      by rw [hu_eq, ← pow_mul, mul_comm k 5]⟩\n  ·\n    have hu_eq : u = -((phi - 1) ^ n) := by\n      have hinv : phi ^ n * (phi - 1) ^ n = 1 := by\n        rw [← mul_pow, phi_mul_phi_sub_one, one_pow]\n      calc u = u * (phi ^ n * (phi - 1) ^ n) := by rw [hinv, mul_one]\n        _ = (u * phi ^ n) * (phi - 1) ^ n := by ring\n        _ = -((phi - 1) ^ n) := by rw [hn]; ring\n    have h5fib : (5:ℕ) ∣ Nat.fib n := by\n      have h2 : (5:ℤ) ∣ -((-1)^(n+1) * (Nat.fib n : ℤ)) := by\n        have h : u.im = -((-1)^(n+1) * (Nat.fib n : ℤ)) := by\n          rw [hu_eq, phi_sub_one_pow_coords]; simp\n        rwa [h] at h5im\n      have h3 := Int.natAbs_dvd_natAbs.mpr h2\n      simpa [Int.natAbs_mul, Int.natAbs_pow] using h3\n    obtain ⟨k, rfl⟩ := (fib_five_dvd_iff n).mp h5fib\n    refine ⟨-((phi - 1) ^ k), (isUnit_phi_sub_one.pow k).neg, ?_⟩\n    rw [hu_eq, Odd.neg_pow (by norm_num : Odd 5), ← pow_mul, mul_comm k 5]",
      "project": "Anthropic"
     },
     {
      "name": "exists_phi_pow_of_isUnit",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L623-L677",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       623,
       677
      ],
      "statement": "theorem exists_phi_pow_of_isUnit (z : Zphi) (hz : IsUnit z) :\n    ∃ n : ℕ, z = phi ^ n ∨ z = -(phi ^ n) ∨ z * phi ^ n = 1 ∨ z * phi ^ n = -1 := by\n  suffices H : ∀ s : ℕ, ∀ z : Zphi, IsUnit z → z.re.natAbs + z.im.natAbs = s →\n      ∃ n : ℕ, z = phi ^ n ∨ z = -(phi ^ n) ∨ z * phi ^ n = 1 ∨ z * phi ^ n = -1 by\n    exact H _ z hz rfl\n  intro s\n  induction s using Nat.strong_induction_on with\n  | _ s ih =>\n  intro z hz hs\n  have hnorm := (isUnit_iff_natAbs_norm z).mp hz\n  have habs : z.re * z.re + z.re * z.im - z.im * z.im = 1 ∨\n      z.re * z.re + z.re * z.im - z.im * z.im = -1 := Int.natAbs_eq_iff.mp hnorm\n  by_cases hq1 : 0 ≤ z.re ∧ 0 ≤ z.im\n  · obtain ⟨n, hn⟩ := isUnit_nonneg_classify z hz hq1.1 hq1.2\n    exact ⟨n, Or.inl hn⟩\n  by_cases hq3 : z.re ≤ 0 ∧ z.im ≤ 0\n  · have hz' : IsUnit (-z) := hz.neg\n    obtain ⟨n, hn⟩ := isUnit_nonneg_classify (-z) hz'\n      (by simpa using neg_nonneg.mpr hq3.1) (by simpa using neg_nonneg.mpr hq3.2)\n    exact ⟨n, Or.inr (Or.inl (by rw [← hn]; ring))⟩\n\n  have hmixed : (0 < z.re ∧ z.im < 0) ∨ (z.re < 0 ∧ 0 < z.im) := by omega\n\n  have hbound : (z.re + z.im).natAbs < z.re.natAbs := by\n    rcases hmixed with ⟨ha, hb⟩ | ⟨ha, hb⟩\n    · have h2 : 0 < 2 * z.re + z.im := by\n        rcases habs with h | h <;> nlinarith\n      omega\n    · have h2 : 2 * z.re + z.im < 0 := by\n        rcases habs with h | h <;> nlinarith\n      omega\n  have hwre : (z * phi).re = z.im := by simp\n  have hwim : (z * phi).im = z.re + z.im := by simp\n  have hwunit : IsUnit (z * phi) := hz.mul isUnit_phi\n  have hlt : (z * phi).re.natAbs + (z * phi).im.natAbs < s := by\n    rw [hwre, hwim]; omega\n  obtain ⟨n, hn | hn | hn | hn⟩ := ih _ hlt (z * phi) hwunit rfl\n  ·\n    cases n with\n    | zero => exact ⟨1, Or.inr (Or.inr (Or.inl (by simpa using hn)))⟩\n    | succ k =>\n      refine ⟨k, Or.inl ?_⟩\n      have h : z * phi = phi ^ k * phi := by rw [hn, pow_succ]\n      exact mul_right_cancel₀ phi_ne_zero h\n  ·\n    cases n with\n    | zero => exact ⟨1, Or.inr (Or.inr (Or.inr (by simpa using hn)))⟩\n    | succ k =>\n      refine ⟨k, Or.inr (Or.inl ?_)⟩\n      have h : z * phi = -(phi ^ k) * phi := by rw [hn, pow_succ]; ring\n      exact mul_right_cancel₀ phi_ne_zero h\n  ·\n    exact ⟨n + 1, Or.inr (Or.inr (Or.inl (by rw [← hn, pow_succ]; ring)))⟩\n  ·\n    exact ⟨n + 1, Or.inr (Or.inr (Or.inr (by rw [← hn, pow_succ]; ring)))⟩",
      "project": "Anthropic"
     },
     {
      "name": "EuclideanDomain",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L480-L490",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       480,
       490
      ],
      "statement": "scoped instance : EuclideanDomain Zphi :=\n  { Zphi.commRing, Zphi.nontrivial with\n    quotient := (· / ·)\n    remainder := (· % ·)\n    quotient_zero := div_zero'\n    quotient_mul_add_remainder_eq := quotient_mul_add_remainder\n    r := InvImage (· < ·) (fun z => (norm z).natAbs)\n    r_wellFounded := InvImage.wf _ Nat.lt_wfRel.wf\n    remainder_lt := fun a b hb => natAbs_norm_mod_lt a b hb\n    mul_left_not_lt := fun a b hb h =>\n      absurd h (not_lt_of_ge (natAbs_norm_le_natAbs_norm_mul a b hb)) }",
      "project": "Anthropic"
     },
     {
      "name": "pow_five_congr_int",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L363-L369",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       363,
       369
      ],
      "statement": "theorem pow_five_congr_int (z : Zphi) :\n    ∃ m : ℤ, (5 : Zphi) ∣ (z ^ 5 - (m : Zphi)) := by\n  refine ⟨z.re ^ 5 + 3 * z.im ^ 5,\n    ⟨⟨2 * z.re ^ 3 * z.im ^ 2 + 2 * z.re ^ 2 * z.im ^ 3 + 2 * z.re * z.im ^ 4,\n      z.re ^ 4 * z.im + 2 * z.re ^ 3 * z.im ^ 2 + 4 * z.re ^ 2 * z.im ^ 3 +\n        3 * z.re * z.im ^ 4 + z.im ^ 5⟩, ?_⟩⟩\n  ext <;> simp [pow_succ] <;> ring",
      "project": "Anthropic"
     }
    ]
   },
   "norm5": {
    "ti": "Extracting a fifth root",
    "st": "<p>Let <span class=\"m\">a,b</span> be coprime integers with <span class=\"m\">a</span> odd, <span class=\"nw\"><span class=\"m\">5\\nmid a</span>,</span> <span class=\"m\">b&gt;0</span> and <span class=\"nw\"><span class=\"m\">25\\mid b</span>.</span> Write <span class=\"m\">P,Q</span> for the <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">two quartics</a>. Let <span class=\"m\">w</span> be an integer. In case (i) suppose <span class=\"m\">b</span> is even and <span class=\"nw\"><span class=\"m\">a^2-5b^2=w^5</span>.</span> In case (ii) suppose <span class=\"m\">b</span> is odd and <span class=\"nw\"><span class=\"m\">a^2-5b^2=4w^5</span>.</span></p><p>There are coprime integers <span class=\"m\">c,d</span> with <span class=\"m\">c</span> odd, <span class=\"nw\"><span class=\"m\">5\\nmid c</span>,</span> <span class=\"nw\"><span class=\"m\">5\\mid d</span>,</span> <span class=\"nw\"><span class=\"m\">d&gt;0</span>,</span> and <span class=\"m\">d</span> of the same parity as <span class=\"nw\"><span class=\"m\">b</span>,</span> satisfying</p><div class=\"dm\">La=cP(c,d),\\qquad Lb=5dQ(c,d),</div><p>where <span class=\"m\">L=1</span> in (i) and <span class=\"m\">L=16</span> in (ii).</p>",
    "pf": [
     {
      "html": "<p>Put <span class=\"m\">\\alpha=a+b\\sqrt5</span> in (i) and <span class=\"m\">\\alpha=(a+b\\sqrt5)/2</span> in (ii). Then <span class=\"nw\"><span class=\"m\">\\alpha\\bar\\alpha=w^5</span>.</span> A prime dividing both factors divides <span class=\"m\">2a</span> and <span class=\"nw\"><span class=\"m\">2b\\sqrt5</span>.</span> Coprimality rules this out away from <span class=\"nw\"><span class=\"m\">2,5</span>.</span> Above <span class=\"m\">5</span> use <span class=\"nw\"><span class=\"m\">5\\nmid a</span>.</span> Above <span class=\"m\">2</span> use <span class=\"m\">\\alpha\\equiv1</span> in (i) and the odd trace <span class=\"m\">a</span> in (ii).</p><p>By <a class=\"r\" href=\"#p=ring5\" data-n=\"ring5\">unique factorization and the unit calculation</a>, <span class=\"m\">\\alpha</span> is a fifth power. Indeed, it is a unit times a fifth power, and modulo <span class=\"m\">5R</span> both <span class=\"m\">\\alpha</span> and the fifth power are nonzero scalars. The unit is therefore a fifth power too.</p><p>In (i) a root with odd numerators <span class=\"m\">(c+d\\sqrt5)/2</span> would give <span class=\"nw\"><span class=\"m\">32b=5dQ(c,d)</span>,</span> impossible since <span class=\"nw\"><span class=\"m\">Q(c,d)\\equiv16\\pmod{32}</span>.</span> Thus the root is <span class=\"nw\"><span class=\"m\">c+d\\sqrt5</span>.</span> In (ii) it must have odd numerators since <span class=\"m\">\\alpha</span> does. Expanding yields the stated formulas.</p><p>In (i) oddness of <span class=\"m\">a</span> forces <span class=\"m\">c</span> odd and <span class=\"m\">d</span> even. A common odd prime of <span class=\"m\">c,d</span> would divide <span class=\"nw\"><span class=\"m\">a,b</span>.</span> Since <span class=\"nw\"><span class=\"m\">5\\nmid c</span>,</span> the factor <span class=\"m\">Q(c,d)</span> is prime to five. Thus <span class=\"m\">25\\mid b</span> forces <span class=\"nw\"><span class=\"m\">5\\mid d</span>,</span> and <span class=\"m\">Q(c,d)&gt;0</span> forces <span class=\"nw\"><span class=\"m\">d&gt;0</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "key_lemma_int",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L971-L1098",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       971,
       1098
      ],
      "statement": "theorem key_lemma_int {a b w : ℤ} (hab : IsCoprime a b) (ha : Odd a)\n    (hb : Even b) (h5a : ¬(5:ℤ) ∣ a) (h25b : (25:ℤ) ∣ b) (hbpos : 0 < b)\n    (hw : a ^ 2 - 5 * b ^ 2 = w ^ 5) :\n    ∃ c d : ℤ,\n      a = c * (c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4) ∧\n      b = 5 * d * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) ∧\n      IsCoprime c d ∧ Odd c ∧ Even d ∧ ¬(5:ℤ) ∣ c ∧ (5:ℤ) ∣ d ∧\n      c ≠ 0 ∧ 0 < d := by\n  have h5' : Prime (5:ℤ) := by norm_num\n  have h5b : (5:ℤ) ∣ b := dvd_trans (by norm_num) h25b\n  set ξ := ofPair a b with hξ\n  have hnorm : norm ξ = w ^ 5 := by rw [hξ, norm_ofPair, hw]\n\n  have h5w : ¬(5:ℤ) ∣ w := by\n    intro h\n    apply h5a\n    apply h5'.dvd_of_dvd_pow (n := 2)\n    have : a ^ 2 = w ^ 5 + 5 * b ^ 2 := by linarith\n    rw [this]\n    exact dvd_add (dvd_pow h (by norm_num)) ⟨b ^ 2, rfl⟩\n\n  have hcong : (5 : Zphi) ∣ (ξ - ((a : ℤ) : Zphi)) := by\n    rw [five_dvd_iff]\n    constructor\n    · have : (ξ - ((a : ℤ) : Zphi)).re = -b := by simp [hξ, ofPair]\n      rw [this]; exact dvd_neg.mpr h5b\n    · have : (ξ - ((a : ℤ) : Zphi)).im = 2 * b := by simp [hξ, ofPair]\n      rw [this]; exact h5b.mul_left 2\n  have hcop : IsCoprime ξ (conj ξ) := isCoprime_conj_int hab ha hb h5a\n  obtain ⟨β, hβ⟩ := eq_pow_five_of_conj_mul ξ w a hcop hnorm h5w hcong\n\n  have hsAξ : sA ξ = 2 * a := by simp [sA, hξ, ofPair]; ring\n  have hsBξ : sB ξ = 2 * b := by simp [sB, hξ, ofPair]\n\n  have hA16 : sA β * ((sA β) ^ 4 + 50 * (sA β) ^ 2 * (sB β) ^ 2 + 125 * (sB β) ^ 4)\n      = 32 * a := by\n    have := sA_pow_five β\n    rw [← hβ, hsAξ] at this\n    linarith\n  have hB16 : 5 * sB β * ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4)\n      = 32 * b := by\n    have := sB_pow_five β\n    rw [← hβ, hsBξ] at this\n    linarith\n\n  have hBeven : Even (sB β) := by\n    by_contra hBodd'\n    have hBodd : Odd (sB β) := Int.not_even_iff_odd.mp hBodd'\n    have hAodd : Odd (sA β) := by\n      have h2 : sA β % 2 = sB β % 2 := sA_parity β\n      obtain ⟨m, hm⟩ := hBodd\n      exact ⟨(sA β - 1) / 2, by omega⟩\n    have hq := quartic_mod_32 hAodd hBodd\n    obtain ⟨m, hm⟩ := hBodd\n    have hdm := Int.mul_ediv_add_emod ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4) 32\n    set Q := (sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4 with hQ\n    set u := Q / 32 with hu\n    have hQeq : Q = 32 * u + 16 := by omega\n    rw [hQeq] at hB16\n    have hexp : 160 * ((sB β) * u) + 80 * (sB β) = 32 * b := by\n      rw [← hB16]; ring\n    omega\n\n  obtain ⟨c, d, hβcd⟩ := (eq_ofPair_iff_even_im β).mpr hBeven\n  have hsAβ : sA β = 2 * c := by rw [hβcd]; simp [sA, ofPair]; ring\n  have hsBβ : sB β = 2 * d := by rw [hβcd]; simp [sB, ofPair]\n  rw [hsAβ, hsBβ] at hA16 hB16\n\n  have ha_eq : a = c * (c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4) := by\n    have h32 : (32:ℤ) * (c * (c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4)) = 32 * a := by\n      rw [← hA16]; ring\n    have := mul_left_cancel₀ (by norm_num : (32:ℤ) ≠ 0) h32\n    linarith\n  have hb_eq : b = 5 * d * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n    have h32 : (32:ℤ) * (5 * d * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4)) = 32 * b := by\n      rw [← hB16]; ring\n    have := mul_left_cancel₀ (by norm_num : (32:ℤ) ≠ 0) h32\n    linarith\n\n  have hc_dvd_a : c ∣ a := Dvd.intro _ ha_eq.symm\n  have hd_dvd_b : d ∣ b := ⟨5 * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4), by rw [hb_eq]; ring⟩\n  have hcd_cop : IsCoprime c d :=\n    (hab.of_isCoprime_of_dvd_left hc_dvd_a).of_isCoprime_of_dvd_right hd_dvd_b\n  have hc_odd : Odd c := by\n    rw [ha_eq] at ha\n    exact (Int.odd_mul.mp ha).1\n  have hQ1_odd : Odd (c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4) := by\n    rw [ha_eq] at ha\n    exact (Int.odd_mul.mp ha).2\n  have hd_even : Even d := by\n    rcases Int.even_or_odd d with h | hd_odd\n    · exact h\n    · exfalso\n      have h1 : Odd (c ^ 4) := hc_odd.pow\n      have h2 : Odd (125 * d ^ 4) := (by norm_num : Odd (125:ℤ)).mul hd_odd.pow\n      have h3 : Even (c ^ 4 + 125 * d ^ 4) := h1.add_odd h2\n      have h4 : Even (50 * c ^ 2 * d ^ 2) := ⟨25 * c ^ 2 * d ^ 2, by ring⟩\n      have h5 : Even (c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4) := by\n        have := h3.add h4\n        have e : c ^ 4 + 125 * d ^ 4 + 50 * c ^ 2 * d ^ 2\n            = c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4 := by ring\n        rwa [e] at this\n      exact (Int.not_even_iff_odd.mpr hQ1_odd) h5\n  have h5c : ¬(5:ℤ) ∣ c := fun h => h5a (h.trans hc_dvd_a)\n  have h5d : (5:ℤ) ∣ d := by\n    obtain ⟨b', hb'⟩ := h25b\n    have h5dQ : (5:ℤ) ∣ d * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n      have h5eq : 5 * (d * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4)) = 5 * (5 * b') := by\n        linear_combination hb' - hb_eq\n      have := mul_left_cancel₀ (by norm_num : (5:ℤ) ≠ 0) h5eq\n      exact ⟨b', this⟩\n    rcases h5'.dvd_mul.mp h5dQ with h | h\n    · exact h\n    · exfalso\n      apply h5c\n      apply h5'.dvd_of_dvd_pow (n := 4)\n      have : c ^ 4 = (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4)\n          - 5 * (2 * c ^ 2 * d ^ 2 + d ^ 4) := by ring\n      rw [this]\n      exact dvd_sub h ⟨2 * c ^ 2 * d ^ 2 + d ^ 4, rfl⟩\n  have hc_ne : c ≠ 0 := by\n    rintro rfl\n    rw [ha_eq] at ha\n    simp at ha\n  have hd_pos : 0 < d := by\n    have hQ2 := quartic_pos d hc_ne\n    nlinarith [hb_eq, hbpos]\n  exact ⟨c, d, ha_eq, hb_eq, hcd_cop, hc_odd, hd_even, h5c, h5d, hc_ne, hd_pos⟩",
      "project": "Anthropic"
     },
     {
      "name": "key_lemma_half",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1102-L1215",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1102,
       1215
      ],
      "statement": "theorem key_lemma_half {a b w : ℤ} (hab : IsCoprime a b) (ha : Odd a)\n    (hb : Odd b) (h5a : ¬(5:ℤ) ∣ a) (h25b : (25:ℤ) ∣ b) (hbpos : 0 < b)\n    (hw : a ^ 2 - 5 * b ^ 2 = 4 * w ^ 5) :\n    ∃ c d : ℤ,\n      16 * a = c * (c ^ 4 + 50 * c ^ 2 * d ^ 2 + 125 * d ^ 4) ∧\n      16 * b = 5 * d * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) ∧\n      IsCoprime c d ∧ Odd c ∧ Odd d ∧ ¬(5:ℤ) ∣ c ∧ (5:ℤ) ∣ d ∧\n      c ≠ 0 ∧ 0 < d := by\n  have prime5 : Prime (5:ℤ) := by norm_num\n  obtain ⟨α, hα⟩ := ha\n  obtain ⟨γ, hγ⟩ := hb\n  have hbodd : Odd b := ⟨γ, hγ⟩\n  set ξ : Zphi := ⟨α - γ, b⟩ with hξ\n  have hsA : sA ξ = a := by simp [sA, hξ]; omega\n  have hsB : sB ξ = b := rfl\n  have hnorm : norm ξ = w ^ 5 := by\n    have h4 : 4 * norm ξ = 4 * w ^ 5 := by\n      rw [four_mul_norm, hsA, hsB, hw]\n    exact mul_left_cancel₀ (by norm_num) h4\n  have h5w : ¬(5:ℤ) ∣ w := by\n    intro hdw\n    obtain ⟨t, rfl⟩ := hdw\n    have h5a2 : (5:ℤ) ∣ a ^ 2 := ⟨b ^ 2 + 2500 * t ^ 5, by linear_combination hw⟩\n    exact h5a (Int.Prime.dvd_pow' (by norm_num) h5a2)\n  have him : Odd ξ.im := ⟨γ, hγ⟩\n  have hcopz : IsCoprime ξ (conj ξ) := by\n    apply isCoprime_conj_half ξ him\n    · rw [hsA, hsB]; exact hab\n    · rw [hsA]; exact h5a\n  have h5b : (5:ℤ) ∣ b := dvd_trans ⟨5, by norm_num⟩ h25b\n  have hcong : (5 : Zphi) ∣ (ξ - ((α - γ : ℤ) : Zphi)) := by\n    refine (five_dvd_iff _).mpr ⟨?_, ?_⟩\n    · simp [hξ]\n    · simpa [hξ] using h5b\n  obtain ⟨β, hβ⟩ := eq_pow_five_of_conj_mul ξ w (α - γ) hcopz hnorm h5w hcong\n  have h16a : 16 * a =\n      sA β * ((sA β) ^ 4 + 50 * (sA β) ^ 2 * (sB β) ^ 2 + 125 * (sB β) ^ 4) := by\n    have h := sA_pow_five β\n    rw [← hβ, hsA] at h\n    exact h\n  have h16b : 16 * b =\n      5 * sB β * ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4) := by\n    have h := sB_pow_five β\n    rw [← hβ, hsB] at h\n    exact h\n  have hpar : sA β % 2 = sB β % 2 := sA_parity β\n  have hdodd : Odd (sB β) := by\n    rcases Int.even_or_odd (sB β) with he | ho\n    · exfalso\n      obtain ⟨d', hd'⟩ := he\n      have hce : Even (sA β) := by\n        rcases Int.even_or_odd (sA β) with h | h\n        · exact h\n        · exfalso; obtain ⟨k, hk⟩ := h; omega\n      obtain ⟨c', hc'⟩ := hce\n      have h32 : 16 * b = 32 * (5 * d' * (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4)) := by\n        rw [h16b, hc', hd']; ring\n      omega\n    · exact ho\n  have hcodd : Odd (sA β) := by\n    obtain ⟨dd, hdd⟩ := hdodd\n    rcases Int.even_or_odd (sA β) with he | ho\n    · exfalso; obtain ⟨k, hk⟩ := he; omega\n    · exact ho\n  have h5c : ¬(5:ℤ) ∣ sA β := by\n    intro h\n    apply h5a\n    have h516a : (5:ℤ) ∣ 16 * a := by rw [h16a]; exact h.mul_right _\n    rcases prime5.dvd_mul.mp h516a with h16 | ha5\n    · norm_num at h16\n    · exact ha5\n  have h5d : (5:ℤ) ∣ sB β := by\n    obtain ⟨b', hb'⟩ := h25b\n    have h16b' := h16b\n    rw [hb'] at h16b'\n    have hdq : sB β * ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4)\n        = 80 * b' := by\n      have h5eq : (5:ℤ) * (sB β * ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4))\n          = 5 * (80 * b') := by linear_combination -h16b'\n      exact mul_left_cancel₀ (by norm_num) h5eq\n    have h5dq : (5:ℤ) ∣ sB β * ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4) :=\n      ⟨16 * b', by rw [hdq]; ring⟩\n    rcases prime5.dvd_mul.mp h5dq with h | h\n    · exact h\n    · exfalso\n      obtain ⟨q, hq⟩ := h\n      have h5c4 : (5:ℤ) ∣ (sA β) ^ 4 :=\n        ⟨q - 2 * (sA β) ^ 2 * (sB β) ^ 2 - (sB β) ^ 4, by linear_combination hq⟩\n      exact h5c (Int.Prime.dvd_pow' (by norm_num) h5c4)\n  have hc0 : sA β ≠ 0 := by\n    intro h\n    have h16a' := h16a\n    rw [h] at h16a'\n    simp at h16a'\n    omega\n  have hQpos : 0 < (sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4 :=\n    quartic_pos (sB β) hc0\n  have hdpos : 0 < sB β := by\n    by_contra hle\n    push Not at hle\n    nlinarith [h16b, hbpos, hQpos, mul_nonpos_of_nonpos_of_nonneg hle hQpos.le]\n  have hcop_cd : IsCoprime (sA β) (sB β) := by\n    obtain ⟨k, hk⟩ := hcodd\n    have hc2 : IsCoprime (sA β) (2:ℤ) := ⟨1, -k, by rw [hk]; ring⟩\n    have hc16 : IsCoprime (sA β) (16:ℤ) := by\n      have h := hc2.pow_right (n := 4)\n      norm_num at h\n      exact h\n    obtain ⟨u, v, huv⟩ := hab\n    obtain ⟨x, y, hxy⟩ := hc16\n    refine ⟨x + y * (u * ((sA β) ^ 4 + 50 * (sA β) ^ 2 * (sB β) ^ 2 + 125 * (sB β) ^ 4)),\n            y * (v * 5 * ((sA β) ^ 4 + 10 * (sA β) ^ 2 * (sB β) ^ 2 + 5 * (sB β) ^ 4)), ?_⟩\n    linear_combination hxy + (16 * y) * huv - (y * u) * h16a - (y * v) * h16b\n  exact ⟨sA β, sB β, h16a, h16b, hcop_cd, hcodd, hdodd, h5c, h5d, hc0, hdpos⟩",
      "project": "Anthropic"
     },
     {
      "name": "isCoprime_conj_int",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L814-L857",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       814,
       857
      ],
      "statement": "theorem isCoprime_conj_int {a b : ℤ} (hab : IsCoprime a b) (ha : Odd a)\n    (hb : Even b) (h5 : ¬(5:ℤ) ∣ a) :\n    IsCoprime (ofPair a b) (conj (ofPair a b)) := by\n  have h5' : Prime (5:ℤ) := by norm_num\n  have ha5 : IsCoprime a (5:ℤ) := ((Prime.coprime_iff_not_dvd h5').mpr h5).symm\n  obtain ⟨u, v, huv⟩ := ha5.mul_right hab\n  have hNodd : Odd (a ^ 2 - 5 * b ^ 2) := by\n    obtain ⟨m, rfl⟩ := ha\n    obtain ⟨r, rfl⟩ := hb\n    exact ⟨2 * m ^ 2 + 2 * m - 10 * r ^ 2, by ring⟩\n  obtain ⟨k, hk⟩ := hNodd\n  have h2N : IsCoprime (2:ℤ) (a ^ 2 - 5 * b ^ 2) := ⟨-k, 1, by rw [hk]; ring⟩\n  obtain ⟨s, t, hst⟩ := h2N\n  set ξ := ofPair a b with hξ\n  have hsum : ξ + conj ξ = ((2 * a : ℤ) : Zphi) := by\n    (ext <;> simp [ofPair, hξ]); ring\n  have hdiff : ξ - conj ξ = ((2 * b : ℤ) : Zphi) * sqrt5 := by\n    (ext <;> simp [ofPair, sqrt5, hξ]); ring\n  have hmc : ξ * conj ξ = ((a ^ 2 - 5 * b ^ 2 : ℤ) : Zphi) := by\n    rw [mul_conj, norm_ofPair]\n  set p : Zphi := (u:Zphi) + (v:Zphi) * sqrt5 with hp\n  set q : Zphi := (u:Zphi) - (v:Zphi) * sqrt5 with hq\n  have hcomb : p * ξ + q * conj ξ = ((2:ℤ) : Zphi) := by\n    have e1 : p * ξ + q * conj ξ\n        = (u:Zphi) * (ξ + conj ξ) + (v:Zphi) * (ξ - conj ξ) * sqrt5 := by\n      rw [hp, hq]; ring\n    rw [e1, hsum, hdiff]\n    have e2 : (u:Zphi) * ((2*a:ℤ):Zphi) + (v:Zphi) * (((2*b:ℤ):Zphi) * sqrt5) * sqrt5\n        = (u:Zphi) * ((2*a:ℤ):Zphi) + (v:Zphi) * ((2*b:ℤ):Zphi) * (sqrt5 * sqrt5) := by ring\n    rw [e2, sqrt5_sq]\n    have huv2 : ((2 * (u * a + v * (5 * b)) : ℤ) : Zphi) = ((2:ℤ):Zphi) := by\n      rw [huv]; norm_num\n    calc (u:Zphi) * ((2*a:ℤ):Zphi) + (v:Zphi) * ((2*b:ℤ):Zphi) * 5\n        = ((2 * (u * a + v * (5 * b)) : ℤ) : Zphi) := by push_cast; ring\n      _ = ((2:ℤ):Zphi) := huv2\n  refine ⟨(s:Zphi) * p, (s:Zphi) * q + (t:Zphi) * ξ, ?_⟩\n  have hst' : ((s * 2 + t * (a ^ 2 - 5 * b ^ 2) : ℤ) : Zphi) = 1 := by\n    rw [hst]; norm_num\n  calc (s:Zphi) * p * ξ + ((s:Zphi) * q + (t:Zphi) * ξ) * conj ξ\n      = (s:Zphi) * (p * ξ + q * conj ξ) + (t:Zphi) * (ξ * conj ξ) := by ring\n    _ = (s:Zphi) * ((2:ℤ):Zphi) + (t:Zphi) * ((a ^ 2 - 5 * b ^ 2 : ℤ) : Zphi) := by\n        rw [hcomb, hmc]\n    _ = ((s * 2 + t * (a ^ 2 - 5 * b ^ 2) : ℤ) : Zphi) := by push_cast; ring\n    _ = 1 := hst'",
      "project": "Anthropic"
     },
     {
      "name": "isCoprime_conj_half",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L859-L881",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       859,
       881
      ],
      "statement": "theorem isCoprime_conj_half (z : Zphi) (_him : Odd z.im)\n    (hab : IsCoprime (sA z) (sB z)) (h5 : ¬(5:ℤ) ∣ sA z) :\n    IsCoprime z (conj z) := by\n  have h5' : Prime (5:ℤ) := by norm_num\n  have ha5 : IsCoprime (sA z) (5:ℤ) := ((Prime.coprime_iff_not_dvd h5').mpr h5).symm\n  have hab5 : IsCoprime (sA z) (5 * sB z) := ha5.mul_right hab\n  obtain ⟨u, v, huv⟩ := hab5\n  have h1 : z + conj z = ((sA z : ℤ) : Zphi) := by\n    (ext <;> simp [sA]); ring\n  have h2 : z - conj z = ((sB z : ℤ) : Zphi) * sqrt5 := by\n    (ext <;> simp [sB, sqrt5]); ring\n  refine ⟨(u:Zphi) + (v:Zphi) * sqrt5, (u:Zphi) - (v:Zphi) * sqrt5, ?_⟩\n  have key : ((u:Zphi) + (v:Zphi) * sqrt5) * z + ((u:Zphi) - (v:Zphi) * sqrt5) * conj z\n      = (u:Zphi) * ((sA z : ℤ) : Zphi) + (v:Zphi) * (((sB z : ℤ) : Zphi) * sqrt5) * sqrt5 := by\n    rw [← h1, ← h2]; ring\n  have huv' : ((u * sA z + v * (5 * sB z) : ℤ) : Zphi) = 1 := by\n    rw [huv]; norm_num\n  rw [key]\n  calc (u:Zphi) * ((sA z : ℤ) : Zphi) + (v:Zphi) * (((sB z : ℤ) : Zphi) * sqrt5) * sqrt5\n      = (u:Zphi) * ((sA z : ℤ) : Zphi) + (v:Zphi) * ((sB z : ℤ) : Zphi) * (sqrt5 * sqrt5) := by ring\n    _ = (u:Zphi) * ((sA z : ℤ) : Zphi) + (v:Zphi) * ((sB z : ℤ) : Zphi) * 5 := by rw [sqrt5_sq]\n    _ = ((u * sA z + v * (5 * sB z) : ℤ) : Zphi) := by push_cast; ring\n    _ = 1 := huv'",
      "project": "Anthropic"
     },
     {
      "name": "eq_pow_five_of_conj_mul",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L953-L964",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       953,
       964
      ],
      "statement": "theorem eq_pow_five_of_conj_mul (z : Zphi) (w a : ℤ)\n    (hcop : IsCoprime z (conj z)) (hw : norm z = w ^ 5) (h5w : ¬(5:ℤ) ∣ w)\n    (hcong : (5 : Zphi) ∣ (z - (a : Zphi))) :\n    ∃ β : Zphi, z = β ^ 5 := by\n  obtain ⟨ε, β, hε, hz⟩ := eq_unit_mul_pow_five z w hcop hw\n  have hn : ¬(5:ℤ) ∣ norm z := by\n    rw [hw]\n    intro hd\n    exact h5w (Int.Prime.dvd_pow' (by norm_num) hd)\n  obtain ⟨m, hm⟩ := unit_congruent_of_pow z ε β a hz hcong hn\n  obtain ⟨v, hv, hev⟩ := eq_pow_five_of_isUnit_of_congruent ε hε m hm\n  exact ⟨v * β, by rw [hz, hev]; ring⟩",
      "project": "Anthropic"
     }
    ]
   },
   "start5": {
    "ti": "The first pair",
    "st": "<p>Write <span class=\"m\">(h,L)=(2,1)</span> if the even base is divisible by five and <span class=\"m\">(1,16)</span> otherwise. Seek coprime <span class=\"m\">c,d</span> with <span class=\"m\">c</span> odd, <span class=\"nw\"><span class=\"m\">5\\nmid c</span>,</span> <span class=\"nw\"><span class=\"m\">5\\mid d</span>,</span> <span class=\"m\">d&gt;0</span> and <span class=\"m\">d</span> respectively even or odd, for which</p><div class=\"dm\">h\\cdot5^e d,\\qquad Q(c,d)/L</div><p>are fifth powers for some integer <span class=\"nw\"><span class=\"m\">e\\ge0</span>.</span> There is such a pair with <span class=\"nw\"><span class=\"m\">e=4</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">two factorizations</a> yield fifth powers <span class=\"m\">h\\cdot5^2r</span> and <span class=\"nw\"><span class=\"m\">P(q,r)/L</span>.</span> Here <span class=\"m\">q,r</span> are coprime, <span class=\"nw\"><span class=\"m\">r\\ne0</span>,</span> <span class=\"m\">5\\mid r</span> and <span class=\"nw\"><span class=\"m\">5\\nmid q</span>.</span> Use</p><div class=\"dm\">P(q,r)=(q^2+25r^2)^2-5(10r^2)^2.</div><p>Apply the <a class=\"r\" href=\"#p=norm5\" data-n=\"norm5\">extraction lemma</a> to <span class=\"m\">(q^2+25r^2,10r^2)</span> in (i) and <span class=\"m\">((q^2+25r^2)/2,5r^2)</span> in (ii). In (ii) the norm expression <span class=\"m\">a^2-5b^2</span> is <span class=\"nw\"><span class=\"m\">P(q,r)/4</span>,</span> four times the given fifth power. The first entry is odd and prime to the second, and <span class=\"m\">25</span> divides the second. The lemma gives <span class=\"nw\"><span class=\"m\">hr^2=dQ(c,d)/L</span>.</span> Thus</p><div class=\"dm\">(h\\cdot 5^2r)^2=(h\\cdot5^4 d)Q(c,d)/L.</div><p>The quartic is prime to <span class=\"m\">5d</span> and is odd in (i). The factors are coprime and therefore individually fifth powers.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "Desc1",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1254-L1271",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1254,
       1271
      ],
      "statement": "structure Desc1 where\n\n  c : ℤ\n\n  d : ℤ\n\n  e : ℕ\n  hcop : IsCoprime c d\n  hodd : Odd c\n  heven : Even d\n  h5c : ¬(5:ℤ) ∣ c\n  h5d : (5:ℤ) ∣ d\n  hc0 : c ≠ 0\n  hd0 : 0 < d\n\n  hside : IsFifthPower (2 * 5 ^ e * d)\n\n  hquartic : IsFifthPower (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4)",
      "project": "Anthropic"
     },
     {
      "name": "Desc2",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1568-L1584",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1568,
       1584
      ],
      "statement": "structure Desc2 where\n\n  c : ℤ\n\n  d : ℤ\n\n  e : ℕ\n  hcop : IsCoprime c d\n  hcodd : Odd c\n  hdodd : Odd d\n  h5c : ¬(5:ℤ) ∣ c\n  h5d : (5:ℤ) ∣ d\n  hd0 : 0 < d\n\n  hside : IsFifthPower (5 ^ e * d)\n\n  hquartic : ∃ w : ℤ, c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4 = 16 * w ^ 5",
      "project": "Anthropic"
     },
     {
      "name": "first_instance",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1379-L1456",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1379,
       1456
      ],
      "statement": "theorem first_instance {q r : ℤ} (hcop : IsCoprime q r) (hpar : Odd (q + r))\n    (h5q : ¬(5:ℤ) ∣ q) (h5r : (5:ℤ) ∣ r) (hr0 : r ≠ 0)\n    (hside : IsFifthPower (2 * 5 ^ 2 * r))\n    (hquart : IsFifthPower (q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4)) :\n    Nonempty Desc1 := by\n  have p5 : Prime (5:ℤ) := by norm_num\n\n  have haodd : Odd (q ^ 2 + 25 * r ^ 2) := by\n    obtain ⟨k, hk⟩ := hpar\n    rcases Int.even_or_odd q with ⟨m, hm⟩ | ⟨m, hm⟩ <;>\n      rcases Int.even_or_odd r with ⟨n, hn⟩ | ⟨n, hn⟩\n    · omega\n    · exact ⟨2 * m ^ 2 + 50 * n ^ 2 + 50 * n + 12, by subst hm hn; ring⟩\n    · exact ⟨2 * m ^ 2 + 2 * m + 50 * n ^ 2, by subst hm hn; ring⟩\n    · omega\n\n  have hab : IsCoprime (q ^ 2 + 25 * r ^ 2) (10 * r ^ 2) := by\n    have h2 : IsCoprime (q ^ 2 + 25 * r ^ 2) 2 := by\n      obtain ⟨t, ht⟩ := haodd\n      exact ⟨1, -t, by rw [ht]; ring⟩\n    have h5' : IsCoprime (q ^ 2 + 25 * r ^ 2) (5:ℤ) := by\n      have hq5 : IsCoprime (5:ℤ) (q ^ 2) :=\n        (p5.coprime_iff_not_dvd).mpr fun h => h5q (p5.dvd_of_dvd_pow h)\n      have h := hq5.add_mul_left_right (5 * r ^ 2)\n      have he : q ^ 2 + 5 * (5 * r ^ 2) = q ^ 2 + 25 * r ^ 2 := by ring\n      rw [he] at h\n      exact h.symm\n    have hr2 : IsCoprime (q ^ 2 + 25 * r ^ 2) (r ^ 2) :=\n      (hcop.pow).add_mul_right_left 25\n    have h := (h2.mul_right h5').mul_right hr2\n    have he : ((2:ℤ) * 5) * r ^ 2 = 10 * r ^ 2 := by norm_num\n    rwa [he] at h\n  have h5a : ¬(5:ℤ) ∣ (q ^ 2 + 25 * r ^ 2) := by\n    intro h\n    have h25 : (5:ℤ) ∣ 25 * r ^ 2 := ⟨5 * r ^ 2, by ring⟩\n    have h1 : (5:ℤ) ∣ q ^ 2 := by\n      have := dvd_sub h h25\n      simpa using this\n    exact h5q (p5.dvd_of_dvd_pow h1)\n  have h25b : (25:ℤ) ∣ 10 * r ^ 2 := by\n    obtain ⟨s, hs⟩ := h5r\n    exact ⟨10 * s ^ 2, by rw [hs]; ring⟩\n  have hbpos : 0 < 10 * r ^ 2 := by positivity\n  obtain ⟨w, hw⟩ := hquart\n  have hw' : (q ^ 2 + 25 * r ^ 2) ^ 2 - 5 * (10 * r ^ 2) ^ 2 = w ^ 5 := by\n    rw [← quartic_eq_sq_sub_five_sq]; exact hw\n  obtain ⟨c, d, -, hbd, hcd, hodd, heven, h5c, h5d, hc0, hd0⟩ :=\n    key_lemma_int hab haodd ⟨5 * r ^ 2, by ring⟩ h5a h25b hbpos hw'\n\n  obtain ⟨s, hs⟩ := hside\n  have key : (2 * 5 ^ 4 * d) * (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) =\n      (s ^ 2) ^ 5 := by\n    linear_combination (50 * r + s ^ 5) * hs + (-250 : ℤ) * hbd\n  have hQodd : Odd (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n    obtain ⟨m, hm⟩ := hodd\n    obtain ⟨n, hn⟩ := heven\n    exact ⟨8 * m ^ 4 + 16 * m ^ 3 + 12 * m ^ 2 + 4 * m + 80 * m ^ 2 * n ^ 2 +\n      80 * m * n ^ 2 + 20 * n ^ 2 + 40 * n ^ 4, by subst hm hn; ring⟩\n  have hUV : IsCoprime (2 * 5 ^ 4 * d) (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n    have h2Q : IsCoprime (2:ℤ) (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n      obtain ⟨t, ht⟩ := hQodd\n      exact ⟨-t, 1, by rw [ht]; ring⟩\n    have h5Q : IsCoprime (5:ℤ) (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n      have hc5 : IsCoprime (5:ℤ) (c ^ 4) :=\n        (p5.coprime_iff_not_dvd).mpr fun h => h5c (p5.dvd_of_dvd_pow h)\n      have h := hc5.add_mul_left_right (2 * c ^ 2 * d ^ 2 + d ^ 4)\n      have he : c ^ 4 + 5 * (2 * c ^ 2 * d ^ 2 + d ^ 4) =\n          c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4 := by ring\n      rwa [he] at h\n    have hdQ : IsCoprime d (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n      have h := (hcd.symm.pow_right (n := 4)).add_mul_left_right\n        (10 * c ^ 2 * d + 5 * d ^ 3)\n      have he : c ^ 4 + d * (10 * c ^ 2 * d + 5 * d ^ 3) =\n          c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4 := by ring\n      rwa [he] at h\n    exact (h2Q.mul_left (h5Q.pow_left (m := 4))).mul_left hdQ\n  obtain ⟨hP1, hP2⟩ := int_pow_pow_of_coprime_of_mul_eq_pow hUV key\n  exact ⟨⟨c, d, 4, hcd, hodd, heven, h5c, h5d, hc0, hd0, hP1, hP2⟩⟩",
      "project": "Anthropic"
     },
     {
      "name": "first_instance_odd",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1695-L1774",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1695,
       1774
      ],
      "statement": "theorem first_instance_odd {q r : ℤ} (hcop : IsCoprime q r) (hq : Odd q)\n    (hr : Odd r) (h5q : ¬(5:ℤ) ∣ q) (h5r : (5:ℤ) ∣ r)\n    (hside : IsFifthPower (5 ^ 2 * r))\n    (hquart : ∃ w : ℤ, q ^ 4 + 50 * q ^ 2 * r ^ 2 + 125 * r ^ 4 = 16 * w ^ 5) :\n    Nonempty Desc2 := by\n  have p5 : Prime (5 : ℤ) := by norm_num\n  obtain ⟨m, hm⟩ := hq\n  obtain ⟨n, hn⟩ := hr\n\n  obtain ⟨a, ha_def⟩ : ∃ a : ℤ, a = 2 * m ^ 2 + 2 * m + 50 * n ^ 2 + 50 * n + 13 :=\n    ⟨_, rfl⟩\n  have ha : 2 * a = q ^ 2 + 25 * r ^ 2 := by rw [ha_def, hm, hn]; ring\n  have haodd : Odd a := ⟨m ^ 2 + m + 25 * n ^ 2 + 25 * n + 6, by rw [ha_def]; ring⟩\n  have hbodd : Odd (5 * r ^ 2) := ⟨10 * n ^ 2 + 10 * n + 2, by rw [hn]; ring⟩\n\n  have h5a : ¬(5:ℤ) ∣ a := by\n    intro h\n    have hq2 : q ^ 2 = 2 * a - 25 * r ^ 2 := by linear_combination -ha\n    have h1 : (5:ℤ) ∣ q ^ 2 := by\n      rw [hq2]\n      exact dvd_sub (h.mul_left 2) ⟨5 * r ^ 2, by ring⟩\n    exact h5q (p5.dvd_of_dvd_pow h1)\n\n  have har : IsCoprime a r := by\n    obtain ⟨u, v, huv⟩ := hcop\n    exact ⟨2 * u ^ 2, 2 * u * v * q + v ^ 2 * r - 25 * u ^ 2 * r, by\n      linear_combination u ^ 2 * ha + (u * q + v * r + 1) * huv⟩\n  have hab : IsCoprime a (5 * r ^ 2) :=\n    ((p5.coprime_iff_not_dvd.mpr h5a).symm).mul_right har.pow_right\n  have h25b : (25:ℤ) ∣ 5 * r ^ 2 := by\n    obtain ⟨r', hr'⟩ := h5r\n    exact ⟨5 * r' ^ 2, by rw [hr']; ring⟩\n  have hr0 : r ≠ 0 := by rw [hn]; omega\n  have hbpos : 0 < 5 * r ^ 2 := by positivity\n\n  obtain ⟨w, hw⟩ := hquart\n  have h4w : 4 * (a ^ 2 - 5 * (5 * r ^ 2) ^ 2) = 4 * (4 * w ^ 5) := by\n    linear_combination (2 * a + q ^ 2 + 25 * r ^ 2) * ha + hw\n  have hw4 : a ^ 2 - 5 * (5 * r ^ 2) ^ 2 = 4 * w ^ 5 :=\n    mul_left_cancel₀ (by norm_num : (4:ℤ) ≠ 0) h4w\n\n  obtain ⟨c, d, -, h16b, hcd, hcodd, hdodd, h5c, h5d, -, hd0⟩ :=\n    key_lemma_half hab haodd hbodd h5a h25b hbpos hw4\n\n  have hmodcd : (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) % 32 = 16 :=\n    quartic_mod_32 hcodd hdodd\n  obtain ⟨k, hk⟩ : ∃ k : ℤ, c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4 = 16 * k :=\n    ⟨(c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) / 16, by omega⟩\n\n  have h80 : (80:ℤ) * (r ^ 2) = 80 * (d * k) := by\n    linear_combination h16b + 5 * d * hk\n  have hrk2 : r ^ 2 = d * k := mul_left_cancel₀ (by norm_num : (80:ℤ) ≠ 0) h80\n\n  obtain ⟨s, hs⟩ := hside\n  have key : 5 ^ 4 * d * k = (s ^ 2) ^ 5 := by\n    linear_combination (5 ^ 2 * r + s ^ 5) * hs - 625 * hrk2\n  have h5X : ¬(5:ℤ) ∣ (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n    intro h\n    have h1 : (5:ℤ) ∣ c ^ 4 := by\n      have hrw : c ^ 4 =\n          (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) -\n            5 * (2 * c ^ 2 * d ^ 2 + d ^ 4) := by ring\n      rw [hrw]\n      exact dvd_sub h ⟨2 * c ^ 2 * d ^ 2 + d ^ 4, rfl⟩\n    exact h5c (p5.dvd_of_dvd_pow h1)\n  have h5k : ¬(5:ℤ) ∣ k := fun h => h5X (by rw [hk]; exact h.mul_left 16)\n  have hdX : IsCoprime d (c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4) := by\n    have h1 : IsCoprime d (c ^ 4) := hcd.symm.pow_right\n    have h2 := h1.add_mul_left_right (10 * c ^ 2 * d + 5 * d ^ 3)\n    have hrw : c ^ 4 + 10 * c ^ 2 * d ^ 2 + 5 * d ^ 4 =\n        c ^ 4 + d * (10 * c ^ 2 * d + 5 * d ^ 3) := by ring\n    rw [hrw]; exact h2\n  have hdk : IsCoprime d k :=\n    hdX.of_isCoprime_of_dvd_right ⟨16, by linear_combination hk⟩\n  have hcop'' : IsCoprime (5 ^ 4 * d) k :=\n    ((p5.coprime_iff_not_dvd.mpr h5k).pow_left).mul_left hdk\n  obtain ⟨hside', hkfifth⟩ := int_pow_pow_of_coprime_of_mul_eq_pow hcop'' key\n  obtain ⟨w', hw'⟩ := hkfifth\n  exact ⟨⟨c, d, 4, hcd, hcodd, hdodd, h5c, h5d, hd0, hside',\n    ⟨w', by rw [hk, hw']⟩⟩⟩",
      "project": "Anthropic"
     }
    ]
   },
   "step5": {
    "ti": "Repeating the extraction",
    "st": "<p>Given a pair <span class=\"m\">c,d</span> with <a class=\"r\" href=\"#p=start5\" data-n=\"start5\">the two fifth powers</a> at exponent <span class=\"nw\"><span class=\"m\">e</span>,</span> there is another such pair <span class=\"m\">c',d'</span> at exponent <span class=\"m\">2e+1</span> satisfying</p><div class=\"dm\">h d^2=5d'Q(c',d')/L.</div>",
    "pf": [
     {
      "html": "<p>Use the other quartic, now with the identity</p><div class=\"dm\">Q(c,d)=(c^2+5d^2)^2-5(2d^2)^2.</div><p>Apply the <a class=\"r\" href=\"#p=norm5\" data-n=\"norm5\">extraction lemma</a> to <span class=\"m\">(c^2+5d^2,2d^2)</span> in (i) and <span class=\"m\">((c^2+5d^2)/2,d^2)</span> in (ii). The first entry is odd and prime to five. The second is positive and divisible by <span class=\"nw\"><span class=\"m\">25</span>,</span> and the entries are coprime. In (ii) <span class=\"nw\"><span class=\"m\">a^2-5b^2=Q(c,d)/4</span>,</span> four times the given fifth power.</p><p>The second coefficient gives the claimed equality. Consequently</p><div class=\"dm\">(h\\cdot5^e d)^2=(h\\cdot5^{2e+1}d')Q(c',d')/L.</div><p>As before, the factors on the right are coprime and hence fifth powers. The new exponent increases, which is why the descent uses <span class=\"nw\"><span class=\"m\">d</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "desc1_step",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1469-L1541",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1469,
       1541
      ],
      "statement": "theorem desc1_step (D : Desc1) : ∃ D' : Desc1, D'.d < D.d := by\n  obtain ⟨c, d, e, hcop, hodd, heven, h5c, h5d, hc0, hd0, hside, hquartic⟩ := D\n  have p5 : Prime (5:ℤ) := by norm_num\n\n  have hab : IsCoprime (c ^ 2 + 5 * d ^ 2) (2 * d ^ 2) :=\n    isCoprime_UV hcop hodd heven h5c\n  have haodd : Odd (c ^ 2 + 5 * d ^ 2) := by\n    obtain ⟨m, hm⟩ := hodd\n    obtain ⟨n, hn⟩ := heven\n    exact ⟨2 * m ^ 2 + 2 * m + 10 * n ^ 2, by subst hm hn; ring⟩\n  have h5U : ¬(5:ℤ) ∣ (c ^ 2 + 5 * d ^ 2) := by\n    intro h\n    have h1 : (5:ℤ) ∣ c ^ 2 := by\n      have h5d2 : (5:ℤ) ∣ 5 * d ^ 2 := ⟨d ^ 2, rfl⟩\n      have := dvd_sub h h5d2\n      simpa using this\n    exact h5c (p5.dvd_of_dvd_pow h1)\n  have h25V : (25:ℤ) ∣ 2 * d ^ 2 := by\n    obtain ⟨t, ht⟩ := h5d\n    exact ⟨2 * t ^ 2, by rw [ht]; ring⟩\n  have hVpos : 0 < 2 * d ^ 2 := by nlinarith [hd0]\n  obtain ⟨w, hw⟩ := hquartic\n  have hw' : (c ^ 2 + 5 * d ^ 2) ^ 2 - 5 * (2 * d ^ 2) ^ 2 = w ^ 5 := by\n    rw [← quartic_eq_sq_sub_five_sq']; exact hw\n  obtain ⟨c', d', -, hbd, hcd', hodd', heven', h5c', h5d', hc0', hd0'⟩ :=\n    key_lemma_int hab haodd ⟨d ^ 2, by ring⟩ h5U h25V hVpos hw'\n\n  obtain ⟨s, hs⟩ := hside\n  have key : (2 * 5 ^ (2 * e + 1) * d') *\n      (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4) = (s ^ 2) ^ 5 := by\n    linear_combination (2 * 5 ^ e * d + s ^ 5) * hs +\n      (-(2 * 5 ^ (2 * e) : ℤ)) * hbd\n  have hQodd : Odd (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4) := by\n    obtain ⟨m, hm⟩ := hodd'\n    obtain ⟨n, hn⟩ := heven'\n    exact ⟨8 * m ^ 4 + 16 * m ^ 3 + 12 * m ^ 2 + 4 * m + 80 * m ^ 2 * n ^ 2 +\n      80 * m * n ^ 2 + 20 * n ^ 2 + 40 * n ^ 4, by subst hm hn; ring⟩\n  have hUV : IsCoprime (2 * 5 ^ (2 * e + 1) * d')\n      (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4) := by\n    have h2Q : IsCoprime (2:ℤ) (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4) := by\n      obtain ⟨t, ht⟩ := hQodd\n      exact ⟨-t, 1, by rw [ht]; ring⟩\n    have h5Q : IsCoprime (5:ℤ) (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4) := by\n      have hc5 : IsCoprime (5:ℤ) (c' ^ 4) :=\n        (p5.coprime_iff_not_dvd).mpr fun h => h5c' (p5.dvd_of_dvd_pow h)\n      have h := hc5.add_mul_left_right (2 * c' ^ 2 * d' ^ 2 + d' ^ 4)\n      have he : c' ^ 4 + 5 * (2 * c' ^ 2 * d' ^ 2 + d' ^ 4) =\n          c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4 := by ring\n      rwa [he] at h\n    have hdQ : IsCoprime d' (c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4) := by\n      have h := (hcd'.symm.pow_right (n := 4)).add_mul_left_right\n        (10 * c' ^ 2 * d' + 5 * d' ^ 3)\n      have he : c' ^ 4 + d' * (10 * c' ^ 2 * d' + 5 * d' ^ 3) =\n          c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4 := by ring\n      rwa [he] at h\n    exact (h2Q.mul_left (h5Q.pow_left (m := 2 * e + 1))).mul_left hdQ\n  obtain ⟨hP1, hP2⟩ := int_pow_pow_of_coprime_of_mul_eq_pow hUV key\n\n  have hd'lt : d' < d := by\n    have h1 : 1 ≤ c' ^ 2 := by rcases lt_or_gt_of_ne hc0' with h | h <;> nlinarith\n    have hQge : 5 * d' ^ 4 + 1 ≤ c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4 := by\n      nlinarith [sq_nonneg (c' * d'), sq_nonneg (c' ^ 2)]\n    have h2 : 25 * d' ^ 5 + 5 * d' ≤ 2 * d ^ 2 := by\n      rw [hbd]\n      nlinarith [hd0', hQge]\n    by_contra hle\n    push Not at hle\n    have hd1 : (1:ℤ) ≤ d' := by omega\n    have h3 : d ^ 2 ≤ d' ^ 2 := pow_le_pow_left₀ (le_of_lt hd0) hle 2\n    have h4 : d' ^ 2 ≤ d' ^ 5 := pow_le_pow_right₀ hd1 (by norm_num)\n    linarith [sq_nonneg d']\n  exact ⟨⟨c', d', 2 * e + 1, hcd', hodd', heven', h5c', h5d', hc0', hd0',\n    hP1, hP2⟩, hd'lt⟩",
      "project": "Anthropic"
     },
     {
      "name": "desc2_step",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1786-L1879",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1786,
       1879
      ],
      "statement": "theorem desc2_step (D : Desc2) : ∃ D' : Desc2, D'.d < D.d := by\n  obtain ⟨c, d, e, hcd, hcodd, hdodd, h5c, h5d, hd0, hside, hquartic⟩ := D\n  have h5 : Prime (5:ℤ) := by norm_num\n  obtain ⟨j, hj⟩ := id hcodd\n  obtain ⟨l, hl⟩ := id hdodd\n\n  obtain ⟨A, hAval⟩ : ∃ A : ℤ, A = 2*j^2 + 2*j + 10*l^2 + 10*l + 3 := ⟨_, rfl⟩\n  have hA : 2 * A = c ^ 2 + 5 * d ^ 2 := by rw [hAval, hj, hl]; ring\n  have hAodd : Odd A := ⟨j^2 + j + 5*l^2 + 5*l + 1, by rw [hAval]; ring⟩\n  have hBodd : Odd (d ^ 2) := hdodd.pow\n  have hcopAB : IsCoprime A (d ^ 2) := isCoprime_AB hcd hcodd hdodd h5c hA\n  have h5A : ¬(5:ℤ) ∣ A := by\n    intro h5a\n    obtain ⟨t, ht⟩ := h5a\n    have hc2 : (5:ℤ) ∣ c ^ 2 := ⟨2*t - d^2, by linarith [hA]⟩\n    exact h5c (h5.dvd_of_dvd_pow hc2)\n  have h25B : (25:ℤ) ∣ d ^ 2 := by\n    obtain ⟨s, hs⟩ := h5d\n    exact ⟨s ^ 2, by rw [hs]; ring⟩\n  have hB0 : 0 < d ^ 2 := pow_pos hd0 2\n  obtain ⟨w, hwq⟩ := hquartic\n  have h4 : 4 * (A ^ 2 - 5 * (d ^ 2) ^ 2) = 4 * (4 * w ^ 5) := by\n    linear_combination (2*A + c^2 + 5*d^2) * hA + hwq\n  have hw5 : A ^ 2 - 5 * (d ^ 2) ^ 2 = 4 * w ^ 5 := by linarith\n\n  obtain ⟨c', d', h16A, h16B, hcd', hcodd', hdodd', h5c', h5d', hc0', hd0'⟩ :=\n    key_lemma_half hcopAB hAodd hBodd h5A h25B hB0 hw5\n\n  obtain ⟨Q, hQdef⟩ : ∃ Q : ℤ, Q = c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4 :=\n    ⟨_, rfl⟩\n  rw [← hQdef] at h16B\n  have hQ32 : Q % 32 = 16 := by rw [hQdef]; exact quartic_mod_32 hcodd' hdodd'\n  obtain ⟨k, hk⟩ : ∃ k : ℤ, Q = 32 * k + 16 := ⟨Q / 32, by omega⟩\n  obtain ⟨Q₁, hQ₁val⟩ : ∃ q : ℤ, q = 2 * k + 1 := ⟨_, rfl⟩\n  have hQ16 : Q = 16 * Q₁ := by rw [hQ₁val]; omega\n\n  have hd2 : d ^ 2 = 5 * d' * Q₁ :=\n    mul_left_cancel₀ (by norm_num : (16:ℤ) ≠ 0)\n      (by linear_combination h16B + 5 * d' * hQ16)\n\n  obtain ⟨m, hm⟩ := hside\n  have hprod : 5 ^ (2*e+1) * d' * Q₁ = (m ^ 2) ^ 5 := by\n    have h1 : (5 ^ e * d) ^ 2 = (m ^ 2) ^ 5 := by rw [hm]; ring\n    rw [← h1, mul_pow, hd2]; ring\n\n  have hdQ : IsCoprime d' Q₁ := by\n    have h1 : IsCoprime d' (c' ^ 4) := hcd'.symm.pow_right\n    have h2 : IsCoprime d' (16 * Q₁) := by\n      rw [← hQ16, hQdef,\n        show c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4\n            = c' ^ 4 + d' * (10 * c' ^ 2 * d' + 5 * d' ^ 3) by ring]\n      exact h1.add_mul_left_right _\n    exact h2.of_mul_right_right\n  have h5Q : ¬(5:ℤ) ∣ Q₁ := by\n    intro hdvd\n    apply h5c'\n    obtain ⟨t, ht⟩ := hdvd\n    have hQeq : c' ^ 4 + 10 * c' ^ 2 * d' ^ 2 + 5 * d' ^ 4 = 16 * Q₁ := by\n      rw [← hQdef]; exact hQ16\n    have h5c4 : (5:ℤ) ∣ c' ^ 4 :=\n      ⟨16 * t - 2 * c' ^ 2 * d' ^ 2 - d' ^ 4, by linarith [hQeq]⟩\n    exact h5.dvd_of_dvd_pow h5c4\n  have hcop5 : IsCoprime ((5:ℤ) ^ (2*e+1) * d') Q₁ :=\n    ((h5.coprime_iff_not_dvd.mpr h5Q).pow_left).mul_left hdQ\n\n  have hside' : IsFifthPower (5 ^ (2*e+1) * d') :=\n    int_pow_of_coprime_of_mul_eq_pow hcop5 hprod\n  obtain ⟨w', hw'⟩ : IsFifthPower Q₁ :=\n    int_pow_of_coprime_of_mul_eq_pow hcop5.symm (by rw [mul_comm]; exact hprod)\n  refine ⟨⟨c', d', 2*e+1, hcd', hcodd', hdodd', h5c', h5d', hd0', hside',\n    ⟨w', by rw [← hQdef, hQ16, hw']⟩⟩, ?_⟩\n\n  show d' < d\n  by_contra hnot\n  have hle : d ≤ d' := not_lt.mp hnot\n  have hd1 : (1:ℤ) ≤ d := by omega\n  have hd'1 : (1:ℤ) ≤ d' := by omega\n  have hc'1 : (1:ℤ) ≤ c' ^ 2 := by nlinarith [Int.one_le_abs hc0', sq_abs c']\n  have hQlow : 5 * d' ^ 4 + 10 * d' ^ 2 + 1 ≤ Q := by\n    have h4' : (1:ℤ) ≤ c' ^ 4 := by nlinarith [hc'1]\n    have hmid : 10 * d' ^ 2 ≤ 10 * c' ^ 2 * d' ^ 2 := by\n      nlinarith [hc'1, sq_nonneg d']\n    rw [hQdef]\n    linarith [h4', hmid]\n  have hd35 : d ^ 5 ≤ d' ^ 5 := pow_le_pow_left₀ hd0.le hle 5\n  have hd'31 : (1:ℤ) ≤ d' ^ 3 := one_le_pow₀ hd'1\n  have h25 : d ^ 2 ≤ d ^ 5 := by\n    have hd31 : (1:ℤ) ≤ d ^ 3 := one_le_pow₀ hd1\n    nlinarith [hd31, pow_pos hd0 2]\n  have hmul : 5 * d' * (5 * d' ^ 4 + 10 * d' ^ 2 + 1) ≤ 5 * d' * Q :=\n    mul_le_mul_of_nonneg_left hQlow (by linarith)\n  have hbig : 25 * d' ^ 5 + 50 * d' ^ 3 + 5 * d' ≤ 16 * d ^ 2 := by\n    linarith [hmul, h16B]\n  linarith [hbig, hd35, h25, hd'31, hd'1, pow_pos hd0 2]",
      "project": "Anthropic"
     }
    ]
   },
   "drop5": {
    "ti": "Why the second coordinate decreases",
    "st": "<p>Every admissible pair produces one with a strictly smaller positive second coordinate.</p>",
    "pf": [
     {
      "html": "<p>The <a class=\"r\" href=\"#p=step5\" data-n=\"step5\">second extraction</a> gives <span class=\"nw\"><span class=\"m\">hLd^2=5d'Q(c',d')</span>,</span> where <span class=\"m\">hL</span> is <span class=\"m\">2</span> or <span class=\"nw\"><span class=\"m\">16</span>.</span> All terms of <span class=\"m\">Q(c',d')</span> are nonnegative, so</p><div class=\"dm\">25(d')^5\\le 5d'Q(c',d')=hLd^2\\le16d^2.</div><p>If <span class=\"nw\"><span class=\"m\">d'\\ge d\\ge1</span>,</span> the left side is at least <span class=\"nw\"><span class=\"m\">25d^2</span>,</span> which is impossible. Thus <span class=\"nw\"><span class=\"m\">0&lt;d'&lt;d</span>.</span> A pair with least positive <span class=\"m\">d</span> cannot exist.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "desc1_false",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1543-L1553",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1543,
       1553
      ],
      "statement": "theorem desc1_false : ¬ Nonempty Desc1 := by\n  rintro ⟨D⟩\n  have key : ∀ n : ℕ, ∀ D : Desc1, D.d.toNat ≤ n → False := by\n    intro n\n    induction n with\n    | zero => intro D hD; have := D.hd0; omega\n    | succ n ih =>\n      intro D hD\n      obtain ⟨D', hlt⟩ := desc1_step D\n      exact ih D' (by have := D'.hd0; omega)\n  exact key D.d.toNat D le_rfl",
      "project": "Anthropic"
     },
     {
      "name": "desc2_false",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1881-L1891",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1881,
       1891
      ],
      "statement": "theorem desc2_false : ¬ Nonempty Desc2 := by\n  rintro ⟨D₀⟩\n  have key : ∀ n : ℕ, ∀ D : Desc2, D.d.toNat = n → False := by\n    intro n\n    induction n using Nat.strong_induction_on with\n    | _ n ih =>\n      intro D hD\n      obtain ⟨D', hlt⟩ := desc2_step D\n      have h1 := D'.hd0\n      exact ih D'.d.toNat (by omega) D' rfl\n  exact key D₀.d.toNat D₀ rfl",
      "project": "Anthropic"
     },
     {
      "name": "case_two_even",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1555-L1561",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1555,
       1561
      ],
      "statement": "theorem case_two_even {x y z : ℤ} (hz0 : z ≠ 0) (hx : Odd x) (hy : Odd y)\n    (hcop : IsCoprime x y) (h5 : (5:ℤ) ∣ z) :\n    x ^ 5 + y ^ 5 ≠ z ^ 5 := by\n  intro heq\n  obtain ⟨q, r, hc, hpar, h5q, h5r, hr0, hside, hquart⟩ :=\n    shape_extraction hz0 hx hy hcop h5 heq\n  exact desc1_false (first_instance hc hpar h5q h5r hr0 hside hquart)",
      "project": "Anthropic"
     },
     {
      "name": "case_two_odd",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/anthropics/fermats-last-theorem/blob/6e837e75355538c7f80bab5b956861e86c4eacc2/P2M/Sol/S_fermatLastTheoremFive.lean#L1893-L1899",
      "file": "S_fermatLastTheoremFive.lean",
      "lines": [
       1893,
       1899
      ],
      "statement": "theorem case_two_odd {x y z : ℤ} (hx0 : x ≠ 0) (_hxodd : Odd x) (hy : Odd y)\n    (hz : Even z) (hcopyz : IsCoprime y z) (h5x : (5:ℤ) ∣ x) :\n    x ^ 5 + y ^ 5 ≠ z ^ 5 := by\n  intro heq\n  obtain ⟨q, r, hcop, hq, hr, h5q, h5r, hside, hquart⟩ :=\n    shape_extraction_odd hx0 hy hz hcopyz h5x heq\n  exact desc2_false (first_instance_odd hcop hq hr h5q h5r hside hquart)",
      "project": "Anthropic"
     }
    ]
   }
  },
  "macros": {
   "\\N": "\\mathbb{N}",
   "\\Q": "\\mathbb{Q}",
   "\\Z": "\\mathbb{Z}",
   "\\R": "\\mathbb{R}",
   "\\C": "\\mathbb{C}",
   "\\abs": "\\lvert#1\\rvert",
   "\\norm": "\\lVert#1\\rVert",
   "\\ord": "\\operatorname{ord}",
   "\\dd": "\\,\\mathrm{d}",
   "\\tr": "\\mathsf T"
  }
 },
 "steps": {
  "fermat": [
   {
    "name": "FermatGap.Direct.fermat",
    "summary_tex": "The conclusion quantifies over every natural exponent $n\\ge3$ and all nonzero natural bases.",
    "steps": [
     {
      "id": "1",
      "tex": "The product estimate excludes every exponent $n\\ge7$.",
      "uses": [
       1,
       8
      ]
     },
     {
      "id": "2",
      "tex": "Use the independent descent in $\\mathbb Q(\\sqrt5)$ to exclude the exponent five.",
      "uses": [
       2
      ]
     },
     {
      "id": "3",
      "tex": "Use the cubic and quartic results. Squaring the bases reduces exponent six to the cubic result.",
      "uses": [
       3,
       4
      ]
     }
    ]
   }
  ],
  "bound": [
   {
    "name": "FermatGap.Direct.product_bound",
    "summary_tex": "The logarithmic estimate implies the product bound because $q>7/20$.",
    "steps": [
     {
      "id": "1",
      "tex": "Combine $q>7/20$ and $q\\log(ABC)<\\log C$, using $ABC>1$.",
      "uses": [
       12,
       9
      ]
     },
     {
      "id": "2",
      "tex": "Multiply by $20$, subtract $7\\log C$ and exponentiate to obtain $(AB)^7<C^{13}$.",
      "uses": []
     }
    ]
   }
  ],
  "large": [
   {
    "name": "FermatGap.Direct.large_exponents",
    "summary_tex": "Apply the implication for large exponents to the proved product estimate.",
    "steps": [
     {
      "id": "1",
      "tex": "Take a primitive solution with $x\\le y$.",
      "uses": [
       6
      ]
     },
     {
      "id": "2",
      "tex": "Compare the lower and upper bounds on $(AB)^7$.",
      "uses": [
       5,
       8
      ]
     }
    ]
   }
  ],
  "height": [
   {
    "name": "FermatGap.Direct.logarithmic_bound",
    "summary_tex": "The positivity of all three terms permits the logarithms to be combined.",
    "steps": [
     {
      "id": "1",
      "tex": "Use $A,B,C>0$ to write $\\log(ABC)=\\log A+\\log B+\\log C$.",
      "uses": []
     },
     {
      "id": "2",
      "tex": "Put $X=\\log(AB)$ and $Y=\\log C$. If $2X<3Y$, use $q<3/8$ to obtain $q(X+Y)<15Y/16<Y$.",
      "uses": [
       11,
       12
      ]
     },
     {
      "id": "3",
      "tex": "For $2X\\ge3Y$, the data are stable. Spectral comparison gives $q(X+Y)\\le Y+E$, where the real error $E$ is strictly negative.",
      "uses": [
       16,
       18,
       13
      ]
     }
    ]
   }
  ],
  "five": [
   {
    "name": "FermatGap.Direct.five",
    "summary_tex": "Descent proves the assertion for fifth powers without any bound on the bases.",
    "steps": [
     {
      "id": "1",
      "tex": "The test modulo $25$ locates a multiple of five. Factor according to its parity.",
      "uses": [
       24,
       25
      ]
     },
     {
      "id": "2",
      "tex": "Extract a fifth root in the quadratic ring to obtain $d>0$.",
      "uses": [
       26,
       27,
       28
      ]
     },
     {
      "id": "3",
      "tex": "The second extraction gives $0<d^\\prime<d$, contradicting minimality.",
      "uses": [
       29,
       30
      ]
     }
    ]
   }
  ]
 }
};
