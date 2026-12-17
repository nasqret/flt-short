window.FLT_READING = {
 "graph": {
  "title": "Fermat’s Last Theorem from spectral height inequalities",
  "artifact": {
   "repository": "nasqret/flt-short",
   "edition": "Lean 4.33.1",
   "commit": "c961b632d4b72b0dacd4419000a00651dbc239862e2ba17c72b7c62ca20ee4b8"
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
    "href": "fermat.pdf#page=3"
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
    "title": "§6 · Classical descent",
    "href": "fermat.pdf#page=13"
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
    "name": "Congruences"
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
      "five": "A bounded congruence argument excludes fifth powers.",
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
     "description": "The closing argument combines two height estimates, the congruence argument for fifth powers and the classical descents. The recorded Lean proof has no outstanding mathematical hypotheses."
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
     5,
     8,
     6
    ],
    "keywords": "FermatGap.Direct.large_exponents FermatGap.theorem2  For every integer  n\\ge7  there are no positive integers  x,y,z  with   x^n+y^n=z^n .   7 n ≥ 7 large exponents",
    "up": 0,
    "L": 1,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The gap in Lemma 2.2 is elementary. For the upper bound, Proposition 4.5 uses an elementary estimate for small products and OpenAI’s spectral comparison (Theorem 3.4) for large products. This case needs no enumeration of possible solutions."
    }
   },
   {
    "id": "five",
    "guide": {
     "number": 26,
     "title": "Fifth powers",
     "role": "The height bound and two small primes exclude the one exponent left between four and seven apart from six.",
     "uses": {
      "limit": "All bases lie below the threshold for rational reconstruction.",
      "modp": "Separate the divisible base and obtain the tenth-power congruence on the other two.",
      "ratios": "Choose a representative of their quotient modulo 101.",
      "lift": "Lift the congruence of the cross products.",
      "identify": "The height bound forces equality of the two cross products, leaving one pair.",
      "mod41": "The last pair cannot be completed by any fifth power.",
      "reduce": "Coprime bases are needed for both the height bound and reconstruction."
     },
     "usedBy": [
      "fermat"
     ],
     "passages": [
      "five"
     ]
    },
    "n": 4,
    "k": "P",
    "d": "Proposition 5.4",
    "t": "Fifth powers",
    "fd": 4,
    "p": 12,
    "u": [
     24,
     26,
     28,
     27,
     29,
     30,
     6
    ],
    "keywords": "FermatGap.Bounded.Fifth.no_pair FermatGap.Bounded.Fifth.descend  There are no positive integers  x,y,z  with   x^5+y^5=z^5 .  ",
    "up": 0,
    "L": 1,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "OpenAI’s four-full bound limits the size of the bases. The argument here recovers a fraction modulo 101⁵ and rules out the last pair modulo 41."
    }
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
    "p": 13,
    "u": [
     31,
     32,
     33,
     6
    ],
    "keywords": "fermatLastTheoremThree FermatLastTheoremForThreeGen  For all positive integers  x,y,z  one has   x^3+y^3\\ne z^3 .   3 6 sixth power",
    "up": 0,
    "L": 1,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "The formal proof invokes Mathlib’s theorem for cubes. The descent below explains the classical argument. Squaring the bases also settles exponent six.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L751-L771",
     "citeName": "fermatLastTheoremThree"
    }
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
    "p": 14,
    "u": [
     34
    ],
    "keywords": "not_fermat_42 fermatLastTheoremFour not_minimal  For all nonzero integers  x,y  and every integer   w ,    x^4+y^4\\ne w^2 .  In particular  x^4+y^4\\ne z^4  for all positive integers   x,y,z .  ",
    "up": 0,
    "L": 1,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "Mathlib proves the stronger assertion with a square on the right. The descent below explains how a smaller solution would follow.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L257-L261",
     "citeName": "not_fermat_42"
    }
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
    "up": 1,
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "This lower bound uses the gap between distinct positive integers. The height theory enters only when we compare it with the upper bound."
    }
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
      "five",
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
    "up": 1,
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "Division by the greatest common divisor and unique factorization give this reduction before any height estimates are used."
    }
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
      "vectors",
      "fourfull",
      "limit",
      "modp"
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
    "keywords": "FermatGap.SevenFull FermatGap.Direct.Data PrimitiveSum  For an integer   k\\ge1 ,  a positive integer  m  is   k -full  if  p^k\\mid m  for every prime   p\\mid m .  We call a sum  A+B=C   primitive  if  A,B,C  are pairwise coprime positive integers.  primitive k-full 7-full four-full",
    "up": 8,
    "L": 3,
    "origin": {
     "group": "standard",
     "label": "Standard terminology",
     "description": "These are standard divisibility and coprimality conditions. OpenAI’s Lean definition allows any of the three terms to be the sum of the others.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/PrimitiveSum.lean#L16-L26",
     "citeName": "PrimitiveSum"
    }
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
     9,
     12,
     7
    ],
    "keywords": "FermatGap.Direct.product_bound FermatGap.Direct.product FermatGap.Direct.proposition1  The words primitive and seven-full refer to  Definition 1.1 .  For every primitive sum  A+B=C  for which  ABC  is  7 -full,  (AB)^7&lt;C^{13}. ",
    "up": 1,
    "L": 2,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "This is the product estimate derived here from Proposition 4.5. The general result supplied by OpenAI is the spectral comparison in Theorem 3.4."
    }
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
    "up": 8,
    "L": 3,
    "origin": {
     "group": "note",
     "label": "Application of OpenAI’s theorem",
     "description": "The coefficient alone settles the smaller range. In the larger range, the chosen vectors and weights make OpenAI’s inequality (3.2) applicable. The negative error gives strictness."
    }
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
     23,
     7,
     19
    ],
    "keywords": "FermatGap.Direct.order_of_factor FermatGap.Direct.Data.big FermatGap.Direct.Data.logC  For the rest of this section suppose that  A+B=C  is primitive and  ABC  is  7 -full. Every prime divides at most one of   A,B,C .  In particular, each is  7 -full. Since  C\\ge2  has a prime divisor,  C\\ge2^7=128,\\qquad \\log C&gt;4 .  Write  X=\\log(AB)  and   Y=\\log C .  We use the interval   [1,2) ,  for which  W=1/2  and   R=2 .  Put   k=27/40 ,   r=6/7  and   \\delta=\\tfrac14\\log(4/3) .  Define  J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .  Here  r  is a lower bound for the fraction of each nonzero multiplicity retained under every jet,  k  gives the local weight per unit of logarithmic multiplicity, and  \\delta  is the cost per unit of weight. Thus  q  is the coefficient that remains after the direction cost is subtracted. ",
    "up": 9,
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Parameters in this note",
     "description": "The interval, weights and coefficient in this application specialize the definitions of Section 3 to seven-full sums."
    }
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
    "up": 9,
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The small-product case follows by elementary inequalities. In the other case the strict stability hypothesis of OpenAI’s comparison can be verified."
    }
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
    "up": 8,
    "L": 3,
    "origin": {
     "group": "note",
     "label": "Calculation in this note",
     "description": "The note evaluates the integral for the chosen weights. Its lower bound supplies the exponent in Theorem 1.2."
    }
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
    "up": 9,
    "L": 4,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "This estimate uses standard real inequalities to make the final logarithmic bound strict. Lean uses proved bounds for logarithms in place of the displayed series calculation."
    }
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
    "up": 15,
    "L": 5,
    "origin": {
     "group": "note",
     "label": "Construction in this note",
     "description": "OpenAI specifies what a local direction must satisfy. The table here selects three particular bases to recover the prime factors of A, B and C."
    }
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
    "up": 9,
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The local conditions come from OpenAI. Here the three slopes satisfy them, and unique factorization turns the sum over primes into a logarithm."
    }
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
    "up": 9,
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "OpenAI’s stability hypothesis is uniform over all test vectors. The three directions chosen here give the same lower bound for every such vector."
    }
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
    "up": 9,
    "L": 4,
    "origin": {
     "group": "note",
     "label": "Construction in this note",
     "description": "OpenAI’s construction specifies the matrix and its cost. The integral vectors in this lemma realize a form with equal cost in the three directions."
    }
   },
   {
    "id": "spectral",
    "guide": {
     "number": 12,
     "title": "The spectral comparison",
     "role": "The comparison puts a global upper bound on the sum of the local contributions. It is also an input to the four-full theorem.",
     "uses": {
      "band": "The local degrees give the averaging weights. The interval contributes its width, ratio and normalization.",
      "directions": "A permitted family has to pass both the local slope tests and a uniform test over all lines.",
      "metric": "The integral, common divisibility, direction cost and height give the four terms in the comparison.",
      "jet": "The bound for every jet is what permits the third entry in the minimum defining the integral."
     },
     "usedBy": [
      "height",
      "fourfull"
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
    "up": 9,
    "L": 4,
    "origin": {
     "group": "oai",
     "label": "OpenAI theorem · spectral comparison",
     "description": "OpenAI proves this one-interval inequality in Lean. Proposition 4.5 applies it directly. Theorem 5.1 also uses it through a comparison for cyclic covers.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31",
     "citeName": "inequality"
    }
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
    "up": 15,
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "The local degree weights are standard. OpenAI fixes the interval width and specifies how Euler’s constant enters the estimate.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L81-L84",
     "citeName": "theta"
    }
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
    "up": 15,
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "These are the matrix, height and local terms in OpenAI’s Lean statement. Lemma 4.4 supplies the particular matrix used in this application.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L88-L100",
     "citeName": "Input"
    }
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
    "up": 15,
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "These are OpenAI’s admissibility and stability conditions. Lemmas 4.2 and 4.3 verify them for the three chosen directions.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L72-L75",
     "citeName": "Stable"
    }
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
    "up": 18,
    "L": 5,
    "origin": {
     "group": "framework",
     "label": "OpenAI definitions",
     "description": "OpenAI uses these approximate derivations to measure a second kind of local divisibility. The second bound must hold for every jet.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean#L15-L18",
     "citeName": "Jet"
    }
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
    "up": 15,
    "L": 5,
    "origin": {
     "group": "mixed",
     "label": "OpenAI lemmas · application here",
     "description": "The Lean argument uses OpenAI’s lemmas on integer values and division. The note specializes them to multiplicities at least seven. The proof below also derives the estimate directly.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets/Algebra.lean#L231-L233",
     "citeName": "JBound.div_loss"
    }
   },
   {
    "id": "limit",
    "guide": {
     "number": 23,
     "title": "Fifth roots of the bound",
     "role": "The bound on the bases is small enough to turn a congruence of two products into an equality.",
     "uses": {
      "fourfull": "Apply the bound to the three fifth powers before taking roots.",
      "full": "Every fifth power is four-full."
     },
     "usedBy": [
      "five",
      "identify"
     ],
     "passages": [
      "limit"
     ]
    },
    "n": 4,
    "k": "L",
    "d": "Bound · §5",
    "t": "The size of the bases",
    "fd": 1,
    "p": 11,
    "u": [
     25,
     7
    ],
    "keywords": "FermatGap.Bounded.specialize FermatGap.Bounded.Fifth.descend  Each of the three fifth powers is  four-full  because every nonzero prime multiplicity is a positive multiple of five.  In any primitive solution  x^5+y^5=z^5  one has   x,y&lt;z\\le28526 .  ",
    "up": 2,
    "L": 2,
    "origin": {
     "group": "note",
     "label": "Application of OpenAI’s theorem",
     "description": "The bound supplied by OpenAI is on the three fifth powers. Taking fifth roots gives the bound on their bases used here."
    }
   },
   {
    "id": "fourfull",
    "guide": {
     "number": 22,
     "title": "The four-full bound",
     "role": "This estimate bounds the three fifth powers themselves. Taking fifth roots then bounds their bases.",
     "uses": {
      "spectral": "The spectral comparison and the local cyclic estimate together give the global hypothesis of the rational bounds.",
      "full": "Every prime factor of each term must occur at least four times."
     },
     "usedBy": [
      "limit"
     ],
     "passages": [
      "fourfull"
     ]
    },
    "n": 4,
    "k": "T",
    "d": "Theorem 5.1",
    "t": "A bound for four-full sums",
    "fd": 2,
    "p": 11,
    "u": [
     18,
     7
    ],
    "keywords": "FermatGap.Direct.four_full RationalBounds rationalBounds global_of_spectral localBridge c4 on_PrimSum expense_four valid_four  Let  T,U,V  be positive, pairwise coprime integers satisfying one of  T=U+V,\\qquad U=T+V,\\qquad V=T+U .  If each of  T,U,V  is  4 -full, then  \\max\\{T,U,V\\}&lt;2^{74}. ",
    "up": 24,
    "L": 3,
    "origin": {
     "group": "oai",
     "label": "OpenAI theorem · four-full bound",
     "description": "This is the four-full part of OpenAI’s proved rational bounds. It combines Theorem 3.4 with a local estimate for cyclic covers. Here the condition on prime multiplicities is written as divisibility.",
     "cite": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Rational.lean#L179-L189",
     "citeName": "rationalBounds"
    }
   },
   {
    "id": "modp",
    "guide": {
     "number": 24,
     "title": "Separation modulo 101",
     "role": "The residue classes force exactly one base to be divisible by 101. The other two give a tenth root of unity.",
     "uses": {
      "full": "Pairwise coprimality rules out two bases divisible by 101."
     },
     "usedBy": [
      "five"
     ],
     "passages": [
      "modp"
     ]
    },
    "n": 4,
    "k": "L",
    "d": "Lemma 5.2",
    "t": "Separation modulo 101",
    "fd": 4,
    "p": 11,
    "u": [
     7
    ],
    "keywords": "FermatGap.Bounded.Fifth.sep FermatGap.Bounded.divides_one FermatGap.Bounded.square_mod  In a  primitive sum  the bases of the three powers are pairwise coprime.  In a primitive solution  x^5+y^5=z^5  precisely one base is divisible by   101 .  Denote that base by  c  and the other two by   a,b .  Then  a,b  are distinct, coprime and prime to   101 ,  and  a^{10}\\equiv b^{10}\\pmod{101^5}. ",
    "up": 2,
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "This computation uses residue classes and coprimality. It is independent of the height bound on the bases."
    }
   },
   {
    "id": "lift",
    "guide": {
     "number": 25,
     "title": "Lifting to the fifth power of 101",
     "role": "The cofactor of the difference of two tenth powers is a unit. The congruence of the two units therefore lifts uniquely.",
     "uses": {},
     "usedBy": [
      "five",
      "identify"
     ],
     "passages": [
      "lift"
     ]
    },
    "n": 4,
    "k": "L",
    "d": "Lemma 5.3",
    "t": "Lifting the congruence of two units",
    "fd": 4,
    "p": 12,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.lift  Put   M=101^5 .  If  s,t  are integers with  s\\equiv t\\not\\equiv0  modulo  101  and  s^{10}\\equiv t^{10}  modulo   M ,  then   s\\equiv t\\pmod M .  ",
    "up": 2,
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "Factoring a difference of tenth powers proves the lifting step. The only required invertibility is modulo 101."
    }
   },
   {
    "id": "ratios",
    "guide": {
     "number": 27,
     "title": "Ten representatives",
     "role": "The table gives all possible residues with representatives small enough to recover a rational number.",
     "uses": {},
     "usedBy": [
      "five",
      "identify"
     ],
     "passages": [
      "ratios"
     ]
    },
    "n": 4,
    "k": "L",
    "d": "Table · §5",
    "t": "The ten possible residues",
    "fd": 4,
    "p": 12,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.ratios FermatGap.Bounded.Fifth.covers_all FermatGap.Bounded.Fifth.classify FermatGap.Bounded.Fifth.representatives  Put   M=101^5 .  The tenth roots of unity modulo  101  are  \\pm1  and the eight ratios  u/v,v/u  below. Each pair satisfies   u^{10}\\equiv v^{10}\\pmod{M} .  ",
    "up": 2,
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "The representatives are checked by modular arithmetic. Their completeness follows from the degree of the polynomial."
    }
   },
   {
    "id": "identify",
    "guide": {
     "number": 28,
     "title": "Recovering the fraction",
     "role": "The products are too small to differ by a nonzero multiple of the modulus. The reduced fractions are equal.",
     "uses": {
      "ratios": "Only the ten tabulated residues need to be considered.",
      "lift": "The congruence of the cross products holds modulo the fifth power of 101.",
      "limit": "The bound on both bases puts the two positive cross products below the modulus."
     },
     "usedBy": [
      "five"
     ],
     "passages": [
      "identify"
     ]
    },
    "n": 4,
    "k": "L",
    "d": "Reconstruction · §5",
    "t": "From a residue to a rational number",
    "fd": 4,
    "p": 12,
    "u": [
     28,
     27,
     24
    ],
    "keywords": "FermatGap.Bounded.Fifth.identify  Let  a,b  be distinct coprime positive integers at most  28526  with  101\\nmid ab  and   a^{10}\\equiv b^{10}\\pmod{M} ,  where   M=101^5 .  Then   \\{a,b\\}=\\{7111,24504\\} .  ",
    "up": 2,
    "L": 2,
    "origin": {
     "group": "note",
     "label": "Deduction in this note",
     "description": "The reconstruction itself is elementary. The upper bound on the bases comes from OpenAI’s four-full bound (Theorem 5.1) and makes the congruence an equality."
    }
   },
   {
    "id": "mod41",
    "guide": {
     "number": 29,
     "title": "The obstruction modulo 41",
     "role": "The one surviving pair gives three possible residues for the missing fifth power. None is a fifth power modulo 41.",
     "uses": {},
     "usedBy": [
      "five"
     ],
     "passages": [
      "mod41"
     ]
    },
    "n": 4,
    "k": "L",
    "d": "Final obstruction · §5",
    "t": "The last pair modulo 41",
    "fd": 4,
    "p": 13,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.last_pair  Let  a,b  be the two specified bases and let  c  be the third. Depending on which fifth power is the sum,  c^5  is a sum or one of two differences.  The pair  (7111,24504)  cannot occur among the bases of a solution in fifth powers.  7111 24504 mod 41",
    "up": 2,
    "L": 2,
    "origin": {
     "group": "arithmetic",
     "label": "Elementary argument",
     "description": "Once the pair of bases is known, this final exclusion uses only the list of fifth powers modulo 41."
    }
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
    "p": 13,
    "u": [],
    "keywords": "lambda_sq_dvd_c exists_Solution_of_Solution'  Let   \\mathcal E=\\Z[\\omega] ,  with  \\omega  a primitive cube root of unity, and   \\lambda=\\omega-1 .  Suppose that  \\epsilon  is a unit and  a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1.  Put   m=\\ord_\\lambda(c) .  Then  m\\ge2  and the factors  P_i=a+\\omega^i b  have orders  3m-2,1,1  in a suitable order. ",
    "up": 3,
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This is the ramified-prime step in the classical descent for cubes. The Mathlib proof works in the third cyclotomic field.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L279-L290",
     "citeName": "lambda_sq_dvd_c"
    }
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
    "p": 14,
    "u": [
     31
    ],
    "keywords": "x_spec exists_cube_associated  Under the  conditions of the first step , rotate  b  so that  P_0  has order   3m-2 .  There are units  u,v  and pairwise coprime nonzero  X,Y,Z  prime to  \\lambda  for which  Y^3+uZ^3=v(\\lambda^{m-1}X)^3. ",
    "up": 3,
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This step uses unique factorization in the Eisenstein integers. Mathlib supplies the corresponding extraction of cubes up to units.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L567-L579",
     "citeName": "exists_cube_associated"
    }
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
    "p": 14,
    "u": [
     32,
     31
    ],
    "keywords": "formula2 u₄_eq_one_or_neg_one exists_Solution_multiplicity_lt  In the  factored equation    Y^3+uZ^3=v(\\lambda^{m-1}X)^3 ,  the unit  u  equals   \\pm1 .  A solution of multiplicity  m  therefore gives one of multiplicity   m-1 .  ",
    "up": 3,
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This is the strict decrease in the cubic descent. Mathlib expresses it as the existence of a solution with lower multiplicity.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Three.lean#L735-L738",
     "citeName": "exists_Solution_multiplicity_lt"
    }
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
    "p": 14,
    "u": [],
    "keywords": "not_minimal  If  X^2+Y^2=W^2  for positive integers with  \\gcd(X,Y)=1  and  Y  even, then  X=m^2-l^2,\\qquad Y=2ml,\\qquad W=m^2+l^2  with  m&gt;l&gt;0  coprime and of opposite parity. ",
    "up": 4,
    "L": 2,
    "origin": {
     "group": "mathlib",
     "label": "Classical · Mathlib",
     "description": "This is the classical parametrization of primitive Pythagorean triples. The linked Mathlib argument uses it in the fourth-power descent.",
     "cite": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Four.lean#L154-L253",
     "citeName": "not_minimal"
    }
   }
  ],
  "deepest": 5,
  "counts": [
   1,
   4,
   13,
   4,
   7,
   6
  ],
  "sources": {
   "release": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/README.md#L1-L7",
   "scope": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/docs/385.md#L10-L14",
   "edition": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/README.md#L3-L9",
   "spectral": "#p=fermat,large,bound,height,spectral",
   "cyclic": "#p=fermat,five,limit,fourfull",
   "product": "#p=fermat,large,bound",
   "gap": "#p=fermat,large,gap",
   "case5": "#p=fermat,five",
   "case3": "#p=fermat,cube",
   "case4": "#p=fermat,four",
   "height": "#p=fermat,large,bound,height",
   "spectralProof": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/SpectralBound/Inequality.lean#L21-L31",
   "spectralDef": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Spectral.lean#L129-L131",
   "rationalDef": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/RationalBounds.lean#L14-L17",
   "rationalProof": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Rational.lean#L179-L189",
   "local": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/LocalEstimate.lean#L88-L104",
   "bridge": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean#L35-L65",
   "target": "https://github.com/leanprover-community/mathlib4/blob/0df444a360eaa60ab8c11dca51a86af692955474/Mathlib/NumberTheory/FLT/Basic.lean#L52-L64"
  }
 },
 "note": {
  "items": {
   "fermat": {
    "ti": "Fermat’s Last Theorem",
    "st": "<p>For every integer <span class=\"m\">n\\ge3</span> and all positive integers <span class=\"nw\"><span class=\"m\">x,y,z</span>,</span></p><div class=\"dm\">x^n+y^n\\ne z^n .</div>",
    "pf": [
     {
      "html": "<p>Suppose that a solution exists. For <span class=\"nw\"><span class=\"m\">n\\ge7</span>,</span> <a class=\"r\" href=\"#p=large\" data-n=\"large\">Corollary 2.3</a> gives a contradiction. To see the key step, divide out the common factor and put <span class=\"nw\"><span class=\"m\">A=x^n</span>,</span> <span class=\"m\">B=y^n</span> and <span class=\"nw\"><span class=\"m\">C=z^n</span>.</span> After interchanging <span class=\"m\">x,y</span> if necessary, the gap between successive powers and the height estimate give</p><div class=\"dm\">C^{13}\\le (AB)^7 &lt; C^{13}.</div><p>The first inequality comes from <span class=\"nw\"><span class=\"m\">z-y\\ge1</span>.</span> The strict inequality follows from the height estimate. In the large-product range this estimate uses OpenAI’s spectral comparison and the prime multiplicities of <span class=\"nw\"><span class=\"m\">ABC</span>.</span></p><p>For <span class=\"nw\"><span class=\"m\">n=5</span>,</span> <a class=\"r\" href=\"#p=five\" data-n=\"five\">Proposition 5.4</a> uses OpenAI’s four-full bound and two congruences. The cases <span class=\"m\">n=3</span> and <span class=\"m\">n=4</span> follow by <a class=\"r\" href=\"#p=cube\" data-n=\"cube\">descent for cubes</a> and <a class=\"r\" href=\"#p=four\" data-n=\"four\">descent for fourth powers</a>. Finally, a solution for <span class=\"m\">n=6</span> would give</p><div class=\"dm\">(x^2)^3+(y^2)^3=(z^2)^3,</div><p>contradicting the cubic case. This exhausts the exponents.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Direct.fermat",
      "kind": "closed",
      "own": true,
      "statement": "theorem fermat : FermatLastTheorem :=\n  assemble product_bound four_full",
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
    "st": "<p>There are no positive integers <span class=\"m\">x,y,z</span> with <span class=\"nw\"><span class=\"m\">x^5+y^5=z^5</span>.</span></p>",
    "pf": [
     {
      "html": "<p>By <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">Lemma 2.1</a> take a primitive solution. Its terms are four-full. The <a class=\"r\" href=\"#p=limit\" data-n=\"limit\">bound deduced from OpenAI’s four-full estimate</a> gives <span class=\"nw\"><span class=\"m\">x,y,z\\le28526</span>.</span> By <a class=\"r\" href=\"#p=modp\" data-n=\"modp\">Lemma 5.2</a>, exactly one base <span class=\"m\">c</span> is divisible by <span class=\"nw\"><span class=\"m\">101</span>.</span> The remaining bases <span class=\"m\">a,b</span> satisfy</p><div class=\"dm\">a^{10}\\equiv b^{10}\\pmod{101^5}.</div><p>Thus <span class=\"m\">a/b</span> is a tenth root of unity modulo <span class=\"nw\"><span class=\"m\">101</span>.</span> The <a class=\"r\" href=\"#p=ratios\" data-n=\"ratios\">table of representatives</a> and <a class=\"r\" href=\"#p=lift\" data-n=\"lift\">Lemma 5.3</a> let us <a class=\"r\" href=\"#p=identify\" data-n=\"identify\">recover the fraction</a> from its residue modulo <span class=\"nw\"><span class=\"m\">101^5</span>.</span> Up to order the only possibility is <span class=\"nw\"><span class=\"m\">(a,b)=(7111,24504)</span>.</span> A <a class=\"r\" href=\"#p=mod41\" data-n=\"mod41\">last calculation modulo 41</a> rules it out.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.Fifth.no_pair",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.Fifth.descend",
      "kind": "deduction",
      "own": true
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
     },
     {
      "name": "PrimitiveSum",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/PrimitiveSum.lean#L16-L26",
      "file": "PrimitiveSum.lean",
      "lines": [
       16,
       26
      ],
      "statement": "structure PrimitiveSum (a b c : ℕ) : Prop where\n  a_pos : 0 < a\n  b_pos : 0 < b\n  c_pos : 0 < c\n  ab : a.Coprime b\n  bc : b.Coprime c\n  ac : a.Coprime c\n  eqn : a = b+c ∨ b = a+c ∨ c = a+b\n\ndef Full (k n : ℕ) : Prop :=\n  ∀ p : ℕ, p.Prime → p ∣ n → k ≤ n.factorization p",
      "project": "OpenAI"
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
   "limit": {
    "ti": "The size of the bases",
    "st": "<p>Each of the three fifth powers is <a class=\"r\" href=\"#p=full\" data-n=\"full\">four-full</a> because every nonzero prime multiplicity is a positive multiple of five.</p><p>In any primitive solution <span class=\"m\">x^5+y^5=z^5</span> one has <span class=\"nw\"><span class=\"m\">x,y&lt;z\\le28526</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Each fifth power is <a class=\"r\" href=\"#p=full\" data-n=\"full\">four-full</a>. By <a class=\"r\" href=\"#p=fourfull\" data-n=\"fourfull\">Theorem 5.1</a> we have <span class=\"nw\"><span class=\"m\">z^5&lt;2^{74}</span>.</span> Now <span class=\"nw\"><span class=\"m\">28526^5&lt;2^{74}&lt;28527^5</span>,</span> which proves the bound.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.specialize",
      "kind": "deduction",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.Fifth.descend",
      "kind": "deduction",
      "own": true
     }
    ]
   },
   "fourfull": {
    "ti": "A bound for four-full sums",
    "st": "<p>Let <span class=\"m\">T,U,V</span> be positive, pairwise coprime integers satisfying one of</p><div class=\"dm\">T=U+V,\\qquad U=T+V,\\qquad V=T+U .</div><p>If each of <span class=\"m\">T,U,V</span> is <span class=\"m\">4</span>-full, then</p><div class=\"dm\">\\max\\{T,U,V\\}&lt;2^{74}.</div>",
    "pf": [
     {
      "html": "<p>OpenAI’s Lean proof combines <a class=\"r\" href=\"#p=spectral\" data-n=\"spectral\">the spectral inequality</a> with a local cyclic estimate. For positive integers the inequality <span class=\"m\">\\operatorname{ord}_p(T)\\ge4</span> for every prime <span class=\"m\">p\\mid T</span> is equivalent to <span class=\"m\">p^4\\mid T</span> for each such prime. The bound applies to the terms themselves. In the application these terms are fifth powers.</p><p>Here <a class=\"r\" href=\"#p=full\" data-n=\"full\">four-full</a> means that every prime divisor occurs with exponent at least four.</p>"
     }
    ],
    "heading": "Source and specialization",
    "lean": [
     {
      "name": "FermatGap.Direct.four_full",
      "kind": "closed",
      "own": true,
      "walk": true
     },
     {
      "name": "RationalBounds",
      "kind": "definition",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/RationalBounds.lean#L14-L17",
      "file": "RationalBounds.lean",
      "lines": [
       14,
       17
      ],
      "statement": "structure RationalBounds : Prop where\n  c4_lt {T U V : ℕ} :\n    PrimitiveSum T U V → Full 4 T → Full 4 U → Full 4 V →\n    max T (max U V) < 2^74",
      "project": "OpenAI"
     },
     {
      "name": "rationalBounds",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Rational.lean#L179-L189",
      "file": "Rational.lean",
      "lines": [
       179,
       189
      ],
      "statement": "public theorem rationalBounds (global : Global Shape.Local) : RationalBounds where\n  c4_lt h fT fU fV := by\n    rcases h.eqn with e|e|e\n    · have := Fiber.c4 global h fT fU fV e\n      omega\n    · have := Fiber.c4 global h.bac fU fT fV e\n      omega\n    · have := Fiber.c4 global h.cab fV fT fU e\n      omega\n  c6 := Fiber.c6 global\n  c3_lt := Fiber.c3 global",
      "project": "OpenAI"
     },
     {
      "name": "global_of_spectral",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean#L35-L65",
      "file": "Bridge.lean",
      "lines": [
       35,
       65
      ],
      "statement": "public theorem global_of_spectral (hsi : SpectralInequality) (hlb : LocalBridge) :\n    Global Shape.Local := by\n  intro s w R ι _ _ a b q A g cap hw hs hr hab hq hg hc hA hl hcap\n  choose z hz using fun i ↦ IsAlgClosed.exists_pow_nat_eq (a i / b i) s.n_pos\n  obtain ⟨K, _, _, _, f, hf⟩ := exists_field\n    ((((Set.finite_range a).union (Set.finite_range b)).union (Set.finite_range z)).insert w)\n  obtain ⟨w', rfl⟩ := hf (Set.mem_insert _ _)\n  choose a' ha using fun i ↦ hf (show a i ∈ _ from .inr (.inl (.inl ⟨i, rfl⟩)))\n  choose b' hb using fun i ↦ hf (show b i ∈ _ from .inr (.inl (.inr ⟨i, rfl⟩)))\n  choose z' he using fun i ↦ hf (show z i ∈ _ from .inr (.inr ⟨i, rfl⟩))\n  have hw' : s.Root w' := f.injective (by simpa [Shape.Root] using hw)\n  have := totally_complex hw'\n  have hz' (i) : z' i ^ s.n = a' i / b' i :=\n    f.injective (by rw [map_pow, he, hz, map_div₀, ha, hb])\n  have hm (i) : f (a' i / b' i) ∈ R := by rw [map_div₀, ha, hb]; exact hab i\n  obtain ⟨L, hL, hf'⟩ := cyclic_framed s f R w' hw' hs hr\n  have hframe (i) := hf' (z' i) (by rw [hz']; exact hm i)\n  refine (field_bound hsi hlb hq a' b' z' hw' hz' ?_ hframe hg hc ?_ ?_ hcap).trans ?_\n  · intro i\n    obtain ⟨h₀, h₁, h₂⟩ := hr _ (hm i)\n    exact ⟨fun h ↦ h₀ (by rw [h, map_zero]), fun h ↦ h₁ (by rw [h, map_one]),\n      fun h ↦ h₂ (by rw [h, map_neg, map_one])⟩\n  · intro i σ\n    obtain ⟨τ, rfl⟩ := Emb.exists_comp_eq f σ\n    simpa only [RingHom.comp_apply, ha, hb] using hA i τ\n  · intro p σ\n    obtain ⟨τ, rfl⟩ := Emb.exists_comp_eq f σ\n    simpa only [RingHom.comp_apply, ha, hb] using hl p τ\n  · obtain ⟨i⟩ : Nonempty ι := inferInstance\n    have hp := (hframe i).1\n    gcongr",
      "project": "OpenAI"
     },
     {
      "name": "localBridge",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/LocalEstimate.lean#L88-L104",
      "file": "LocalEstimate.lean",
      "lines": [
       88,
       104
      ],
      "statement": "theorem localBridge : LocalBridge := by\n  intro s p q hq w z t g hw he _ h₁ h₂ h\n  subst t\n  change s.Witness hq w z g\n  have hn (b : Bool) : z ^ s.n ≠ ε b := by cases b <;> assumption\n  cases h with\n  | inactive hz _ hg => exact witness_inactive hq hw h₁ hz hg\n  | active b c d hz ht hc hd hd₀ hdc hg =>\n    obtain ⟨hcorr, hcl, F, hσ, hp, hne, hs⟩ := active_slope hw hz ht (hn b)\n    rw [← hσ] at hg\n    exact Witness.mark hq hcorr (s.vf_le p.val b) F hp hne\n      (hσ.ge.trans' (s.weightLog_nonneg b)) hd₀ hdc (hs.mono hc hd) hg b hcl\n  | light b hz ht hg =>\n    obtain ⟨hcorr, _, F, _, hp, _, hs⟩ := active_slope hw hz ht (hn b)\n    rw [← sub_le_iff_le_add', le_min_iff] at hg\n    exact Witness.zero hq hcorr (s.vf_le p.val b) F hp hg.1\n      (hs.mono (s.depth_pos p.val b ht).le hg.2)",
      "project": "OpenAI"
     },
     {
      "name": "c4",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Rational.lean#L127-L147",
      "file": "Rational.lean",
      "lines": [
       127,
       147
      ],
      "statement": "private lemma c4 (global : Global Shape.Local)\n    (h : PrimitiveSum T U V) (fT : Full 4 T) (fU : Full 4 U) (fV : Full 4 V)\n    (eq : T = U + V) :\n    T < 2^74 := by\n  by_contra! ge\n  have low : 74 * log 2 ≤ log T := by exact_mod_cast bitlog ge\n  have g : four.Valid (4 : ℕ) 0.54638 := by exact_mod_cast valid_four\n  have tp := h.a_pos\n  have up := h.b_pos\n  have big : 9 ≤ (log 2 + log T)/2 := by linarith only [low,log_two_gt_d9]\n  have top : log ((U : ℝ) ^ (2/four.d) + (V : ℝ) ^ (2/four.d))\n      ≤ (log 2 + log T)/2 := by\n    rw [show 2/four.d = 1/2 by norm_num [d_four], ← sqrt_eq_rpow,\n      ← sqrt_eq_rpow, ← log_mul (by norm_num) (by positivity),\n      ← log_sqrt (by positivity), eq, Nat.cast_add]\n    refine log_le_log (by positivity) (le_sqrt_of_sq_le ?_)\n    linarith only [sq_nonneg (√(U:ℝ) - √(V:ℝ)),\n      sq_sqrt (Nat.cast_nonneg U), sq_sqrt (Nat.cast_nonneg V)]\n  have b := on_PrimSum global h fT fU fV g le_rfl\n    (by norm_num [d_four]) (by norm_num [d_four]) big top\n  linarith only [b, expense_four, low, log_two_gt_d9]",
      "project": "OpenAI"
     },
     {
      "name": "on_PrimSum",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Rational.lean#L67-L99",
      "file": "Rational.lean",
      "lines": [
       67,
       99
      ],
      "statement": "private lemma on_PrimSum (global : Global Shape.Local)\n    (h : PrimitiveSum T U V) (fT : Full m T) (fU : Full u U) (fV : Full v V)\n    (good : F.Valid m j) (nn : 0 ≤ r)\n    (rateU : 1 ≤ r*u + u / F.d) (rateV : F.d ≤ v)\n    {A : ℝ} (big : 9 ≤ A)\n    (top : log ((U : ℝ) ^ (2 / F.d) + (V : ℝ) ^ (2 / F.d)) ≤ A) :\n    j * log T - r * log U ≤ A + F.expense 1 := by\n  have m3 : 3 ≤ m := by exact_mod_cast good.min_three\n  obtain ⟨X,Y,absX,absY,diff,opp⟩ := signed h fT (by omega)\n  have fam : F.Family (fun _ : Unit => (X : Qbar)) (fun _ => (Y : Qbar)) := by\n    have x : (X : Qbar) ≠ 0 := by exact_mod_cast show X ≠ 0 from by have := h.b_pos; omega\n    have y : (Y : Qbar) ≠ 0 := by exact_mod_cast show Y ≠ 0 from by have := h.c_pos; omega\n    have xy : (X : Qbar) ≠ Y := by exact_mod_cast show X ≠ Y from by have := h.a_pos; omega\n    exact ⟨fun _ => x, fun _ => y, fun _ => xy, fun _ _ => by exact_mod_cast opp, by simp⟩\n  rw [← Fintype.card_unit]\n  refine bound global good fam\n    (((HasPrimeSum.factorization T).const_mul j).sub\n      ((HasPrimeSum.factorization U).const_mul r)) big ?_ ?_\n  · intro σ i\n    have norm (z : ℤ) : ‖σ z‖ = z.natAbs := by simp\n    rw [arch, norm, norm, absX, absY]\n    exact top\n  · intro p σ\n    rw [map_intCast, map_intCast]\n    have inp : F.Input m j (X : PadicAlgCl p.val) Y (j * ν p T - r * ν p U) := by\n      have tax := mul_nonneg nn (ν_nonneg p U)\n      refine .mk (pays_int p h.b_pos absX fU nn rateU) ?_ (ν_min p h) ?_\n        (ν_order p fT) tax le_rfl\n      · exact (pays_int p h.c_pos absY fV (le_refl 0)\n          (by simpa using (one_le_div F.d_pos).mpr rateV)).mono (by simpa using tax)\n      · rw [← Int.cast_sub, diff, Int.cast_natCast, ν, Nat.factorization_def _ p.property]\n        exact .natCast h.a_pos.ne'\n    exact ⟨fun _ => _, fun _ => inp, by simp [ν]⟩",
      "project": "OpenAI"
     },
     {
      "name": "expense_four",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/FiberNumbers.lean#L20-L22",
      "file": "FiberNumbers.lean",
      "lines": [
       20,
       22
      ],
      "statement": "lemma expense_four : four.expense 1 ≤ 2.020 := by\n  simp [expense, s, delta, e, d, k, n, budget, q, totalLoss]\n  beal_num",
      "project": "OpenAI"
     },
     {
      "name": "valid_four",
      "kind": "imported",
      "own": true,
      "gh": "https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/FiberNumbers.lean#L28-L29",
      "file": "FiberNumbers.lean",
      "lines": [
       28,
       29
      ],
      "statement": "lemma valid_four : four.Valid 4 0.54638 := by\n  constructor <;> simp [unitGain, q, minM, s, score, weightLog, same, cap] <;> beal_num",
      "project": "OpenAI"
     }
    ]
   },
   "modp": {
    "ti": "Separation modulo 101",
    "st": "<p>In a <a class=\"r\" href=\"#p=full\" data-n=\"full\">primitive sum</a> the bases of the three powers are pairwise coprime.</p><p>In a primitive solution <span class=\"m\">x^5+y^5=z^5</span> precisely one base is divisible by <span class=\"nw\"><span class=\"m\">101</span>.</span> Denote that base by <span class=\"m\">c</span> and the other two by <span class=\"nw\"><span class=\"m\">a,b</span>.</span> Then <span class=\"m\">a,b</span> are distinct, coprime and prime to <span class=\"nw\"><span class=\"m\">101</span>,</span> and</p><div class=\"dm\">a^{10}\\equiv b^{10}\\pmod{101^5}.</div>",
    "pf": [
     {
      "html": "<p>The nonzero fifth powers modulo <span class=\"m\">101</span> form the set</p><div class=\"dm\">S=\\{\\pm1,\\pm6,\\pm10,\\pm14,\\pm17,\\pm32,\\pm36,\\pm39,\\pm41,\\pm44\\}.</div><p>One can obtain this list by taking successive powers of <span class=\"nw\"><span class=\"m\">32=2^5</span>.</span> They give twenty distinct residues, and every nonzero fifth power satisfies <span class=\"m\">t^{20}=1</span> in <span class=\"nw\"><span class=\"m\">\\mathbb F_{101}</span>.</span> Subtracting <span class=\"m\">1</span> from each entry shows that <span class=\"m\">S</span> and <span class=\"m\">1+S</span> are disjoint. Since <span class=\"m\">S</span> is a multiplicative group, dividing a putative relation <span class=\"m\">s+t=u</span> in <span class=\"m\">S</span> by <span class=\"m\">s</span> rules out every such relation. At least one base is divisible by <span class=\"nw\"><span class=\"m\">101</span>,</span> and coprimality permits only one. Equality of the two summands would force <span class=\"nw\"><span class=\"m\">x=y=1</span>,</span> which is impossible since <span class=\"m\">2</span> is not a fifth power. Both summands are smaller than the sum. Finally <span class=\"nw\"><span class=\"m\">c^5\\equiv0\\pmod{101^5}</span>,</span> so <span class=\"m\">a^5\\equiv\\pm b^5</span> modulo <span class=\"m\">101^5</span> in every ordering. Squaring proves the claim.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.Fifth.sep",
      "kind": "calculation",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.divides_one",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.square_mod",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "lift": {
    "ti": "Lifting the congruence of two units",
    "st": "<p>Put <span class=\"nw\"><span class=\"m\">M=101^5</span>.</span> If <span class=\"m\">s,t</span> are integers with <span class=\"m\">s\\equiv t\\not\\equiv0</span> modulo <span class=\"m\">101</span> and <span class=\"m\">s^{10}\\equiv t^{10}</span> modulo <span class=\"nw\"><span class=\"m\">M</span>,</span> then <span class=\"nw\"><span class=\"m\">s\\equiv t\\pmod M</span>.</span></p>",
    "pf": [
     {
      "html": "<p>In the factorization</p><div class=\"dm\">s^{10}-t^{10}=(s-t)\\sum_{j=0}^9s^{9-j}t^j</div><p>the sum is congruent to <span class=\"nw\"><span class=\"m\">10s^9\\not\\equiv0\\pmod{101}</span>.</span> It is therefore invertible modulo <span class=\"nw\"><span class=\"m\">M</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.Fifth.lift",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "ratios": {
    "ti": "The ten possible residues",
    "st": "<p>Put <span class=\"nw\"><span class=\"m\">M=101^5</span>.</span> The tenth roots of unity modulo <span class=\"m\">101</span> are <span class=\"m\">\\pm1</span> and the eight ratios <span class=\"m\">u/v,v/u</span> below. Each pair satisfies <span class=\"nw\"><span class=\"m\">u^{10}\\equiv v^{10}\\pmod{M}</span>.</span></p>",
    "pf": [
     {
      "html": "<div class=\"dm\">\\begin{array}{rrrrr} u &amp; v &amp; u/v\\bmod101 &amp; v/u\\bmod101 &amp; u^{10},v^{10}\\bmod M\\\\ \\hline 64081 &amp;6657 &amp;6&amp;17&amp;135766203\\\\ 337944&amp;313475&amp;14&amp;65&amp;5325259556\\\\ 24504&amp;7111&amp;36&amp;87&amp;10358406782\\\\ 148229&amp;151936&amp;84&amp;95&amp;1921326635\\\\ \\end{array}</div><p>For each pair one checks <span class=\"nw\"><span class=\"m\">\\gcd(u,v)=1</span>,</span> <span class=\"m\">101\\nmid uv</span> and <span class=\"nw\"><span class=\"m\">u^{10}\\equiv v^{10}\\pmod M</span>.</span> For the last column, square twice, multiply by the original number and square again, reducing after each step. The eight residues are distinct and different from <span class=\"nw\"><span class=\"m\">\\pm1</span>.</span> A polynomial of degree ten over a field has at most ten roots, so the list is exhaustive.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.Fifth.ratios",
      "kind": "definition",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.Fifth.covers_all",
      "kind": "calculation",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.Fifth.classify",
      "kind": "lemma",
      "own": true
     },
     {
      "name": "FermatGap.Bounded.Fifth.representatives",
      "kind": "calculation",
      "own": true
     }
    ]
   },
   "identify": {
    "ti": "From a residue to a rational number",
    "st": "<p>Let <span class=\"m\">a,b</span> be distinct coprime positive integers at most <span class=\"m\">28526</span> with <span class=\"m\">101\\nmid ab</span> and <span class=\"nw\"><span class=\"m\">a^{10}\\equiv b^{10}\\pmod{M}</span>,</span> where <span class=\"nw\"><span class=\"m\">M=101^5</span>.</span> Then <span class=\"nw\"><span class=\"m\">\\{a,b\\}=\\{7111,24504\\}</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Use the <a class=\"r\" href=\"#p=ratios\" data-n=\"ratios\">table of representatives</a> for the tenth root of unity <span class=\"m\">a/b</span> modulo <span class=\"nw\"><span class=\"m\">101</span>.</span></p><p>If <span class=\"nw\"><span class=\"m\">a/b\\equiv-1\\pmod{101}</span>,</span> apply Lemma <a class=\"r\" href=\"#p=lift\" data-n=\"lift\">5.3</a> to <span class=\"m\">a</span> and <span class=\"nw\"><span class=\"m\">M-b</span>.</span> Then <span class=\"nw\"><span class=\"m\">M\\mid a+b</span>,</span> impossible since <span class=\"nw\"><span class=\"m\">0&lt;a+b&lt;M</span>.</span> In every other case choose <span class=\"m\">(u,v)</span> from the table or reverse its entries, using <span class=\"m\">(1,1)</span> for the root <span class=\"nw\"><span class=\"m\">1</span>.</span> Thus</p><div class=\"dm\">va\\equiv ub\\pmod{101},\\qquad (va)^{10}\\equiv(ub)^{10}\\pmod M .</div><p>By Lemma <a class=\"r\" href=\"#p=lift\" data-n=\"lift\">5.3</a>, <span class=\"nw\"><span class=\"m\">va\\equiv ub\\pmod M</span>.</span> Both products are positive and at most</p><div class=\"dm\">337944\\cdot28526&lt;101^5 .</div><p>They must be equal. Since <span class=\"m\">a/b</span> and <span class=\"m\">u/v</span> are both in lowest terms, we obtain <span class=\"nw\"><span class=\"m\">(a,b)=(u,v)</span>.</span> The pair <span class=\"m\">(1,1)</span> is excluded by <span class=\"nw\"><span class=\"m\">a\\ne b</span>.</span> The only remaining pair consistent with <a class=\"r\" href=\"#p=limit\" data-n=\"limit\">(5.1)</a>, up to interchange, is <span class=\"nw\"><span class=\"m\">(7111,24504)</span>.</span></p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.Fifth.identify",
      "kind": "lemma",
      "own": true
     }
    ]
   },
   "mod41": {
    "ti": "The last pair modulo 41",
    "st": "<p>Let <span class=\"m\">a,b</span> be the two specified bases and let <span class=\"m\">c</span> be the third. Depending on which fifth power is the sum, <span class=\"m\">c^5</span> is a sum or one of two differences.</p><p>The pair <span class=\"m\">(7111,24504)</span> cannot occur among the bases of a solution in fifth powers.</p>",
    "pf": [
     {
      "html": "<p>Modulo <span class=\"m\">41</span> these two bases have fifth powers <span class=\"m\">1</span> and <span class=\"nw\"><span class=\"m\">14</span>.</span> Depending on the position of <span class=\"m\">c</span> in the equation, <span class=\"m\">c^5</span> would be <span class=\"nw\"><span class=\"m\">15</span>,</span> <span class=\"m\">13</span> or <span class=\"m\">28</span> modulo <span class=\"nw\"><span class=\"m\">41</span>.</span> The complete list of fifth powers modulo <span class=\"m\">41</span> is <span class=\"nw\"><span class=\"m\">0,1,3,9,14,27,32,38,40</span>.</span> It contains none of these three residues.</p>"
     }
    ],
    "heading": "Proof",
    "lean": [
     {
      "name": "FermatGap.Bounded.Fifth.last_pair",
      "kind": "calculation",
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
      "tex": "The four-full estimate bounds the bases at exponent five. The congruence argument finishes this case.",
      "uses": [
       25,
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
  "fourfull": [
   {
    "name": "FermatGap.Direct.four_full",
    "summary_tex": "Only the four-full part of the cyclic rational bounds is needed.",
    "steps": [
     {
      "id": "1",
      "tex": "Use the one-interval spectral inequality with the local estimate for cyclic covers.",
      "uses": [
       18
      ]
     },
     {
      "id": "2",
      "tex": "Apply the resulting rational bound to the three primitive terms. Multiplicity at least four means divisibility by the fourth power of every prime factor.",
      "uses": [
       7
      ]
     }
    ]
   }
  ]
 }
};
