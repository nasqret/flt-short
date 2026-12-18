window.FLT_READING = {
 "graph": {
  "title": "Fermat’s Last Theorem from spectral height inequalities",
  "artifact": {
   "repository": "nasqret/flt-short",
   "edition": "Lean 4.33.1",
   "commit": "f34ef7eb23e20f21e57a306c19dd4ec2c19fc12b13ab1d55590069c52e37dfac"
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
    "href": "fermat.pdf#page=16"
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
    "keywords": "FermatGap.Direct.five integer_five fifth_power  For nonzero integers  x,y,z  one has   x^5+y^5\\ne z^5 .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "GoldenFive.lean proves the integer and natural number statements by a single descent for both parities. The file imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L412-L435",
     "citeName": "integer_five"
    },
    "guide": {
     "title": "Fifth powers",
     "role": "A fifth-power solution would give a least positive coefficient in a quadratic ring and a way to decrease it.",
     "uses": {
      "mod25": "A congruence fixes the signs so that the base on the right is a multiple of five.",
      "shape5": "The sum factors as a rational integer times a quadratic norm.",
      "start5": "The factorization produces the first admissible element.",
      "drop5": "The smaller coefficient contradicts the least possible choice."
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
     "number": 34,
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
    "p": 16,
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
     "number": 38,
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
    "p": 17,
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
    "t": "Choosing the signs",
    "fd": 4,
    "p": 11,
    "u": [
     6
    ],
    "keywords": "prime5 residue one_multiple primitive_case  Suppose  x^5+y^5=z^5  with   xyz\\ne0 .  We can arrange that  x,y,z  are pairwise coprime and  5\\mid z  if we allow signed bases. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L38-L38",
     "citeName": "prime5"
    },
    "guide": {
     "title": "Signs and residues modulo 25",
     "role": "Fifth powers of units modulo 25 cannot solve the equation. Signed permutations put the multiple of five on the right.",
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
    "t": "A norm from the sum",
    "fd": 4,
    "p": 12,
    "u": [
     24,
     26
    ],
    "keywords": "start start_norm start_coprime  With the  signs chosen above ,   5\\mid z .  Since  t^5\\equiv t\\pmod5  for every integer   t ,  we have  x+y=5r  for some integer   r .  Here   r\\ne0 ,  for otherwise   z=0 .  We claim that  z^5=25r N(\\alpha),\\qquad \\alpha=10r^2-xy+5r^2\\varphi,  and that the two factors on the right are relatively prime. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L323-L323",
     "citeName": "start"
    },
    "guide": {
     "title": "A norm from the sum",
     "role": "The integral basis gives one factorization for both parities of the sum.",
     "uses": {
      "mod25": "The right side has base divisible by five, so x + y = 5r with r nonzero.",
      "ring5": "The norm formula identifies the quartic factor of the sum."
     },
     "passages": [
      "shape5"
     ],
     "number": 25,
     "usedBy": [
      "five",
      "start5",
      "step5",
      "drop5"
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
    "t": "The ring and its norm",
    "fd": 4,
    "p": 12,
    "u": [],
    "keywords": "Gold nonsquare norm_faithful goldDomain  Set   \\varphi=(1+\\sqrt5)/2 .  The elements of  R=\\Z[\\varphi]  have the form  a+b\\varphi  with   a,b\\in\\Z ,  since   \\varphi^2=1+\\varphi .  Multiplication and conjugation are given by  \\begin{aligned} (a+b\\varphi)(c+d\\varphi)&amp;=(ac+bd)+(ad+bc+bd)\\varphi,\\\\ \\overline{a+b\\varphi}&amp;=(a+b)-b\\varphi . \\end{aligned}  The norm  N(\\alpha)=\\alpha\\bar\\alpha  is multiplicative, with   N(a+b\\varphi)=a^2+ab-b^2 .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L36-L36",
     "citeName": "Gold"
    },
    "guide": {
     "title": "Coordinates and norm",
     "role": "The identity for four times the norm rules out zero divisors. Norms also detect units and measure the size of remainders.",
     "uses": {},
     "passages": [
      "ring5"
     ],
     "number": 24,
     "usedBy": [
      "shape5",
      "divide5",
      "unit5",
      "coeff5",
      "norm5"
     ]
    },
    "up": 25,
    "L": 3
   },
   {
    "id": "norm5",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.5",
    "t": "Extracting a fifth root",
    "fd": 4,
    "p": 14,
    "u": [
     28,
     26,
     36,
     38,
     37
    ],
    "keywords": "conjugates extract  Let  \\alpha=a+b\\varphi\\in R  satisfy   \\gcd(5b,N(\\alpha))=1 ,   5\\mid b  and  N(\\alpha)=s^5  for some   s\\in\\Z .  Then  \\alpha  is a fifth power in   R .  In particular this holds for every admissible element. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L212-L221",
     "citeName": "conjugates"
    },
    "guide": {
     "title": "Extracting a fifth root",
     "role": "Coprimality separates the two conjugates. Cancellation modulo five removes the remaining unit.",
     "uses": {
      "start5": "Admissibility supplies coprimality, the fifth-power norm and divisibility by five.",
      "ring5": "The conjugation formula gives the square of the difference and the calculation modulo five.",
      "factor5": "The conjugates are coprime, so factorization gives a root up to a unit.",
      "coeff5": "Every fifth power has second coefficient divisible by five.",
      "unit5": "The unit has second coefficient divisible by five, so it too is a fifth power."
     },
     "passages": [
      "norm5"
     ],
     "number": 31,
     "usedBy": [
      "step5"
     ]
    },
    "up": 29,
    "L": 4
   },
   {
    "id": "start5",
    "n": 4,
    "k": "L",
    "d": "Definition · §5",
    "t": "What the descent preserves",
    "fd": 4,
    "p": 12,
    "u": [
     25
    ],
    "keywords": "Admissible multiple_case  Call  a+b\\varphi   admissible  if  \\begin{gathered} b&gt;0,\\quad 25\\mid b,\\quad \\gcd(5b,N(a+b\\varphi))=1,\\\\ N(a+b\\varphi)=s^5,\\qquad 5^e b=w^5 \\end{gathered}  for some  s,w\\in\\Z  and integer   e\\ge0 .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L250-L255",
     "citeName": "Admissible"
    },
    "guide": {
     "title": "The initial element",
     "role": "Two fifth powers and a coprimality condition give the starting point for the descent.",
     "uses": {
      "shape5": "The separate factors are fifth powers. Squaring the first gives the condition on the second coefficient."
     },
     "passages": [
      "start5"
     ],
     "number": 26,
     "usedBy": [
      "five",
      "norm5",
      "step5",
      "drop5"
     ]
    },
    "up": 2,
    "L": 2
   },
   {
    "id": "step5",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.6",
    "t": "Constructing the next element",
    "fd": 4,
    "p": 15,
    "u": [
     28,
     27,
     38,
     25
    ],
    "keywords": "quartic_coprime advance  Let  \\alpha=a+b\\varphi  be admissible, with exponent  e  as in  the definition of admissibility . If   \\alpha=(u+v\\varphi)^5 ,  then  \\gamma=(u^2+uv+v^2)+v^2\\varphi  is admissible with exponent   2(e+1) .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L277-L287",
     "citeName": "quartic_coprime"
    },
    "guide": {
     "title": "The next element",
     "role": "The quartic becomes the norm of the next element. Squaring the other factor gives its second fifth power.",
     "uses": {
      "start5": "The next element must satisfy all five conditions of admissibility.",
      "norm5": "Take a fifth root to obtain two new integer coordinates.",
      "coeff5": "The formulas for the quartic give the factorization of the old coefficient and the coprimality of the new factors.",
      "shape5": "The argument by prime exponents again splits a signed integer fifth power into coprime fifth powers."
     },
     "passages": [
      "step5"
     ],
     "number": 32,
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
    "d": "Conclusion · §5",
    "t": "The strict decrease",
    "fd": 4,
    "p": 15,
    "u": [
     25,
     28,
     29
    ],
    "keywords": "quartic_bound decrease no_admissible  The second coefficient decreases from  b  to   v^2 ,  contradicting minimality. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L257-L263",
     "citeName": "quartic_bound"
    },
    "guide": {
     "title": "The strict decrease",
     "role": "A lower bound on the quartic shows that the new second coefficient is strictly smaller.",
     "uses": {
      "shape5": "The factorization of the original equation gives the starting norm.",
      "start5": "The set of admissible elements is nonempty, and its positive second coefficients have a minimum.",
      "step5": "The next element is admissible and its second coefficient is the square of the root’s second coefficient."
     },
     "passages": [
      "drop5"
     ],
     "number": 33,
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
     "number": 35,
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
    "p": 16,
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
     "number": 36,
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
    "p": 16,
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
     "number": 37,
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
    "p": 17,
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
     "number": 39,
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
    "p": 17,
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
   },
   {
    "id": "divide5",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.2",
    "t": "Rounding both coordinates",
    "fd": 4,
    "p": 13,
    "u": [
     26
    ],
    "keywords": "nearest box euclid  For  \\xi,\\delta\\in R  with  \\delta\\ne0  there is  q\\in R  such that   \\abs{N(\\xi-\\delta q)}&lt;\\abs{N(\\delta)} .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L70-L85",
     "citeName": "nearest"
    },
    "guide": {
     "title": "Euclidean division",
     "role": "Rounding the two coefficients produces a remainder of strictly smaller absolute norm.",
     "uses": {
      "ring5": "A nonzero divisor has nonzero norm. Conjugation converts division into two rational approximations."
     },
     "passages": [
      "divide5"
     ],
     "number": 27,
     "usedBy": [
      "factor5"
     ]
    },
    "up": 36,
    "L": 6
   },
   {
    "id": "factor5",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.3",
    "t": "Why coprime products split",
    "fd": 4,
    "p": 13,
    "u": [
     35
    ],
    "keywords": "goldenPID  Every ideal of  R  is principal. If two nonzero elements of  R  are coprime and their product is a fifth power, each is a fifth power times a unit. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L111-L130",
     "citeName": "goldenPID"
    },
    "guide": {
     "title": "Coprime products",
     "role": "A nonzero element of least absolute norm generates its ideal. Unique factorization then splits a coprime product that is a fifth power, up to units.",
     "uses": {
      "divide5": "The remainder on division by an element of least nonzero absolute norm in an ideal vanishes. This proves that the ideal is principal."
     },
     "passages": [
      "factor5"
     ],
     "number": 28,
     "usedBy": [
      "norm5"
     ]
    },
    "up": 27,
    "L": 5
   },
   {
    "id": "unit5",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.4",
    "t": "Removing the unit",
    "fd": 4,
    "p": 13,
    "u": [
     26
    ],
    "keywords": "unit_reduce unit_root  If  \\eta=u+v\\varphi  is a unit of  R  and   5\\mid v ,  then  \\eta  is a fifth power in   R .  ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L136-L159",
     "citeName": "unit_reduce"
    },
    "guide": {
     "title": "Fifth roots of units",
     "role": "Two possible multiplications by fifth powers reduce the problem to a unit with smaller second coefficient in absolute value.",
     "uses": {
      "ring5": "The norm of a unit is 1 or −1. This bounds the product of the two possible coefficients."
     },
     "passages": [
      "unit5"
     ],
     "number": 29,
     "usedBy": [
      "norm5"
     ]
    },
    "up": 27,
    "L": 5
   },
   {
    "id": "coeff5",
    "n": 4,
    "k": "L",
    "d": "Identity · §5",
    "t": "Where the quartic comes from",
    "fd": 4,
    "p": 14,
    "u": [
     26
    ],
    "keywords": "nextPair quartic coefficient  For an arbitrary  \\beta=u+v\\varphi  in   R ,  put  \\gamma=(u^2+uv+v^2)+v^2\\varphi,\\qquad H=N(\\gamma).  We shall use the same calculation twice. It shows first that the second coefficient of  \\beta^5  is divisible by five and then that the quotient by   5v ,  when   v\\ne0 ,  is the norm of the element needed for descent. ",
    "origin": {
     "group": "descent",
     "label": "Classical descent · FLT Short",
     "description": "Dirichlet and Legendre settled the case of fifth powers in 1825. The standalone proof works in one integral basis for both parities and imports only Mathlib.",
     "cite": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L200-L201",
     "citeName": "nextPair"
    },
    "guide": {
     "title": "The quartic as a norm",
     "role": "The second coefficient of a fifth power is five times the second coefficient of its root times a new norm.",
     "uses": {
      "ring5": "The quadratic relation gives the coefficients of powers of the basis element and the formula for the new norm."
     },
     "passages": [
      "coeff5"
     ],
     "number": 30,
     "usedBy": [
      "norm5",
      "step5"
     ]
    },
    "up": 29,
    "L": 4
   }
  ],
  "deepest": 6,
  "counts": [
   1,
   4,
   11,
   5,
   9,
   8,
   1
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
   "fifthProof": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L412-L435",
   "previous": "https://github.com/nasqret/flt-short/blob/84042b9d7bab4ec0a152448ad3f7d990d03bc847/fermat.pdf",
   "drop": "#p=fermat,five,drop5",
   "fifthRing": "#p=fermat,five,shape5,ring5"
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
    "st": "<p>For nonzero integers <span class=\"m\">x,y,z</span> one has <span class=\"nw\"><span class=\"m\">x^5+y^5\\ne z^5</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The idea is to replace a hypothetical solution by an element <span class=\"m\">\\alpha=a+b\\varphi</span> with integer coefficients, where <span class=\"nw\"><span class=\"m\">\\varphi=(1+\\sqrt5)/2</span>.</span> We arrange the signs using <a class=\"r\" href=\"#p=mod25\" data-n=\"mod25\">a congruence</a> modulo <span class=\"nw\"><span class=\"m\">25</span>.</span> The <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">factorization of the sum</a> then gives two fifth powers, one involving the norm of <span class=\"nw\"><span class=\"m\">\\alpha</span>,</span> the other involving its positive second coefficient <span class=\"nw\"><span class=\"m\">b</span>.</span> We shall call an element satisfying the <a class=\"r\" href=\"#p=start5\" data-n=\"start5\">resulting conditions</a> <em>admissible</em>.</p><p>Here is the point of taking a fifth root. For an admissible <span class=\"nw\"><span class=\"m\">\\alpha=(u+v\\varphi)^5</span>,</span> the second coefficient <span class=\"m\">b</span> factors as <span class=\"m\">5v</span> times the norm of another admissible element. Its second coefficient is <span class=\"nw\"><span class=\"m\">v^2</span>.</span> The <a class=\"r\" href=\"#p=drop5\" data-n=\"drop5\">strict inequality</a> <span class=\"m\">0&lt;v^2&lt;b</span> will finish the proof by infinite descent.</p>"
     }
    ],
    "heading": "How the descent works",
    "lean": [
     {
      "name": "FermatGap.Direct.five",
      "kind": "closed",
      "own": true,
      "walk": true,
      "statement": "theorem five : FermatLastTheoremFor 5 :=\n  FermatGap.Golden.fifth_power"
     },
     {
      "name": "integer_five",
      "kind": "theorem",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L412-L432",
      "file": "GoldenFive.lean",
      "lines": [
       412,
       432
      ],
      "statement": "theorem integer_five : FermatLastTheoremWith ℤ 5 := by\n  apply fermatLastTheoremWith_of_fermatLastTheoremWith_coprime\n  intro x y z hx hy hz hg he\n  have hp : ∀ p : ℤ, Prime p → p ∣ x → p ∣ y → p ∣ z → False := by\n    intro p hprime hpx hpy hpz\n    apply hprime.not_isUnit\n    apply isUnit_of_dvd_one\n    rw [← hg]\n    apply Finset.dvd_gcd\n    intro b hb\n    simp only [Finset.mem_insert, Finset.mem_singleton] at hb\n    rcases hb with rfl | rfl | rfl\n    · exact hpx\n    · exact hpy\n    · exact hpz\n  rcases one_multiple x y z he with h | h | h\n  · exact primitive_case z (-y) x hz hx\n      (fun p H a b c => hp p H c (dvd_neg.mp b) a) h (by linear_combination -he)\n  · exact primitive_case z (-x) y hz hy\n      (fun p H a b c => hp p H (dvd_neg.mp b) c a) h (by linear_combination -he)\n  · exact primitive_case x y z hx hz hp h he",
      "project": "FLT Short"
     },
     {
      "name": "fifth_power",
      "kind": "theorem",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L434-L435",
      "file": "GoldenFive.lean",
      "lines": [
       434,
       435
      ],
      "statement": "theorem fifth_power : FermatLastTheoremFor 5 :=\n  fermatLastTheoremFor_iff_int.mpr integer_five",
      "project": "FLT Short"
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
    "ti": "Choosing the signs",
    "st": "<p>Suppose <span class=\"m\">x^5+y^5=z^5</span> with <span class=\"nw\"><span class=\"m\">xyz\\ne0</span>.</span> We can arrange that <span class=\"m\">x,y,z</span> are pairwise coprime and <span class=\"m\">5\\mid z</span> if we allow signed bases.</p>",
    "pf": [
     {
      "html": "<p>Move negative terms across the equality and, if necessary, interchange the two sides. There are three nonzero terms, so we obtain a sum of two positive fifth powers equal to a third. Divide out the common factor as in Lemma <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">2.1</a>. A prime dividing any two bases divides the fifth power of the third and hence the third base. Thus no prime divides two of the reduced bases.</p><p>For integers <span class=\"m\">t,k</span> the binomial theorem gives <span class=\"nw\"><span class=\"m\">(t+5k)^5\\equiv t^5\\pmod{25}</span>.</span> For <span class=\"m\">t=1,2,3,4</span> the four residues are <span class=\"nw\"><span class=\"m\">1,7,-7,-1</span>,</span> respectively. Their pairwise sums, allowing repetitions, lie in</p><div class=\"dm\">\\{0,\\ \\pm2,\\ \\pm6,\\ \\pm8,\\ \\pm14\\}\\pmod{25}.</div><p>None is a fifth power of a unit modulo <span class=\"nw\"><span class=\"m\">25</span>.</span> At least one base is therefore divisible by <span class=\"nw\"><span class=\"m\">5</span>,</span> and coprimality permits only one. If it is <span class=\"nw\"><span class=\"m\">x</span>,</span> write <span class=\"nw\"><span class=\"m\">z^5+(-y)^5=x^5</span>.</span> If it is <span class=\"nw\"><span class=\"m\">y</span>,</span> write <span class=\"nw\"><span class=\"m\">z^5+(-x)^5=y^5</span>.</span> Relabel so that <span class=\"nw\"><span class=\"m\">5\\mid z</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "prime5",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L38-L38",
      "file": "GoldenFive.lean",
      "lines": [
       38,
       38
      ],
      "statement": "lemma prime5 : Prime (5 : ℤ) := by norm_num",
      "project": "FLT Short"
     },
     {
      "name": "residue",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L381-L392",
      "file": "GoldenFive.lean",
      "lines": [
       381,
       392
      ],
      "statement": "lemma residue (x : ℤ) (hx : ¬5 ∣ x) :\n    x^5 % 25 = 1 ∨ x^5 % 25 = 7 ∨ x^5 % 25 = 18 ∨ x^5 % 25 = 24 := by\n  let r := x%5\n  let k := x/5\n  have hr : 1 ≤ r := by dsimp [r]; omega\n  have hr' : r ≤ 4 := by dsimp [r]; omega\n  have he : x = r + 5*k := (Int.emod_add_mul_ediv x 5).symm\n  have E : x^5 = r^5 + 25*(k*r^4 + 10*k^2*r^3 + 50*k^3*r^2 + 125*k^4*r + 125*k^5) := by\n    conv => lhs; rw [he]\n    ring\n  rw [E, Int.add_mul_emod_self_left]\n  interval_cases r <;> norm_num",
      "project": "FLT Short"
     },
     {
      "name": "one_multiple",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L394-L399",
      "file": "GoldenFive.lean",
      "lines": [
       394,
       399
      ],
      "statement": "lemma one_multiple (x y z : ℤ) (he : x^5+y^5 = z^5) : 5 ∣ x ∨ 5 ∣ y ∨ 5 ∣ z := by\n  by_contra! h\n  have hx := residue x h.1\n  have hy := residue y h.2.1\n  have hz := residue z h.2.2\n  omega",
      "project": "FLT Short"
     },
     {
      "name": "primitive_case",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L401-L410",
      "file": "GoldenFive.lean",
      "lines": [
       401,
       410
      ],
      "statement": "lemma primitive_case (x y z : ℤ) (hx : x ≠ 0) (hz : z ≠ 0)\n    (hp : ∀ p : ℤ, Prime p → p ∣ x → p ∣ y → p ∣ z → False)\n    (h5 : 5 ∣ z) (he : x^5+y^5 = z^5) : False := by\n  apply multiple_case x y z _ hz h5 he\n  apply isCoprime_of_prime_dvd (fun h => hx h.1)\n  intro p hprime hpx hpy\n  apply hp p hprime hpx hpy\n  apply hprime.dvd_of_dvd_pow (n := 5)\n  rw [← he]\n  exact dvd_add (dvd_pow hpx (by decide)) (dvd_pow hpy (by decide))",
      "project": "FLT Short"
     }
    ]
   },
   "shape5": {
    "ti": "A norm from the sum",
    "st": "<p>With the <a class=\"r\" href=\"#p=mod25\" data-n=\"mod25\">signs chosen above</a>, <span class=\"nw\"><span class=\"m\">5\\mid z</span>.</span> Since <span class=\"m\">t^5\\equiv t\\pmod5</span> for every integer <span class=\"nw\"><span class=\"m\">t</span>,</span> we have <span class=\"m\">x+y=5r</span> for some integer <span class=\"nw\"><span class=\"m\">r</span>.</span> Here <span class=\"nw\"><span class=\"m\">r\\ne0</span>,</span> for otherwise <span class=\"nw\"><span class=\"m\">z=0</span>.</span> We claim that</p><div class=\"dm\">z^5=25r N(\\alpha),\\qquad \\alpha=10r^2-xy+5r^2\\varphi,</div><p>and that the two factors on the right are relatively prime.</p>",
    "pf": [
     {
      "html": "<p>Indeed, the usual factorization gives</p><div class=\"dm\">x^5+y^5=(x+y)\\bigl((x+y)^4-5xy(x+y)^2+5x^2y^2\\bigr).</div><p>Substitute <span class=\"nw\"><span class=\"m\">x+y=5r</span>.</span> After removing <span class=\"m\">25r</span> we obtain <span class=\"nw\"><span class=\"m\">125r^4-25r^2xy+(xy)^2</span>,</span> precisely the norm of <span class=\"m\">\\alpha</span> in <a class=\"r\" href=\"#p=ring5\" data-n=\"ring5\">our coordinates</a>. Every prime dividing <span class=\"m\">25r</span> divides <span class=\"nw\"><span class=\"m\">x+y</span>,</span> so it cannot divide <span class=\"m\">xy</span> by coprimality. Modulo that prime the norm is <span class=\"nw\"><span class=\"m\">(xy)^2</span>,</span> which proves the claim.</p><p>In a product of two coprime nonzero integers that is a fifth power, each prime divisor occurs in just one factor and its exponent is a multiple of five. Since the exponent is odd, either sign is allowed. Consequently <span class=\"m\">25r</span> and <span class=\"m\">N(\\alpha)</span> are integer fifth powers. Also <span class=\"m\">5^5\\mid z^5</span> and <span class=\"nw\"><span class=\"m\">5\\nmid N(\\alpha)</span>,</span> so <span class=\"nw\"><span class=\"m\">5^3\\mid r</span>.</span> In particular <span class=\"nw\"><span class=\"m\">5\\mid r</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "start",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L323-L323",
      "file": "GoldenFive.lean",
      "lines": [
       323,
       323
      ],
      "statement": "def start (x y r : ℤ) : Gold := ⟨10*r^2-x*y, 5*r^2⟩",
      "project": "FLT Short"
     },
     {
      "name": "start_norm",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L325-L329",
      "file": "GoldenFive.lean",
      "lines": [
       325,
       329
      ],
      "statement": "lemma start_norm (x y r : ℤ) (hr : x+y = 5*r) :\n    x^5+y^5 = 25*r*(start x y r).norm := by\n  calc\n    _ = (x+y)*((x+y)^4 - 5*x*y*(x+y)^2 + 5*(x*y)^2) := by ring\n    _ = _ := by rw [hr]; simp only [start, norm_def]; ring",
      "project": "FLT Short"
     },
     {
      "name": "start_coprime",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L331-L341",
      "file": "GoldenFive.lean",
      "lines": [
       331,
       341
      ],
      "statement": "lemma start_coprime (x y r : ℤ) (hr : x+y = 5*r) (hxy : IsCoprime x y) :\n    IsCoprime (5*r) (start x y r).norm := by\n  have ha : IsCoprime (5*r) (x*y) := by\n    rw [← hr]\n    exact (show IsCoprime (x+y) x by simpa [add_comm] using hxy.symm.add_mul_left_left 1).mul_right\n      (by simpa using hxy.add_mul_left_left 1)\n  have he : (start x y r).norm = (x*y)^2 + (25*r^3-5*r*x*y)*(5*r) := by\n    simp only [start, norm_def]\n    ring\n  rw [he]\n  exact ha.pow_right.add_mul_right_right _",
      "project": "FLT Short"
     }
    ]
   },
   "ring5": {
    "ti": "The ring and its norm",
    "st": "<p>Set <span class=\"nw\"><span class=\"m\">\\varphi=(1+\\sqrt5)/2</span>.</span> The elements of <span class=\"m\">R=\\Z[\\varphi]</span> have the form <span class=\"m\">a+b\\varphi</span> with <span class=\"nw\"><span class=\"m\">a,b\\in\\Z</span>,</span> since <span class=\"nw\"><span class=\"m\">\\varphi^2=1+\\varphi</span>.</span> Multiplication and conjugation are given by</p><div class=\"dm\">\\begin{aligned} (a+b\\varphi)(c+d\\varphi)&amp;=(ac+bd)+(ad+bc+bd)\\varphi,\\\\ \\overline{a+b\\varphi}&amp;=(a+b)-b\\varphi . \\end{aligned}</div><p>The norm <span class=\"m\">N(\\alpha)=\\alpha\\bar\\alpha</span> is multiplicative, with <span class=\"nw\"><span class=\"m\">N(a+b\\varphi)=a^2+ab-b^2</span>.</span></p>",
    "pf": [
     {
      "html": "<p>We justify directly that these coordinates give an integral domain. The only integer solution of <span class=\"m\">s^2=5t^2</span> is <span class=\"nw\"><span class=\"m\">(0,0)</span>.</span> Indeed, if <span class=\"m\">t\\ne0</span> is possible, choose a solution with <span class=\"m\">\\abs t</span> least among those with <span class=\"nw\"><span class=\"m\">t\\ne0</span>.</span> Since <span class=\"m\">5</span> is prime, <span class=\"m\">s=5k</span> and <span class=\"nw\"><span class=\"m\">t^2=5k^2</span>,</span> giving a solution <span class=\"m\">(t,k)</span> with <span class=\"nw\"><span class=\"m\">0&lt;\\abs k&lt;\\abs t</span>.</span> This also proves the uniqueness of the two coordinates, since a nontrivial relation would make <span class=\"m\">\\sqrt5</span> rational. Now</p><div class=\"dm\">4N(a+b\\varphi)=(2a+b)^2-5b^2 .</div><p>Thus norm zero forces <span class=\"nw\"><span class=\"m\">a=b=0</span>.</span> Multiplicativity rules out zero divisors. An element is a unit precisely when its norm is <span class=\"nw\"><span class=\"m\">\\pm1</span>.</span> One direction follows by taking norms of inverses. In the other direction <span class=\"m\">\\bar\\alpha/N(\\alpha)</span> belongs to <span class=\"m\">R</span> and is the inverse.</p>"
     }
    ],
    "heading": "Why the coordinates work",
    "lean": [
     {
      "name": "Gold",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L36-L36",
      "file": "GoldenFive.lean",
      "lines": [
       36,
       36
      ],
      "statement": "abbrev Gold := QuadraticAlgebra ℤ 1 1",
      "project": "FLT Short"
     },
     {
      "name": "nonsquare",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L40-L53",
      "file": "GoldenFive.lean",
      "lines": [
       40,
       53
      ],
      "statement": "lemma nonsquare (a b : ℤ) (h : a^2 = 5*b^2) : b = 0 := by\n  by_contra hb\n  obtain ⟨k, hk⟩ := prime5.dvd_of_dvd_pow (show (5:ℤ) ∣ a^2 from ⟨b^2, h⟩)\n  have he : b^2 = 5*k^2 := by\n    rw [hk] at h\n    nlinarith\n  have sm : k.natAbs < b.natAbs := by\n    have : k^2 < b^2 := by nlinarith [sq_pos_of_ne_zero hb]\n    have : |k| < |b| := by nlinarith [sq_abs k, sq_abs b, abs_nonneg k, abs_nonneg b]\n    rw [← Int.natCast_natAbs, ← Int.natCast_natAbs] at this\n    exact_mod_cast this\n  have := nonsquare b k he\n  nlinarith [sq_pos_of_ne_zero hb]\ntermination_by b.natAbs",
      "project": "FLT Short"
     },
     {
      "name": "norm_faithful",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L55-L60",
      "file": "GoldenFive.lean",
      "lines": [
       55,
       60
      ],
      "statement": "lemma norm_faithful (z : Gold) (h : z.norm = 0) : z = 0 := by\n  rw [norm_def] at h\n  have hi := nonsquare (2*z.re + z.im) z.im (by linear_combination 4*h)\n  rw [hi] at h\n  ext <;> simp [hi]\n  nlinarith",
      "project": "FLT Short"
     },
     {
      "name": "goldDomain",
      "kind": "instance",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L62-L68",
      "file": "GoldenFive.lean",
      "lines": [
       62,
       68
      ],
      "statement": "local instance goldDomain : IsDomain Gold := by\n  have : NoZeroDivisors Gold := ⟨by\n    intro x y h\n    have he := congrArg (norm (R := ℤ) (a := 1) (b := 1)) h\n    rw [map_mul, norm_zero] at he\n    exact (mul_eq_zero.mp he).imp (norm_faithful x) (norm_faithful y)⟩\n  exact NoZeroDivisors.to_isDomain Gold",
      "project": "FLT Short"
     }
    ]
   },
   "norm5": {
    "ti": "Extracting a fifth root",
    "st": "<p>Let <span class=\"m\">\\alpha=a+b\\varphi\\in R</span> satisfy <span class=\"nw\"><span class=\"m\">\\gcd(5b,N(\\alpha))=1</span>,</span> <span class=\"m\">5\\mid b</span> and <span class=\"m\">N(\\alpha)=s^5</span> for some <span class=\"nw\"><span class=\"m\">s\\in\\Z</span>.</span> Then <span class=\"m\">\\alpha</span> is a fifth power in <span class=\"nw\"><span class=\"m\">R</span>.</span> In particular this holds for every admissible element.</p>",
    "pf": [
     {
      "html": "<p>First separate the conjugates. A common divisor of <span class=\"m\">\\alpha</span> and <span class=\"m\">\\bar\\alpha</span> divides their product <span class=\"m\">N(\\alpha)</span> and also</p><div class=\"dm\">(\\alpha-\\bar\\alpha)^2=b^2(2\\varphi-1)^2=5b^2 .</div><p>These two rational integers are coprime by <span class=\"nw\"><span class=\"m\">\\gcd(5b,N(\\alpha))=1</span>.</span> Their integer Bézout identity shows that the common divisor divides <span class=\"m\">1</span> in <span class=\"nw\"><span class=\"m\">R</span>.</span> Since <span class=\"nw\"><span class=\"m\">5\\nmid N(\\alpha)</span>,</span> both conjugates are nonzero. Apply Lemma <a class=\"r\" href=\"#p=factor5\" data-n=\"factor5\">5.3</a> to <span class=\"m\">\\alpha\\bar\\alpha=s^5</span> to obtain <span class=\"m\">\\alpha=\\eta\\beta^5</span> with <span class=\"m\">\\eta</span> a unit.</p><p>It remains to show that the second coefficient of <span class=\"m\">\\eta</span> is divisible by five. Put <span class=\"nw\"><span class=\"m\">\\theta=\\beta^5</span>.</span> Its second coefficient is divisible by five by the calculation of <a class=\"r\" href=\"#p=coeff5\" data-n=\"coeff5\">the second coefficient of a fifth power</a>. The same holds for <span class=\"m\">\\alpha</span> by hypothesis. The multiplication and <a class=\"r\" href=\"#p=ring5\" data-n=\"ring5\">conjugation formulas</a> in <span class=\"m\">R</span> show that the second coefficient of <span class=\"m\">\\alpha\\bar\\theta</span> is also divisible by five. But</p><div class=\"dm\">\\alpha\\bar\\theta=N(\\theta)\\eta,\\qquad N(\\alpha)=N(\\eta)N(\\theta).</div><p>Since <span class=\"nw\"><span class=\"m\">5\\nmid N(\\alpha)</span>,</span> we may cancel the integer <span class=\"m\">N(\\theta)</span> modulo five. The required divisibility follows. By Lemma <a class=\"r\" href=\"#p=unit5\" data-n=\"unit5\">5.4</a> write <span class=\"nw\"><span class=\"m\">\\eta=\\rho^5</span>.</span> Then <span class=\"nw\"><span class=\"m\">\\alpha=(\\rho\\beta)^5</span>.</span> The conditions in <a class=\"r\" href=\"#p=start5\" data-n=\"start5\">the definition of admissibility</a> imply all the hypotheses of this lemma.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "conjugates",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L212-L221",
      "file": "GoldenFive.lean",
      "lines": [
       212,
       221
      ],
      "statement": "lemma conjugates (x : Gold) (hc : IsCoprime (5*x.im) x.norm) :\n    IsCoprime x (star x) := by\n  have H := (hc.pow_left (m := 2)).map (algebraMap ℤ Gold)\n  have he : algebraMap ℤ Gold ((5*x.im)^2) = 5*(x - star x)^2 := by\n    ext <;> simp [pow_two] <;> ring\n  rw [he, algebraMap_norm_eq_mul_star] at H\n  apply IsRelPrime.isCoprime\n  intro d hd hd'\n  exact H.isUnit_of_dvd' (dvd_mul_of_dvd_right (dvd_pow (dvd_sub hd hd') (by decide : 2 ≠ 0)) _)\n    (dvd_mul_of_dvd_left hd _)",
      "project": "FLT Short"
     },
     {
      "name": "extract",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L225-L244",
      "file": "GoldenFive.lean",
      "lines": [
       225,
       244
      ],
      "statement": "lemma extract (x : Gold) (hc : IsCoprime (5*x.im) x.norm)\n    (h5 : 5 ∣ x.im) {s : ℤ} (hs : x.norm = s^5) :\n    ∃ y : Gold, x = y^5 := by\n  have hp : x*star x = (algebraMap ℤ Gold s)^5 := by\n    rw [← algebraMap_norm_eq_mul_star, hs, map_pow]\n  obtain ⟨y, η, hy⟩ := exists_associated_pow_of_mul_eq_pow' (conjugates x hc) hp\n  have hN : IsCoprime (5:ℤ) (y^5).norm := by\n    apply (IsCoprime.mul_left_iff.mp hc).1.of_isCoprime_of_dvd_right\n    rw [← hy, map_mul]\n    exact dvd_mul_right _ _\n  have E : x*star (y^5) = (y^5).norm • (η : Gold) := by\n    rw [← hy, mul_right_comm, ← algebraMap_norm_eq_mul_star, Algebra.smul_def]\n  have hv : 5 ∣ (y^5).im := by rw [coefficient]; exact dvd_mul_of_dvd_left (dvd_mul_right _ _) _\n  have hm : 5 ∣ (x*star (y^5)).im := by\n    rw [im_mul, im_star]\n    exact dvd_add (dvd_add (dvd_mul_of_dvd_right (dvd_neg.mpr hv) _)\n      (dvd_mul_of_dvd_left h5 _)) (dvd_mul_of_dvd_right (dvd_neg.mpr hv) _)\n  rw [E, im_smul, smul_eq_mul] at hm\n  obtain ⟨r, hr⟩ := unit_root η η.isUnit (hN.dvd_of_dvd_mul_left hm)\n  exact ⟨y*r, by rw [mul_pow, ← hr, hy]⟩",
      "project": "FLT Short"
     }
    ]
   },
   "start5": {
    "ti": "What the descent preserves",
    "st": "<p>Call <span class=\"m\">a+b\\varphi</span> <em>admissible</em> if</p><div class=\"dm\">\\begin{gathered} b&gt;0,\\quad 25\\mid b,\\quad \\gcd(5b,N(a+b\\varphi))=1,\\\\ N(a+b\\varphi)=s^5,\\qquad 5^e b=w^5 \\end{gathered}</div><p>for some <span class=\"m\">s,w\\in\\Z</span> and integer <span class=\"nw\"><span class=\"m\">e\\ge0</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The element in <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">the factorization of the sum</a> is admissible. Indeed <span class=\"m\">b=5r^2&gt;0</span> is divisible by <span class=\"nw\"><span class=\"m\">25</span>,</span> and each prime dividing <span class=\"m\">5b</span> divides <span class=\"nw\"><span class=\"m\">25r</span>.</span> We already know that the norm is a fifth power. Squaring the other factor gives <span class=\"nw\"><span class=\"m\">5^3 b=(25r)^2</span>,</span> also a fifth power. Thus <span class=\"m\">e=3</span> works initially. The freedom to change <span class=\"m\">e</span> will let us repeat the construction.</p>"
     }
    ],
    "heading": "The starting element",
    "lean": [
     {
      "name": "Admissible",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L250-L255",
      "file": "GoldenFive.lean",
      "lines": [
       250,
       255
      ],
      "statement": "structure Admissible (x : Gold) : Prop where\n  pos : 0 < x.im\n  deep : 25 ∣ x.im\n  cop : IsCoprime (5*x.im) x.norm\n  first : ∃ s : ℤ, x.norm = s^5\n  second : ∃ (e : ℕ) (w : ℤ), 5^e*x.im = w^5",
      "project": "FLT Short"
     },
     {
      "name": "multiple_case",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L343-L377",
      "file": "GoldenFive.lean",
      "lines": [
       343,
       377
      ],
      "statement": "lemma multiple_case (x y z : ℤ) (hc : IsCoprime x y) (hz : z ≠ 0)\n    (h5 : 5 ∣ z) (he : x^5+y^5 = z^5) : False := by\n  have hsum : 5 ∣ x+y := by\n    apply prime5.dvd_of_dvd_pow (n := 5)\n    obtain ⟨t, ht⟩ := h5\n    refine ⟨x^4*y+2*x^3*y^2+2*x^2*y^3+x*y^4+625*t^5, ?_⟩\n    rw [ht] at he\n    linear_combination he\n  obtain ⟨r, hr⟩ := hsum\n  let a := start x y r\n  have h : 25*r*a.norm = z^5 := (start_norm x y r hr).symm.trans he\n  obtain ⟨h5a, hra⟩ := IsCoprime.mul_left_iff.mp (start_coprime x y r hr hc)\n  have H : IsCoprime (25*r) a.norm := h5a.pow_left (m := 2) |>.mul_left hra\n  obtain ⟨⟨w, hw⟩, hs⟩ := Int.eq_pow_of_mul_eq_pow_odd H (by decide : Odd 5) h\n  have hr0 : r ≠ 0 := by\n    intro hr0\n    rw [hr0, mul_zero, zero_mul] at h\n    exact pow_ne_zero 5 hz h.symm\n  have hr5 : 5 ∣ r := by\n    apply h5a.dvd_of_dvd_mul_right\n    obtain ⟨k, hk⟩ := h5\n    refine ⟨25*k^5, ?_⟩\n    rw [hk] at h\n    linarith only [h]\n  apply no_admissible a\n  refine ⟨?_, ?_, ?_, hs, ⟨3, w^2, ?_⟩⟩\n  · exact mul_pos (by decide : (0:ℤ)<5) (sq_pos_of_ne_zero hr0)\n  · change 25 ∣ 5*r^2\n    exact dvd_mul_of_dvd_right (pow_dvd_pow_of_dvd hr5 2) _\n  · change IsCoprime (5*(5*r^2)) a.norm\n    exact h5a.mul_left (h5a.mul_left hra.pow_left)\n  · change 5^3*(5*r^2) = (w^2)^5\n    calc\n      _ = (25*r)^2 := by ring\n      _ = _ := by rw [hw]; ring",
      "project": "FLT Short"
     }
    ]
   },
   "step5": {
    "ti": "Constructing the next element",
    "st": "<p>Let <span class=\"m\">\\alpha=a+b\\varphi</span> be admissible, with exponent <span class=\"m\">e</span> as in <a class=\"r\" href=\"#p=start5\" data-n=\"start5\">the definition of admissibility</a>. If <span class=\"nw\"><span class=\"m\">\\alpha=(u+v\\varphi)^5</span>,</span> then <span class=\"m\">\\gamma=(u^2+uv+v^2)+v^2\\varphi</span> is admissible with exponent <span class=\"nw\"><span class=\"m\">2(e+1)</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Such a root exists by Lemma <a class=\"r\" href=\"#p=norm5\" data-n=\"norm5\">5.5</a>. Fix any one and write it as <span class=\"nw\"><span class=\"m\">\\beta=u+v\\varphi</span>.</span> Set <span class=\"nw\"><span class=\"m\">H=N(\\gamma)</span>.</span> The coefficient calculation gives <span class=\"nw\"><span class=\"m\">b=5vH</span>.</span> In particular <span class=\"nw\"><span class=\"m\">v\\ne0</span>.</span> Since <span class=\"m\">v\\mid b</span> and <span class=\"nw\"><span class=\"m\">N(\\beta)\\mid N(\\alpha)</span>,</span> we have <span class=\"nw\"><span class=\"m\">\\gcd(5v,N(\\beta))=1</span>.</span> By <a class=\"r\" href=\"#p=coeff5\" data-n=\"coeff5\">the quartic identity</a>, <span class=\"nw\"><span class=\"m\">5v\\mid H-N(\\beta)^2</span>,</span> so <span class=\"nw\"><span class=\"m\">\\gcd(5v,H)=1</span>.</span></p><p>Now <span class=\"m\">25\\mid b=5vH</span> and <span class=\"nw\"><span class=\"m\">5\\nmid H</span>,</span> whence <span class=\"nw\"><span class=\"m\">5\\mid v</span>.</span> Thus <span class=\"nw\"><span class=\"m\">v^2&gt;0</span>,</span> <span class=\"m\">25\\mid v^2</span> and <span class=\"nw\"><span class=\"m\">\\gcd(5v^2,H)=1</span>.</span> These are the first three conditions of admissibility.</p><p>For the other two, use the second fifth power for <span class=\"m\">\\alpha</span> to write</p><div class=\"dm\">w^5=5^eb=(5^{e+1}v)H .</div><p>The two factors on the right are coprime. By the integer factorization argument following <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">the first factorization</a>, the new norm <span class=\"m\">H</span> is a fifth power and <span class=\"m\">5^{e+1}v=t^5</span> for some <span class=\"nw\"><span class=\"m\">t\\in\\Z</span>.</span> Squaring the latter equality gives <span class=\"nw\"><span class=\"m\">5^{2(e+1)}v^2=(t^2)^5</span>.</span> This is the reason for allowing <span class=\"m\">e</span> to change.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "quartic_coprime",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L277-L287",
      "file": "GoldenFive.lean",
      "lines": [
       277,
       287
      ],
      "statement": "lemma quartic_coprime (y : Gold) (hc : IsCoprime (5*(y^5).im) (y^5).norm) :\n    IsCoprime (5*y.im) (nextPair y).norm := by\n  have hv : y.im ∣ (y^5).im := by\n    rw [coefficient]\n    exact dvd_mul_of_dvd_left (dvd_mul_left _ _) _\n  have hn : y.norm ∣ (y^5).norm := by\n    rw [map_pow]\n    exact dvd_pow_self _ (by decide)\n  have hc' := (hc.of_isCoprime_of_dvd_left (mul_dvd_mul_left 5 hv)).of_isCoprime_of_dvd_right hn\n  rw [quartic]\n  exact hc'.pow_right.add_mul_right_right _",
      "project": "FLT Short"
     },
     {
      "name": "advance",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L290-L311",
      "file": "GoldenFive.lean",
      "lines": [
       290,
       311
      ],
      "statement": "lemma advance (x : Gold) (hx : Admissible x) :\n    ∃ z : Gold, Admissible z ∧ z.im < x.im := by\n  obtain ⟨hp, hd, hc, ⟨s, hs⟩, ⟨e, w, hw⟩⟩ := hx\n  obtain ⟨y, rfl⟩ := extract x hc (by omega) hs\n  have hq := quartic_coprime y hc\n  obtain ⟨h5, hv⟩ := IsCoprime.mul_left_iff.mp hq\n  rw [coefficient] at hp hd hw ⊢\n  obtain ⟨hy, hlt⟩ := decrease y hp\n  have hy5 : 5 ∣ y.im := by\n    apply h5.dvd_of_dvd_mul_right\n    rw [mul_assoc] at hd\n    omega\n  have hpow : 5^(e+1)*y.im*(nextPair y).norm = w^5 := by\n    rw [← hw, pow_succ]; ring\n  obtain ⟨⟨t, ht⟩, hnew⟩ := Int.eq_pow_of_mul_eq_pow_odd\n    (h5.pow_left.mul_left hv) (by decide : Odd 5) hpow\n  refine ⟨nextPair y, ⟨?_, ?_, h5.mul_left hv.pow_left, hnew, ?_⟩, hlt⟩\n  · exact sq_pos_of_pos hy\n  · exact show (5:ℤ)^2 ∣ y.im^2 from pow_dvd_pow_of_dvd hy5 2\n  · refine ⟨(e+1)*2, t^2, ?_⟩\n    change 5^((e+1)*2)*y.im^2 = (t^2)^5\n    rw [pow_mul, ← mul_pow, ht, ← pow_mul, ← pow_mul, Nat.mul_comm]",
      "project": "FLT Short"
     }
    ]
   },
   "drop5": {
    "ti": "The strict decrease",
    "st": "<p>The second coefficient decreases from <span class=\"m\">b</span> to <span class=\"nw\"><span class=\"m\">v^2</span>,</span> contradicting minimality.</p>",
    "pf": [
     {
      "html": "<p>A solution would give an admissible element by <a class=\"r\" href=\"#p=shape5\" data-n=\"shape5\">the factorization of the sum</a> and <a class=\"r\" href=\"#p=start5\" data-n=\"start5\">the initial construction</a>. Choose one with <span class=\"m\">b</span> least. With the notation of Lemma <a class=\"r\" href=\"#p=step5\" data-n=\"step5\">5.6</a>, the new element has second coefficient <span class=\"nw\"><span class=\"m\">v^2</span>.</span> To compare it with <span class=\"nw\"><span class=\"m\">b=5vH</span>,</span> expand</p><div class=\"dm\">16H=(2u+v)^4+10(2u+v)^2v^2+5v^4\\ge5v^4 .</div><p>Since <span class=\"nw\"><span class=\"m\">b&gt;0</span>,</span> we have <span class=\"nw\"><span class=\"m\">v\\ne0</span>,</span> hence <span class=\"m\">H&gt;0</span> and <span class=\"nw\"><span class=\"m\">v&gt;0</span>.</span> The positive integer <span class=\"m\">v</span> satisfies <span class=\"nw\"><span class=\"m\">v^4\\ge v</span>,</span> so <span class=\"nw\"><span class=\"m\">5H\\ge25v^4/16&gt;v</span>.</span> Multiplying by <span class=\"m\">v</span> gives</p><div class=\"dm\">0&lt;v^2&lt;5vH=b .</div><p>This contradicts minimality. The integer assertion includes all positive natural bases, as required for the final theorem.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "quartic_bound",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L257-L263",
      "file": "GoldenFive.lean",
      "lines": [
       257,
       263
      ],
      "statement": "lemma quartic_bound (y : Gold) : 5*y.im^4 ≤ 16*(nextPair y).norm := by\n  let c := 2*y.re + y.im\n  have E : 16*(nextPair y).norm = c^4 + 10*(c*y.im)^2 + 5*y.im^4 := by\n    simp only [c, nextPair, norm_def]\n    ring\n  rw [E]\n  nlinarith [sq_nonneg (c^2), sq_nonneg (c*y.im)]",
      "project": "FLT Short"
     },
     {
      "name": "decrease",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L265-L275",
      "file": "GoldenFive.lean",
      "lines": [
       265,
       275
      ],
      "statement": "lemma decrease (y : Gold) (h : 0 < 5*y.im*(nextPair y).norm) :\n    0 < y.im ∧ y.im^2 < 5*y.im*(nextPair y).norm := by\n  have bound := quartic_bound y\n  have hp : 0 < y.im := by\n    by_contra! h'\n    have hN : 0 ≤ (nextPair y).norm := by nlinarith [sq_nonneg (y.im^2)]\n    exact (not_lt.mpr (mul_nonpos_of_nonpos_of_nonneg (by omega) hN)) h\n  have hi : y.im ≤ y.im^2 := by nlinarith\n  have hq : y.im ≤ y.im^4 := by nlinarith [sq_nonneg (y.im^2-1)]\n  have hs : y.im < 5*(nextPair y).norm := by linarith\n  exact ⟨hp, by nlinarith [mul_lt_mul_of_pos_left hs hp]⟩",
      "project": "FLT Short"
     },
     {
      "name": "no_admissible",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L313-L317",
      "file": "GoldenFive.lean",
      "lines": [
       313,
       317
      ],
      "statement": "lemma no_admissible (x : Gold) (h : Admissible x) : False := by\n  obtain ⟨y, hy, hlt⟩ := advance x h\n  exact no_admissible y hy\ntermination_by x.im.toNat\ndecreasing_by have := hy.pos; omega",
      "project": "FLT Short"
     }
    ]
   },
   "divide5": {
    "ti": "Rounding both coordinates",
    "st": "<p>For <span class=\"m\">\\xi,\\delta\\in R</span> with <span class=\"m\">\\delta\\ne0</span> there is <span class=\"m\">q\\in R</span> such that <span class=\"nw\"><span class=\"m\">\\abs{N(\\xi-\\delta q)}&lt;\\abs{N(\\delta)}</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Put <span class=\"m\">n=N(\\delta)\\ne0</span> and write <span class=\"nw\"><span class=\"m\">\\xi\\bar\\delta=A+B\\varphi</span>.</span> Choose <span class=\"m\">m</span> to be the closer of the two integers bracketing <span class=\"nw\"><span class=\"m\">A/n</span>,</span> taking either in case of a tie. Then <span class=\"nw\"><span class=\"m\">2\\abs{A-nm}\\le\\abs n</span>,</span> even when <span class=\"nw\"><span class=\"m\">n&lt;0</span>.</span> Round <span class=\"m\">B/n</span> in the same way to an integer <span class=\"nw\"><span class=\"m\">k</span>.</span> With <span class=\"m\">q=m+k\\varphi</span> this gives</p><div class=\"dm\">(\\xi-\\delta q)\\bar\\delta=u+v\\varphi,\\qquad u=A-nm,\\quad v=B-nk .</div><p>The <a class=\"r\" href=\"#p=ring5\" data-n=\"ring5\">norm formula</a> now gives</p><div class=\"dm\">\\abs{N(\\xi-\\delta q)}\\abs n =\\abs{u^2+uv-v^2}\\le u^2+\\abs{uv}+v^2 \\le \\tfrac34 n^2&lt;n^2 .</div><p>Cancel <span class=\"nw\"><span class=\"m\">\\abs n&gt;0</span>.</span></p><p>For example, divide <span class=\"m\">7+5\\varphi</span> by <span class=\"nw\"><span class=\"m\">2+\\varphi</span>.</span> The denominator has norm <span class=\"nw\"><span class=\"m\">5</span>,</span> and multiplication of the numerator by the conjugate <span class=\"m\">3-\\varphi</span> gives <span class=\"nw\"><span class=\"m\">16+3\\varphi</span>.</span> Rounding <span class=\"m\">16/5</span> and <span class=\"m\">3/5</span> gives <span class=\"nw\"><span class=\"m\">q=3+\\varphi</span>.</span> The remainder <span class=\"m\">-\\varphi</span> has absolute norm <span class=\"nw\"><span class=\"m\">1</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "nearest",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L70-L85",
      "file": "GoldenFive.lean",
      "lines": [
       70,
       85
      ],
      "statement": "lemma nearest (x n : ℤ) (hn : n ≠ 0) :\n    ∃ q : ℤ, 2 * |x - n*q| ≤ |n| := by\n  have h : 0 < n.natAbs := by omega\n  have h₁ := Int.le_bmod (x := x) h\n  have h₂ := Int.bmod_lt (x := x) h\n  have h₃ := Int.bmod_add_bdiv x n.natAbs\n  have aux : ∃ q, x - n*q = x.bmod n.natAbs := by\n    by_cases hp : 0 < n\n    · refine ⟨x.bdiv n.natAbs, ?_⟩\n      rw [Int.natCast_natAbs, abs_of_pos hp] at h₃\n      linarith\n    · refine ⟨-(x.bdiv n.natAbs), ?_⟩\n      rw [Int.natCast_natAbs, abs_of_nonpos (by omega : n ≤ 0)] at h₃\n      linarith\n  obtain ⟨q, hq⟩ := aux\n  exact ⟨q, by rw [hq, ← Int.natCast_natAbs]; rw [abs_eq_max_neg]; omega⟩",
      "project": "FLT Short"
     },
     {
      "name": "box",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L87-L92",
      "file": "GoldenFive.lean",
      "lines": [
       87,
       92
      ],
      "statement": "lemma box (u v n : ℤ) (hn : 0 < n) (hu : 2*|u| ≤ n) (hv : 2*|v| ≤ n) :\n    |u*u + 1*u*v - 1*v*v| < n*n := by\n  have h₁ : 4*u^2 ≤ n^2 := by nlinarith [sq_abs u, abs_nonneg u]\n  have h₂ : 4*v^2 ≤ n^2 := by nlinarith [sq_abs v, abs_nonneg v]\n  rw [abs_lt]\n  constructor <;> nlinarith [sq_nonneg (u-v), sq_nonneg (u+v)]",
      "project": "FLT Short"
     },
     {
      "name": "euclid",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L94-L109",
      "file": "GoldenFive.lean",
      "lines": [
       94,
       109
      ],
      "statement": "lemma euclid (a b : Gold) (hb : b ≠ 0) :\n    ∃ q : Gold, (a-b*q).norm.natAbs < b.norm.natAbs := by\n  have hn : b.norm ≠ 0 := fun h => hb (norm_faithful b h)\n  let t := a * star b\n  obtain ⟨u, hu⟩ := nearest t.re b.norm hn\n  obtain ⟨v, hv⟩ := nearest t.im b.norm hn\n  let q : Gold := ⟨u, v⟩\n  have eq : (a-b*q)*star b = t - b.norm • q := by\n    rw [sub_mul, mul_right_comm b, ← algebraMap_norm_eq_mul_star, Algebra.smul_def]\n  have h : |((a-b*q)*star b).norm| < |b.norm| * |b.norm| := by\n    rw [eq, norm_def]\n    simpa [q, smul_eq_mul] using box _ _ _ (abs_pos.mpr hn) hu hv\n  rw [map_mul, norm_star, abs_mul] at h\n  have := lt_of_mul_lt_mul_right h (abs_nonneg _)\n  rw [← Int.natCast_natAbs, ← Int.natCast_natAbs] at this\n  exact ⟨q, by exact_mod_cast this⟩",
      "project": "FLT Short"
     }
    ]
   },
   "factor5": {
    "ti": "Why coprime products split",
    "st": "<p>Every ideal of <span class=\"m\">R</span> is principal. If two nonzero elements of <span class=\"m\">R</span> are coprime and their product is a fifth power, each is a fifth power times a unit.</p>",
    "pf": [
     {
      "html": "<p>The zero ideal is generated by zero. In any other ideal <span class=\"m\">I</span> choose a nonzero <span class=\"m\">\\delta</span> with <span class=\"m\">\\abs{N(\\delta)}</span> least. For <span class=\"m\">\\xi\\in I</span> the remainder <span class=\"m\">\\xi-\\delta q</span> in Lemma <a class=\"r\" href=\"#p=divide5\" data-n=\"divide5\">5.2</a> lies in <span class=\"nw\"><span class=\"m\">I</span>.</span> Its smaller absolute norm forces it to vanish. Thus <span class=\"nw\"><span class=\"m\">I=(\\delta)</span>.</span></p><p>Here are the factorization details. A nonzero nonunit has absolute norm at least two. Factoring it into two nonunits decreases the absolute norm in each factor. Induction therefore gives a product of irreducibles. Each irreducible <span class=\"m\">\\pi</span> is prime. Indeed, if <span class=\"nw\"><span class=\"m\">\\pi\\nmid c</span>,</span> a generator of <span class=\"m\">(\\pi,c)</span> divides both and must be a unit. Hence <span class=\"m\">h\\pi+kc=1</span> for some <span class=\"nw\"><span class=\"m\">h,k\\in R</span>.</span> If <span class=\"nw\"><span class=\"m\">\\pi\\mid cd</span>,</span> multiplication by <span class=\"m\">d</span> gives <span class=\"nw\"><span class=\"m\">\\pi\\mid d</span>.</span> This proves primality, so cancellation gives uniqueness up to order and units.</p><p>In a coprime product each irreducible occurs in at most one factor. If the product is a fifth power, every multiplicity is divisible by five. Grouping the factors in fives gives the assertion.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "goldenPID",
      "kind": "instance",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L111-L130",
      "file": "GoldenFive.lean",
      "lines": [
       111,
       130
      ],
      "statement": "local instance goldenPID : IsPrincipalIdealRing Gold := by\n  classical\n  constructor\n  intro I\n  by_cases h : ∃ n : ℕ, ∃ z : Gold, z ∈ I ∧ z ≠ 0 ∧ z.norm.natAbs = n\n  · obtain ⟨z, hz, h0, hs⟩ := Nat.find_spec h\n    refine ⟨⟨z, le_antisymm ?_ ((Ideal.span_singleton_le_iff_mem I).mpr hz)⟩⟩\n    intro x hx\n    obtain ⟨q, hq⟩ := euclid x z h0\n    have hxq := I.sub_mem hx (I.mul_mem_right q hz)\n    have he : x - z*q = 0 := by\n      by_contra hne\n      exact (not_le.mpr hq) (hs.le.trans (Nat.find_min' h ⟨_, hxq, hne, rfl⟩))\n    exact Ideal.mem_span_singleton.mpr ⟨q, sub_eq_zero.mp he⟩\n  · have H : I = ⊥ := by\n      apply eq_bot_iff.mpr\n      intro x hx\n      exact show x = 0 from by_contra fun hx0 => h ⟨_, x, hx, hx0, rfl⟩\n    rw [H]\n    infer_instance",
      "project": "FLT Short"
     }
    ]
   },
   "unit5": {
    "ti": "Removing the unit",
    "st": "<p>If <span class=\"m\">\\eta=u+v\\varphi</span> is a unit of <span class=\"m\">R</span> and <span class=\"nw\"><span class=\"m\">5\\mid v</span>,</span> then <span class=\"m\">\\eta</span> is a fifth power in <span class=\"nw\"><span class=\"m\">R</span>.</span></p>",
    "pf": [
     {
      "html": "<p>We argue by induction on <span class=\"nw\"><span class=\"m\">\\abs v</span>.</span> If <span class=\"nw\"><span class=\"m\">v=0</span>,</span> the <a class=\"r\" href=\"#p=ring5\" data-n=\"ring5\">norm criterion for units</a> gives <span class=\"nw\"><span class=\"m\">\\eta=\\pm1</span>,</span> and both signs are fifth powers.</p><p>Suppose <span class=\"nw\"><span class=\"m\">v\\ne0</span>.</span> We have <span class=\"nw\"><span class=\"m\">\\varphi^{-1}=\\varphi-1</span>,</span> so <span class=\"m\">\\varphi^5=3+5\\varphi</span> and <span class=\"nw\"><span class=\"m\">\\varphi^{-5}=-8+5\\varphi</span>.</span> The two possible products <span class=\"m\">\\eta\\varphi^5</span> and <span class=\"m\">\\eta\\varphi^{-5}</span> have second coefficients</p><div class=\"dm\">A=5u+8v,\\qquad B=5u-3v .</div><p>Both are divisible by five. One of them is smaller than <span class=\"m\">v</span> in absolute value. To see this, observe that</p><div class=\"dm\">A-B=11v,\\qquad AB=25N(\\eta)+v^2.</div><p>Since <span class=\"m\">N(\\eta)=\\pm1</span> and <span class=\"nw\"><span class=\"m\">\\abs v\\ge5</span>,</span> we have <span class=\"nw\"><span class=\"m\">\\abs{AB}\\le2v^2</span>.</span> If both absolute values were at least <span class=\"nw\"><span class=\"m\">\\abs v</span>,</span> each would be at most <span class=\"nw\"><span class=\"m\">2\\abs v</span>.</span> This would give <span class=\"nw\"><span class=\"m\">11\\abs v=\\abs{A-B}\\le4\\abs v</span>.</span></p><p>Choose <span class=\"m\">\\varepsilon\\in\\{1,-1\\}</span> so that <span class=\"m\">\\eta\\varphi^{5\\varepsilon}</span> has smaller second coefficient in absolute value. This product is still a unit. By induction it equals <span class=\"m\">\\rho^5</span> for some <span class=\"nw\"><span class=\"m\">\\rho\\in R</span>.</span> Hence <span class=\"nw\"><span class=\"m\">\\eta=(\\rho\\varphi^{-\\varepsilon})^5</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "unit_reduce",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L136-L159",
      "file": "GoldenFive.lean",
      "lines": [
       136,
       159
      ],
      "statement": "lemma unit_reduce (x : Gold) (hx : IsUnit x) (h5 : 5 ∣ x.im) (h0 : x.im ≠ 0) :\n    (5*x.re + 8*x.im).natAbs < x.im.natAbs ∨\n    (5*x.re - 3*x.im).natAbs < x.im.natAbs := by\n  let a := 5*x.re + 8*x.im\n  let b := 5*x.re - 3*x.im\n  have hb : 5 ≤ |x.im| := by rw [abs_eq_max_neg]; omega\n  have hi : 25 ≤ x.im^2 := by nlinarith [sq_abs x.im]\n  have prod : a*b = 25*x.norm + x.im^2 := by\n    dsimp [a, b]; rw [norm_def]; ring\n  have hu := Int.isUnit_iff.mp (isUnit_iff_norm_isUnit.mp hx)\n  have bound : |a| * |b| ≤ 2*|x.im|^2 := by\n    rw [← abs_mul, prod, sq_abs, abs_le]\n    rcases hu with hu|hu <;> rw [hu] <;> constructor <;> linarith\n  have far : 11*|x.im| ≤ |a| + |b| := by\n    rw [show 11 * |x.im| = |a-b| by\n      rw [show a-b = 11*x.im by dsimp [a, b]; ring, abs_mul, abs_of_pos (by decide : (0:ℤ)<11)]]\n    exact abs_sub _ _\n  have small : |a| < |x.im| ∨ |b| < |x.im| := by\n    by_contra! h\n    rcases le_total |a| |b| with h'|h'\n    · nlinarith [mul_le_mul_of_nonneg_right h.1 (abs_nonneg b)]\n    · nlinarith [mul_le_mul_of_nonneg_left h.2 (abs_nonneg a)]\n  simp only [← Int.natCast_natAbs] at small\n  exact_mod_cast small",
      "project": "FLT Short"
     },
     {
      "name": "unit_root",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L162-L194",
      "file": "GoldenFive.lean",
      "lines": [
       162,
       194
      ],
      "statement": "lemma unit_root (x : Gold) (hx : IsUnit x) (h5 : 5 ∣ x.im) :\n    ∃ r : Gold, x = r^5 := by\n  by_cases h : x.im = 0\n  · have hu := Int.isUnit_iff.mp (isUnit_iff_norm_isUnit.mp hx)\n    rw [norm_def, h] at hu\n    have hh : x.re = 1 ∨ x.re = -1 := by\n      rcases hu with hu|hu\n      · exact sq_eq_one_iff.mp (by nlinarith)\n      · nlinarith\n    rcases hh with hh | hh\n    · exact ⟨1, by rw [one_pow]; ext <;> simp [h, hh]⟩\n    · exact ⟨-1, by norm_num; ext <;> simp [h, hh]⟩\n  let φ : Gold := ⟨0, 1⟩\n  let ψ : Gold := ⟨-1, 1⟩\n  have rel : φ*ψ = 1 := by decide\n  have hφ : IsUnit φ := isUnit_iff_norm_isUnit.mpr (Int.isUnit_iff.mpr (by decide))\n  have hψ : IsUnit ψ := isUnit_iff_norm_isUnit.mpr (Int.isUnit_iff.mpr (by decide))\n  have recStep : ∃ y w : Gold, IsUnit y ∧ 5 ∣ y.im ∧ y.im.natAbs < x.im.natAbs ∧ x = y*w^5 := by\n    rcases unit_reduce x hx h5 h with ha|hb\n    · have eq : (x*φ^5).im = 5*x.re + 8*x.im := by\n        simp [φ, pow_succ]; ring\n      refine ⟨x*φ^5, ψ, hx.mul (hφ.pow _), ?_, eq.symm ▸ ha, ?_⟩\n      · rw [eq]; omega\n      · rw [mul_assoc, ← mul_pow, rel, one_pow, mul_one]\n    · have eq : (x*ψ^5).im = 5*x.re - 3*x.im := by\n        simp [ψ, pow_succ]; ring\n      refine ⟨x*ψ^5, φ, hx.mul (hψ.pow _), ?_, eq.symm ▸ hb, ?_⟩\n      · rw [eq]; omega\n      · rw [mul_assoc, ← mul_pow, mul_comm ψ, rel, one_pow, mul_one]\n  obtain ⟨y, w, hy, hy5, hs, eq⟩ := recStep\n  obtain ⟨r, hr⟩ := unit_root y hy hy5\n  exact ⟨r*w, by rw [eq, hr, mul_pow]⟩\ntermination_by x.im.natAbs",
      "project": "FLT Short"
     }
    ]
   },
   "coeff5": {
    "ti": "Where the quartic comes from",
    "st": "<p>For an arbitrary <span class=\"m\">\\beta=u+v\\varphi</span> in <span class=\"nw\"><span class=\"m\">R</span>,</span> put</p><div class=\"dm\">\\gamma=(u^2+uv+v^2)+v^2\\varphi,\\qquad H=N(\\gamma).</div><p>We shall use the same calculation twice. It shows first that the second coefficient of <span class=\"m\">\\beta^5</span> is divisible by five and then that the quotient by <span class=\"nw\"><span class=\"m\">5v</span>,</span> when <span class=\"nw\"><span class=\"m\">v\\ne0</span>,</span> is the norm of the element needed for descent.</p>",
    "pf": [
     {
      "html": "<p>In fact the second coefficients of <span class=\"m\">\\varphi,\\varphi^2,\\ldots,\\varphi^5</span> are <span class=\"nw\"><span class=\"m\">1,1,2,3,5</span>,</span> <a class=\"r\" href=\"#p=ring5\" data-n=\"ring5\">by the quadratic relation</a> <span class=\"nw\"><span class=\"m\">\\varphi^2=1+\\varphi</span>.</span> Thus the second coefficient of <span class=\"m\">\\beta^5</span> is</p><div class=\"dm\">5u^4v+10u^3v^2+20u^2v^3+15uv^4+5v^5 .</div><p>Expanding the norm of <span class=\"m\">\\gamma</span> gives the identities</p><div class=\"dm\">\\begin{aligned} H&amp;=u^4+2u^3v+4u^2v^2+3uv^3+v^4\\\\ &amp;=N(\\beta)^2+5uv^2(u+v). \\end{aligned}</div><p>The displayed coefficient is therefore <span class=\"nw\"><span class=\"m\">5vH</span>.</span> The last expression for <span class=\"m\">H</span> will allow us to test coprimality.</p>"
     }
    ],
    "heading": "Expansion",
    "lean": [
     {
      "name": "nextPair",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L200-L201",
      "file": "GoldenFive.lean",
      "lines": [
       200,
       201
      ],
      "statement": "def nextPair (y : Gold) : Gold :=\n  ⟨y.re^2 + y.re*y.im + y.im^2, y.im^2⟩",
      "project": "FLT Short"
     },
     {
      "name": "quartic",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L203-L206",
      "file": "GoldenFive.lean",
      "lines": [
       203,
       206
      ],
      "statement": "lemma quartic (y : Gold) :\n    (nextPair y).norm = y.norm^2 + (y.re*y.im*(y.re+y.im)) * (5*y.im) := by\n  simp only [nextPair, norm_def]\n  ring",
      "project": "FLT Short"
     },
     {
      "name": "coefficient",
      "kind": "lemma",
      "own": true,
      "gh": "https://github.com/nasqret/flt-short/blob/6b452edb6ff305b4a9112ffb8f54a6bbfa052991/GoldenFive.lean#L208-L210",
      "file": "GoldenFive.lean",
      "lines": [
       208,
       210
      ],
      "statement": "lemma coefficient (y : Gold) : (y^5).im = 5*y.im*(nextPair y).norm := by\n  simp [nextPair, norm_def, pow_succ]\n  ring",
      "project": "FLT Short"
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
    "summary_tex": "One descent in $\\mathbb Z[(1+\\sqrt5)/2]$ treats both parities.",
    "steps": [
     {
      "id": "1",
      "tex": "Reduce to a primitive solution and choose signs so that $5\\mid z$. Write $x+y=5r$ and factor $x^5+y^5$ as $25r$ times a quadratic norm.",
      "uses": [
       24,
       25,
       26
      ]
     },
     {
      "id": "2",
      "tex": "Both the norm and $5^3b$ are fifth powers, where $b=5r^2$ is the second coefficient. Among all admissible elements choose one with the least positive $b$.",
      "uses": [
       28
      ]
     },
     {
      "id": "3",
      "tex": "Round both coefficients to divide with remainder. Factor the coprime conjugates and remove the unit by a separate descent.",
      "uses": [
       35,
       36,
       37,
       27
      ]
     },
     {
      "id": "4",
      "tex": "Write the fifth root as $u+v\\varphi$. The next admissible element has second coefficient $v^2$. The inequality $0<v^2<b$ contradicts the choice of the least positive $b$.",
      "uses": [
       38,
       29,
       30
      ]
     }
    ]
   }
  ]
 }
};
