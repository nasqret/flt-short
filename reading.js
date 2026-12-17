window.FLT_READING = {
 "graph": {
  "title": "Fermat’s Last Theorem from spectral height inequalities",
  "artifact": {
   "repository": "nasqret/flt-short",
   "edition": "Lean 4.33.1",
   "commit": "afbaf09383239d7800a3bbde5b8aaa379c87541d28facb44d7c6d149764cc3eb"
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
    "href": "fermat.pdf#page=5"
   },
   {
    "slug": "section5",
    "title": "§5 · Fifth powers",
    "href": "fermat.pdf#page=9"
   },
   {
    "slug": "section6",
    "title": "§6 · Classical descent",
    "href": "fermat.pdf#page=10"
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
    "L": 0
   },
   {
    "id": "large",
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
    "L": 1
   },
   {
    "id": "five",
    "n": 4,
    "k": "P",
    "d": "Proposition 5.4",
    "t": "Fifth powers",
    "fd": 4,
    "p": 10,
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
    "L": 1
   },
   {
    "id": "cube",
    "n": 5,
    "k": "P",
    "d": "Proposition 6.1",
    "t": "Descent in the Eisenstein integers",
    "fd": 5,
    "p": 10,
    "u": [
     31,
     32,
     33,
     6
    ],
    "keywords": "fermatLastTheoremThree FermatLastTheoremForThreeGen  For all positive integers  x,y,z  one has   x^3+y^3\\ne z^3 .   3 6 sixth power",
    "up": 0,
    "L": 1
   },
   {
    "id": "four",
    "n": 5,
    "k": "P",
    "d": "Proposition 6.2",
    "t": "Two right triangles and a smaller square",
    "fd": 5,
    "p": 12,
    "u": [
     34
    ],
    "keywords": "not_fermat_42 fermatLastTheoremFour not_minimal  For all nonzero integers  x,y  and every integer   w ,    x^4+y^4\\ne w^2 .  In particular  x^4+y^4\\ne z^4  for all positive integers   x,y,z .  ",
    "up": 0,
    "L": 1
   },
   {
    "id": "gap",
    "n": 1,
    "k": "L",
    "d": "Lemma 2.2",
    "t": "The lower bound from consecutive powers",
    "fd": 1,
    "p": 2,
    "u": [],
    "keywords": "FermatGap.growth FermatGap.product_gap FermatGap.seventh_power FermatGap.exclude  Suppose that   n\\ge4 ,   0&lt;y&lt;z  are integers, and  0&lt;A\\le B=y^n  with   A+B=C=z^n .  Then  C^2\\le zAB .  If   n\\ge7 ,  it follows that   C^{13}\\le(AB)^7 .  ",
    "up": 1,
    "L": 2
   },
   {
    "id": "reduce",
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
    "L": 2
   },
   {
    "id": "full",
    "n": 0,
    "k": "D",
    "d": "Definition 1.1",
    "t": "Primitive sums and full powers",
    "fd": 1,
    "p": 1,
    "u": [],
    "keywords": "FermatGap.SevenFull FermatGap.Direct.Data PrimitiveSum  A positive integer  m  is   k -full  if  p^k\\mid m  for every prime   p\\mid m .  We call a sum  A+B=C   primitive  if  A,B,C  are pairwise coprime positive integers.  primitive k-full 7-full four-full",
    "up": 8,
    "L": 3
   },
   {
    "id": "bound",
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
    "keywords": "FermatGap.Direct.product_bound FermatGap.Direct.product FermatGap.Direct.proposition1  For every primitive sum  A+B=C  for which  ABC  is  7 -full,  (AB)^7&lt;C^{13}. ",
    "up": 1,
    "L": 2
   },
   {
    "id": "height",
    "n": 3,
    "k": "P",
    "d": "Proposition 4.5",
    "t": "The logarithmic height inequality",
    "fd": 2,
    "p": 8,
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
    "L": 3
   },
   {
    "id": "size",
    "n": 3,
    "k": "S",
    "d": "Notation · §4",
    "t": "Constants for the interval $[1,2)$",
    "fd": 2,
    "p": 5,
    "u": [
     23,
     7
    ],
    "keywords": "FermatGap.Direct.order_of_factor FermatGap.Direct.Data.big FermatGap.Direct.Data.logC  For the rest of this section suppose that  A+B=C  is primitive and  ABC  is  7 -full. Every prime divides at most one of   A,B,C .  In particular, each is  7 -full. Since  C\\ge2  has a prime divisor,  C\\ge2^7=128,\\qquad \\log C&gt;4 .  Write  X=\\log(AB)  and   Y=\\log C .  We use the interval   [1,2) ,  for which  W=1/2  and   R=2 .  Put   k=27/40 ,   r=6/7  and   \\delta=\\tfrac14\\log(4/3) .  Define  J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .  The number  r  comes from Lemma  3.2 . The integral measures the gain per unit of prime multiplicity in logarithmic units. The constant  \\delta  will be the common value of   S_v .  ",
    "up": 9,
    "L": 4
   },
   {
    "id": "split",
    "n": 3,
    "k": "R",
    "d": "Case split · §4",
    "t": "When stability is needed",
    "fd": 1,
    "p": 6,
    "u": [
     12,
     10
    ],
    "keywords": "FermatGap.Direct.Large FermatGap.Direct.net  With   X=\\log(AB) ,    Y=\\log C ,  it suffices to treat the range   2X\\ge3Y .  ",
    "up": 9,
    "L": 4
   },
   {
    "id": "integral",
    "n": 3,
    "k": "L",
    "d": "Lemma 4.1",
    "t": "An explicit coefficient above $7/20$",
    "fd": 6,
    "p": 5,
    "u": [
     10
    ],
    "keywords": "FermatGap.Direct.J FermatGap.Direct.J_log FermatGap.Direct.J_eval FermatGap.Direct.coefficient FermatGap.Direct.coefficient_upper  Let   k=27/40 ,   r=6/7  and   \\delta=\\tfrac14\\log(4/3) .  Set  J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .  We have  J=\\frac7{20}+k\\log\\frac{12800}{11907}, \\qquad \\frac7{20}&lt;q&lt;\\frac38. ",
    "up": 8,
    "L": 3
   },
   {
    "id": "error",
    "n": 3,
    "k": "L",
    "d": "Real estimate · §4",
    "t": "The sign of the error",
    "fd": 6,
    "p": 8,
    "u": [
     10
    ],
    "keywords": "FermatGap.Direct.euler_lower FermatGap.Direct.real_bound  For  C\\ge128  and Euler’s constant   \\gamma ,   \\begin{aligned} &amp;\\tfrac12\\log(1+C^{-2})+\\tfrac14\\log3\\\\ &amp;\\quad +3\\log2-\\gamma-\\log(2\\pi)&lt;0. \\end{aligned} ",
    "up": 9,
    "L": 4
   },
   {
    "id": "vectors",
    "n": 3,
    "k": "S",
    "d": "Construction · §4.1",
    "t": "The three directions at finite places",
    "fd": 3,
    "p": 6,
    "u": [
     21,
     7
    ],
    "keywords": "FermatGap.Direct.basis FermatGap.Direct.basis_det FermatGap.Direct.flag FermatGap.Direct.Data.fits_prime  Assume  A+B=C  is primitive and  ABC  is  7 -full. Put   k=27/40 ,   r=6/7  and   [u,v]=u_1v_2-u_2v_1 .   Take   K=\\Q(\\zeta_3) ,  where  \\zeta_3  is a primitive cube root of unity. This imaginary quadratic field is totally complex and Galois. Put   x=(A,C) .  For  v\\mid p  let  m_p=\\ord_p(ABC),\\qquad c_v=m_p\\log p,\\qquad w_v=kc_v,\\qquad d_v=rc_v.  Choose the two vectors in the following table. The last case includes all primes outside   ABC .   \\begin{array}{ccccc} &amp;\\alpha_v&amp;\\beta_v&amp;[x,\\beta_v]&amp;[\\alpha_v,x]/[x,\\beta_v]\\\\ \\hline p\\mid A &amp;(0,1)&amp;(-1,0)&amp; C&amp;-A/C\\\\ p\\mid B &amp;(1,1)&amp;(0,1)&amp; A&amp;B/A\\\\ p\\nmid AB &amp;(1,0)&amp;(0,1)&amp; A&amp;C/A\\\\ \\end{array} ",
    "up": 15,
    "L": 5
   },
   {
    "id": "local",
    "n": 3,
    "k": "L",
    "d": "Lemma 4.2",
    "t": "Adding the contributions of all primes",
    "fd": 3,
    "p": 6,
    "u": [
     14,
     23,
     20,
     10
    ],
    "keywords": "FermatGap.Direct.Data.fits FermatGap.Direct.finite_flags FermatGap.Direct.psi_scaled FermatGap.Direct.total_mass  Take the  three directions  with  I=[1,2)  and the  constants of §4 .  These data are admissible at   x ,  and  \\Psi_v=c_v J,\\qquad \\sum_v n_v c_v=X+Y . ",
    "up": 9,
    "L": 4
   },
   {
    "id": "stable",
    "n": 3,
    "k": "L",
    "d": "Lemma 4.3",
    "t": "Uniform stability for all test vectors",
    "fd": 2,
    "p": 7,
    "u": [
     14,
     21,
     10
    ],
    "keywords": "FermatGap.Direct.Data.signed_mass FermatGap.Direct.Data.balance_le FermatGap.Direct.Data.stable  Assume the  hypotheses of §4  and   2X\\ge3Y .  The  local data  are stable for   [1,2) .  ",
    "up": 9,
    "L": 4
   },
   {
    "id": "form",
    "n": 3,
    "k": "L",
    "d": "Lemma 4.4",
    "t": "Equal costs in three directions",
    "fd": 2,
    "p": 7,
    "u": [
     20,
     14
    ],
    "keywords": "FermatGap.Direct.frame FermatGap.Direct.frame_gram FermatGap.Direct.input FermatGap.Direct.adj_value FermatGap.Direct.fee_metric  Use  x=(A,C)  and the  three directions . Let   \\delta=\\tfrac14\\log(4/3) .   Let  D=C^2+1  and   N=C^2+2AB .  For the family of vectors  (A,C),\\quad (B,C),\\quad (1,1),\\quad \\underbrace{(1,0),\\ldots,(1,0)}_{N\\ \\text{copies}},\\quad (0,0),\\quad (0,0),  the conditions of Section  3.3  hold. For every embedding  \\sigma  and every finite place   v ,   M_\\sigma=D\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}, \\qquad h=\\tfrac12\\log(3D^2),\\qquad S_v=\\delta .  inverse quadratic form equal cost matrix",
    "up": 9,
    "L": 4
   },
   {
    "id": "spectral",
    "n": 2,
    "k": "T",
    "d": "Theorem 3.4",
    "t": "Spectral comparison on one interval",
    "fd": 2,
    "p": 5,
    "u": [
     19,
     21,
     20
    ],
    "keywords": "Bound SpectralInequality inequality  Fix the  field, interval and normalizations . Use a nonzero integral vector   x ,  a  family of integral vectors  containing its conjugates, and  admissible, stable local data . Then  \\sum_v n_v\\bigl(\\Psi_v+2W\\Delta_v-w_vS_v\\bigr) \\le W\\bigl(h+2\\log R+4\\theta_I\\bigr). ",
    "up": 9,
    "L": 4
   },
   {
    "id": "band",
    "n": 2,
    "k": "S",
    "d": "Normalization · §3.2",
    "t": "Places, degrees and interval width",
    "fd": 2,
    "p": 4,
    "u": [],
    "keywords": "len width theta  Use natural logarithms and write   [u,v]=u_1v_2-u_2v_1 .   Let  K/\\Q  be a totally complex Galois number field with ring of integers   \\mathcal O_K .  For every finite place  v  over   p ,  fix an embedding  K\\hookrightarrow\\overline{\\Q}_p  inducing   v .  Use  |p|_v=p^{-1},\\qquad n_v=\\frac{[K_v:\\Q_p]}{[K:\\Q]} .  In particular   \\sum_{v\\mid p}n_v=1 ,  since  K\\otimes_\\Q\\Q_p\\simeq\\prod_{v\\mid p}K_v  as  \\Q_p -algebras. All sums indexed by  v  below run over finite places. For an interval  I=[a,b)  with   0&lt;a&lt;b ,  put   R=b/a ,   W=1/a-1/b  and  \\theta_I=\\frac12\\left(\\frac{R\\log R}{R-1}-\\log(R-1)-\\gamma-\\log(2\\pi)\\right),  where   \\gamma=\\lim_{j\\to\\infty}(\\sum_{i=1}^j1/i-\\log j) .  ",
    "up": 18,
    "L": 5
   },
   {
    "id": "metric",
    "n": 2,
    "k": "S",
    "d": "Notation · §3.3",
    "t": "The Hermitian matrices and local terms",
    "fd": 2,
    "p": 4,
    "u": [
     19,
     21
    ],
    "keywords": "Input Xi psi fee  Use the  field and interval  and  local data  of §3.  Choose an integer  m\\ge0  and vectors  u_1,\\ldots,u_{m+2}  in   \\mathcal O_K^2 .  The last two must be zero. For each  \\tau\\in\\operatorname{Gal}(K/\\Q)  at least one of the vectors must be   \\tau x .  Different automorphisms may use the same index. For a complex embedding  \\sigma  of   K ,  let  M_\\sigma  be the Hermitian matrix with entries  (M_\\sigma)_{ij}=\\mathbf{1}_{i=j}+ \\sum_{\\nu=1}^{m+2}\\overline{\\sigma(u_{\\nu,i})}\\,\\sigma(u_{\\nu,j}) \\qquad(1\\le i,j\\le2).  The identity term makes  M_\\sigma  positive definite. Write  \\langle\\,\\cdot\\,\\rangle_\\sigma  for the arithmetic mean over all  [K:\\Q]  embeddings into   \\C ,  and regard  \\alpha_v  as a column vector. Put  \\begin{aligned} h&amp;=\\left\\langle \\tfrac12\\log\\det M_\\sigma\\right\\rangle_\\sigma,\\\\ S_v&amp;=\\left\\langle\\tfrac14\\log\\det M_\\sigma+ \\tfrac12\\log(\\alpha_v^{\\tr} M_\\sigma^{-1}\\alpha_v) \\right\\rangle_\\sigma,\\\\ \\Delta_v&amp;=-\\log\\max(\\abs{x_1}_v,\\abs{x_2}_v),\\\\ \\Psi_v&amp;=\\int_a^b\\min\\{w_v,\\,2c_v/u-w_v,\\,d_v/u\\}\\,\\frac{\\dd u}{u}. \\end{aligned}  Both arguments of the logarithms in  S_v  are positive. The quantity  \\Delta_v  is nonnegative by integrality and vanishes at almost all places because at least one coordinate of  x  is nonzero. ",
    "up": 15,
    "L": 5
   },
   {
    "id": "directions",
    "n": 2,
    "k": "D",
    "d": "Definition 3.3",
    "t": "Admissibility and stability",
    "fd": 3,
    "p": 4,
    "u": [
     19,
     22
    ],
    "keywords": "Flag Fits Stable  Use the  normalizations  of §3.2. The  local bounds  include the conditions for every jet.  Let  x\\in\\mathcal O_K^2  be nonzero. At every finite place  v\\mid p  choose vectors  \\alpha_v,\\beta_v\\in\\Z^2  with  [\\alpha_v,\\beta_v]=1  and real numbers  w_v,c_v,d_v  satisfying  w_v\\ge0,\\qquad c_v\\ge0,\\qquad d_v\\le c_v .  Require  w_v=c_v=d_v=0  outside a finite set. The data are  admissible at  x   if  [x,\\beta_v]\\ne0  at every place and  \\frac{[\\alpha_v,x]}{[x,\\beta_v]} \\quad\\text{satisfies the local bounds}\\quad \\left(\\frac{c_v}{\\log p},\\frac{d_v}{\\log p}\\right)  in the chosen embedding, including at the places where all three parameters vanish. They are  stable for  I   if there is a number  \\rho&gt;W  such that, for every   0\\ne z\\in K^2 ,   \\sum_v n_v\\frac{w_v}{2}\\varepsilon_v(z)\\ge\\rho,\\qquad \\varepsilon_v(z)= \\begin{cases}-1 &amp;[\\alpha_v,z]=0,\\\\ 1 &amp;[\\alpha_v,z]\\ne0.\\end{cases} ",
    "up": 16,
    "L": 5
   },
   {
    "id": "jet",
    "n": 2,
    "k": "D",
    "d": "Definition 3.1",
    "t": "Approximate derivations at a prime",
    "fd": 3,
    "p": 3,
    "u": [],
    "keywords": "Jet JBound  Fix a rational prime   p .  Use the absolute value  \\abs p_p=p^{-1}  on  \\overline{\\Q}_p  and on its completion   \\C_p .   A  jet  at  p  is a function  D:\\overline{\\Q}_p\\longrightarrow\\C_p  satisfying, for all   s,t ,   \\begin{aligned} \\abs{D(s+t)-D(s)-D(t)}_p&amp;\\le\\max(\\abs{s}_p,\\abs{t}_p),\\\\ \\abs{D(st)-sD(t)-tD(s)}_p&amp;\\le\\abs{s}_p\\abs{t}_p . \\end{aligned}  We say that  t  satisfies the local bounds  (a,b)\\in\\R^2  if  \\abs t_p\\le p^{-a}  and  \\abs{D(t)}_p\\le p^{-b}  for every jet  D  at   p .  ",
    "up": 23,
    "L": 6
   },
   {
    "id": "jetloss",
    "n": 2,
    "k": "L",
    "d": "Lemma 3.2",
    "t": "Losing at most one power of a prime",
    "fd": 3,
    "p": 3,
    "u": [
     22
    ],
    "keywords": "JExact.natCast JBound.div_loss FermatGap.Direct.two_layers  Let  a,b  be nonzero rational integers with  p\\nmid b  and put   m=\\ord_p(a) .  Then   \\abs{a/b}_p=p^{-m} .  Every jet at  p  satisfies  \\abs{D(a/b)}_p\\le \\begin{cases}1&amp;m=0,\\\\ p^{1-m}&amp;m\\ge1.\\end{cases}  In particular  a/b  satisfies the local bounds  (m,6m/7)  if  m=0  or   m\\ge7 .  ",
    "up": 15,
    "L": 5
   },
   {
    "id": "limit",
    "n": 4,
    "k": "L",
    "d": "Bound · §5",
    "t": "The size of the bases",
    "fd": 1,
    "p": 9,
    "u": [
     25,
     7
    ],
    "keywords": "FermatGap.Bounded.specialize FermatGap.Bounded.Fifth.descend  In any primitive solution  x^5+y^5=z^5  one has   x,y&lt;z\\le28526 .  ",
    "up": 2,
    "L": 2
   },
   {
    "id": "fourfull",
    "n": 4,
    "k": "T",
    "d": "Theorem 5.1",
    "t": "A bound for four-full sums",
    "fd": 2,
    "p": 9,
    "u": [
     18,
     7
    ],
    "keywords": "FermatGap.Direct.four_full RationalBounds rationalBounds global_of_spectral localBridge c4 on_PrimSum expense_four valid_four  Let  T,U,V  be positive, pairwise coprime integers satisfying one of  T=U+V,\\qquad U=T+V,\\qquad V=T+U .  If each of  T,U,V  is  4 -full, then  \\max\\{T,U,V\\}&lt;2^{74}. ",
    "up": 24,
    "L": 3
   },
   {
    "id": "modp",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.2",
    "t": "Separation modulo 101",
    "fd": 4,
    "p": 9,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.sep FermatGap.Bounded.divides_one FermatGap.Bounded.square_mod  In a primitive solution  x^5+y^5=z^5  precisely one base is divisible by   101 .  Denote that base by  c  and the other two by   a,b .  Then  a,b  are distinct, coprime and prime to   101 ,  and  a^{10}\\equiv b^{10}\\pmod{101^5}. ",
    "up": 2,
    "L": 2
   },
   {
    "id": "lift",
    "n": 4,
    "k": "L",
    "d": "Lemma 5.3",
    "t": "Lifting the congruence of two units",
    "fd": 4,
    "p": 9,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.lift  Put   M=101^5 .  If  s,t  are integers with  s\\equiv t\\not\\equiv0  modulo  101  and  s^{10}\\equiv t^{10}  modulo   M ,  then   s\\equiv t\\pmod M .  ",
    "up": 2,
    "L": 2
   },
   {
    "id": "ratios",
    "n": 4,
    "k": "L",
    "d": "Table · §5",
    "t": "The ten possible residues",
    "fd": 4,
    "p": 10,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.ratios FermatGap.Bounded.Fifth.covers_all FermatGap.Bounded.Fifth.classify FermatGap.Bounded.Fifth.representatives  Put   M=101^5 .  The tenth roots of unity modulo  101  are  \\pm1  and the eight ratios  u/v,v/u  below. Each pair satisfies   u^{10}\\equiv v^{10}\\pmod{M} .  ",
    "up": 2,
    "L": 2
   },
   {
    "id": "identify",
    "n": 4,
    "k": "L",
    "d": "Reconstruction · §5",
    "t": "From a residue to a rational number",
    "fd": 4,
    "p": 10,
    "u": [
     28,
     27,
     24
    ],
    "keywords": "FermatGap.Bounded.Fifth.identify  Let  a,b  be distinct coprime positive integers at most  28526  with  101\\nmid ab  and   a^{10}\\equiv b^{10}\\pmod{M} ,  where   M=101^5 .  Then   \\{a,b\\}=\\{7111,24504\\} .  ",
    "up": 2,
    "L": 2
   },
   {
    "id": "mod41",
    "n": 4,
    "k": "L",
    "d": "Final obstruction · §5",
    "t": "The last pair modulo 41",
    "fd": 4,
    "p": 10,
    "u": [],
    "keywords": "FermatGap.Bounded.Fifth.last_pair  The pair  (7111,24504)  cannot occur among the bases of a solution in fifth powers.  7111 24504 mod 41",
    "up": 2,
    "L": 2
   },
   {
    "id": "ramified",
    "n": 5,
    "k": "L",
    "d": "First step · §6.1",
    "t": "Orders at the ramified prime",
    "fd": 5,
    "p": 11,
    "u": [],
    "keywords": "lambda_sq_dvd_c exists_Solution_of_Solution'  Let   \\mathcal E=\\Z[\\omega] ,  with  \\omega  a primitive cube root of unity, and   \\lambda=\\omega-1 .  Suppose that  \\epsilon  is a unit and  a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1 ,  Put   m=\\ord_\\lambda(c) .  Then  m\\ge2  and the factors  P_i=a+\\omega^i b  have orders  3m-2,1,1  in a suitable order. ",
    "up": 3,
    "L": 2
   },
   {
    "id": "factor",
    "n": 5,
    "k": "L",
    "d": "Second step · §6.1",
    "t": "Extracting cubes from the factors",
    "fd": 5,
    "p": 11,
    "u": [
     31
    ],
    "keywords": "x_spec exists_cube_associated  Under the  conditions of the first step , rotate  b  so that  P_0  has order   3m-2 .  There are units  u,v  and pairwise coprime nonzero  X,Y,Z  prime to  \\lambda  for which  Y^3+uZ^3=v(\\lambda^{m-1}X)^3. ",
    "up": 3,
    "L": 2
   },
   {
    "id": "decrease",
    "n": 5,
    "k": "L",
    "d": "Third step · §6.1",
    "t": "Lowering the multiplicity by one",
    "fd": 5,
    "p": 11,
    "u": [
     32,
     31
    ],
    "keywords": "formula2 u₄_eq_one_or_neg_one exists_Solution_multiplicity_lt  In the  factored equation    Y^3+uZ^3=v(\\lambda^{m-1}X)^3 ,  the unit  u  equals   \\pm1 .  A solution of multiplicity  m  therefore gives one of multiplicity   m-1 .  ",
    "up": 3,
    "L": 2
   },
   {
    "id": "triangle",
    "n": 5,
    "k": "L",
    "d": "Parametrization · §6.2",
    "t": "Primitive right triangles",
    "fd": 5,
    "p": 12,
    "u": [],
    "keywords": "not_minimal  If  X^2+Y^2=W^2  for positive integers with  \\gcd(X,Y)=1  and  Y  even, then  X=m^2-l^2,\\qquad Y=2ml,\\qquad W=m^2+l^2  with  m&gt;l&gt;0  coprime and of opposite parity. ",
    "up": 4,
    "L": 2
   }
  ],
  "deepest": 6,
  "counts": [
   1,
   4,
   13,
   4,
   7,
   5,
   1
  ]
 },
 "note": {
  "items": {
   "fermat": {
    "ti": "Fermat’s Last Theorem",
    "st": "<p>For every integer <span class=\"m\">n\\ge3</span> and all positive integers <span class=\"nw\"><span class=\"m\">x,y,z</span>,</span></p><div class=\"dm\">x^n+y^n\\ne z^n .</div>",
    "pf": [
     {
      "html": "<p>Suppose that a solution exists. For <span class=\"nw\"><span class=\"m\">n\\ge7</span>,</span> <a class=\"r\" href=\"#p=large\" data-n=\"large\">Corollary 2.3</a> gives a contradiction. To see the key step, divide out the common factor and put <span class=\"nw\"><span class=\"m\">A=x^n</span>,</span> <span class=\"m\">B=y^n</span> and <span class=\"nw\"><span class=\"m\">C=z^n</span>.</span> After interchanging <span class=\"m\">x,y</span> if necessary, the gap between successive powers and the height estimate give</p><div class=\"dm\">C^{13}\\le (AB)^7 &lt; C^{13}.</div><p>The weak inequality comes from <span class=\"nw\"><span class=\"m\">z-y\\ge1</span>.</span> The strict inequality uses the prime multiplicities of <span class=\"nw\"><span class=\"m\">ABC</span>.</span></p><p>For <span class=\"nw\"><span class=\"m\">n=5</span>,</span> <a class=\"r\" href=\"#p=five\" data-n=\"five\">Proposition 5.4</a> uses a second height estimate followed by a congruence argument. The cases <span class=\"m\">n=3</span> and <span class=\"m\">n=4</span> follow by <a class=\"r\" href=\"#p=cube\" data-n=\"cube\">descent for cubes</a> and <a class=\"r\" href=\"#p=four\" data-n=\"four\">descent for fourth powers</a>. Finally, a solution for <span class=\"m\">n=6</span> would give</p><div class=\"dm\">(x^2)^3+(y^2)^3=(z^2)^3,</div><p>contradicting the cubic case. This exhausts the exponents.</p>"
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
      "html": "<p>Use <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">Lemma 2.1</a> to obtain a primitive solution and take <span class=\"nw\"><span class=\"m\">x\\le y</span>.</span> Write <span class=\"nw\"><span class=\"m\">A=x^n</span>,</span> <span class=\"nw\"><span class=\"m\">B=y^n</span>,</span> <span class=\"nw\"><span class=\"m\">C=z^n</span>.</span> Since <span class=\"nw\"><span class=\"m\">0&lt;y&lt;z</span>,</span> <a class=\"r\" href=\"#p=gap\" data-n=\"gap\">Lemma 2.2</a> gives <span class=\"nw\"><span class=\"m\">C^{13}\\le(AB)^7</span>.</span></p><p>Every prime in <span class=\"m\">ABC</span> occurs at least <span class=\"m\">n</span> times, hence at least seven times. Now <a class=\"r\" href=\"#p=bound\" data-n=\"bound\">Theorem 1.2</a> gives <span class=\"nw\"><span class=\"m\">(AB)^7&lt;C^{13}</span>,</span> a contradiction. Strictness is essential at <span class=\"nw\"><span class=\"m\">n=7</span>.</span></p>"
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
      "html": "<p>By <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">Lemma 2.1</a> take a primitive solution. Its terms are four-full. The <a class=\"r\" href=\"#p=limit\" data-n=\"limit\">height bound</a> gives <span class=\"nw\"><span class=\"m\">x,y,z\\le28526</span>.</span> By <a class=\"r\" href=\"#p=modp\" data-n=\"modp\">Lemma 5.2</a>, exactly one base <span class=\"m\">c</span> is divisible by <span class=\"nw\"><span class=\"m\">101</span>.</span> The remaining bases <span class=\"m\">a,b</span> satisfy</p><div class=\"dm\">a^{10}\\equiv b^{10}\\pmod{101^5}.</div><p>Thus <span class=\"m\">a/b</span> is a tenth root of unity modulo <span class=\"nw\"><span class=\"m\">101</span>.</span> The <a class=\"r\" href=\"#p=ratios\" data-n=\"ratios\">table of representatives</a> and <a class=\"r\" href=\"#p=lift\" data-n=\"lift\">Lemma 5.3</a> let us <a class=\"r\" href=\"#p=identify\" data-n=\"identify\">recover the fraction</a> from its residue modulo <span class=\"nw\"><span class=\"m\">101^5</span>.</span> Up to order the only possibility is <span class=\"nw\"><span class=\"m\">(a,b)=(7111,24504)</span>.</span> A <a class=\"r\" href=\"#p=mod41\" data-n=\"mod41\">last calculation modulo 41</a> rules it out.</p>"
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
      "html": "<p>Suppose otherwise. By Lemma <a class=\"r\" href=\"#p=reduce\" data-n=\"reduce\">2.1</a> take a primitive solution. The cubes modulo <span class=\"m\">9</span> are <span class=\"nw\"><span class=\"m\">0,1,-1</span>.</span> Three numbers in <span class=\"m\">\\{1,-1\\}</span> cannot have sum zero modulo <span class=\"nw\"><span class=\"m\">9</span>.</span> Hence exactly one of the three bases is divisible by <span class=\"nw\"><span class=\"m\">3</span>.</span> After permuting the terms and changing signs, we have</p><div class=\"dm\">a^3+b^3=c^3,\\qquad 3\\nmid ab,\\quad 3\\mid c,\\quad c\\ne0,\\quad \\gcd(a,b)=1</div><p>with <span class=\"nw\"><span class=\"m\">a,b,c\\in\\Z</span>.</span></p><p>Let <span class=\"m\">\\omega</span> be a primitive cube root of unity and put <span class=\"nw\"><span class=\"m\">\\mathcal E=\\Z[\\omega]</span>,</span> <span class=\"nw\"><span class=\"m\">\\lambda=\\omega-1</span>.</span> The norm <span class=\"m\">N(s+t\\omega)=s^2-st+t^2</span> is Euclidean. Indeed, rounding the two rational coordinates of a quotient to the nearest integers leaves an error of norm at most <span class=\"nw\"><span class=\"m\">3/4</span>.</span> Thus <span class=\"m\">\\mathcal E</span> is a unique factorization domain. The six units, obtained by solving <span class=\"nw\"><span class=\"m\">N=1</span>,</span> are <span class=\"nw\"><span class=\"m\">\\pm1,\\pm\\omega,\\pm\\omega^2</span>.</span> We have <span class=\"nw\"><span class=\"m\">\\lambda^2=-3\\omega</span>,</span> and <span class=\"m\">\\mathcal E/(\\lambda)=\\mathbb F_3</span> by sending <span class=\"m\">\\omega</span> to <span class=\"nw\"><span class=\"m\">1</span>.</span></p><p>We enlarge the equation to allow a unit on the right. Among <span class=\"m\">a,b,c\\in\\mathcal E</span> and units <span class=\"m\">\\epsilon</span> satisfying</p><div class=\"dm\">a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1 ,</div><p>choose a solution with the least <span class=\"nw\"><span class=\"m\">m=\\ord_\\lambda(c)</span>.</span> Here <span class=\"m\">(a,b)=1</span> means that <span class=\"m\">a</span> and <span class=\"m\">b</span> generate the unit ideal. The integer solution above belongs to this class by Bézout’s identity.</p><p>The <a class=\"r\" href=\"#p=ramified\" data-n=\"ramified\">orders of the three factors</a> are <span class=\"m\">3m-2,1,1</span> after a rotation. <a class=\"r\" href=\"#p=factor\" data-n=\"factor\">Extracting cubes</a> from the factors and <a class=\"r\" href=\"#p=decrease\" data-n=\"decrease\">eliminating a unit</a> give a new solution with multiplicity <span class=\"nw\"><span class=\"m\">m-1\\ge1</span>.</span> This contradicts the choice of <span class=\"nw\"><span class=\"m\">m</span>.</span></p>"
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
      "html": "<p>We use the <a class=\"r\" href=\"#p=triangle\" data-n=\"triangle\">parametrization of primitive right triangles</a> twice.</p><p>Taking absolute values, choose a solution of <span class=\"m\">x^4+y^4=w^2</span> in positive integers with least <span class=\"nw\"><span class=\"m\">w</span>.</span> A common prime divisor of <span class=\"m\">x,y</span> would have its square dividing <span class=\"nw\"><span class=\"m\">w</span>,</span> contradicting minimality after division. Reduction modulo <span class=\"m\">4</span> rules out two odd bases, so we may assume <span class=\"m\">y</span> even. Applying the parametrization to <span class=\"m\">(x^2,y^2,w)</span> gives</p><div class=\"dm\">x^2=m^2-l^2,\\qquad y^2=2ml,\\qquad w=m^2+l^2 .</div><p>If <span class=\"m\">m</span> were even, <span class=\"m\">x^2</span> would be <span class=\"m\">3</span> modulo <span class=\"nw\"><span class=\"m\">4</span>.</span> Thus <span class=\"m\">l</span> is even, and <span class=\"m\">m</span> and <span class=\"m\">l/2</span> are coprime with square product <span class=\"nw\"><span class=\"m\">(y/2)^2</span>.</span> Write <span class=\"m\">m=u^2</span> and <span class=\"nw\"><span class=\"m\">l=2v^2</span>.</span></p><p>The equation <span class=\"m\">x^2+l^2=m^2</span> gives a second primitive right triangle, since a common prime divisor of <span class=\"m\">x,l</span> would divide <span class=\"nw\"><span class=\"m\">m</span>.</span> Applying the parametrization again gives</p><div class=\"dm\">v^2=ab,\\qquad u^2=a^2+b^2,\\qquad (a,b)=1</div><p>for positive integers <span class=\"nw\"><span class=\"m\">a,b</span>.</span> Hence <span class=\"nw\"><span class=\"m\">a=c^2</span>,</span> <span class=\"m\">b=d^2</span> and <span class=\"nw\"><span class=\"m\">c^4+d^4=u^2</span>.</span> The inequality <span class=\"m\">u\\le m&lt;m^2+l^2=w</span> gives the contradiction. Taking <span class=\"m\">w=z^2</span> proves the last assertion.</p>"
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
      "html": "<p>For each integer <span class=\"m\">j\\ge0</span> we have</p><div class=\"dm\">(z+j)y^j\\le z^{j+1}.</div><p>There is equality for <span class=\"nw\"><span class=\"m\">j=0</span>.</span> For the induction step observe that</p><div class=\"dm\">(z+j)z-(z+j+1)y=(z+j)(z-y)-y\\ge z+j-y&gt;0 .</div><p>Multiplying by <span class=\"m\">y^j</span> and applying (2.1) proves the assertion for <span class=\"nw\"><span class=\"m\">j+1</span>.</span> Taking <span class=\"m\">j=n</span> and cancelling <span class=\"m\">zB</span> gives <span class=\"nw\"><span class=\"m\">nB\\le zA</span>.</span> Consequently</p><div class=\"dm\">C^2\\le4B^2\\le nB^2\\le zAB.</div><p>If <span class=\"nw\"><span class=\"m\">n\\ge7</span>,</span> then <span class=\"nw\"><span class=\"m\">z^7\\le C</span>.</span> Raising the last inequality to the seventh power gives <span class=\"nw\"><span class=\"m\">C^{14}\\le C(AB)^7</span>,</span> as required.</p>"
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
      "html": "<p>Since <span class=\"nw\"><span class=\"m\">g^n\\mid z^n</span>,</span> comparison of the exponents of every prime gives <span class=\"nw\"><span class=\"m\">g\\mid z</span>.</span> Divide by <span class=\"nw\"><span class=\"m\">g^n</span>.</span> The first two terms are coprime, and a prime dividing either term and their sum divides both. The product is itself an <span class=\"m\">n</span>th power.</p>"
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
    "st": "<p>A positive integer <span class=\"m\">m</span> is <em><span class=\"m\">k</span>-full</em> if <span class=\"m\">p^k\\mid m</span> for every prime <span class=\"nw\"><span class=\"m\">p\\mid m</span>.</span> We call a sum <span class=\"m\">A+B=C</span> <em>primitive</em> if <span class=\"m\">A,B,C</span> are pairwise coprime positive integers.</p>",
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
    "st": "<p>For every primitive sum <span class=\"m\">A+B=C</span> for which <span class=\"m\">ABC</span> is <span class=\"m\">7</span>-full,</p><div class=\"dm\">(AB)^7&lt;C^{13}.</div>",
    "pf": [
     {
      "html": "<p>Why does <span class=\"m\">7/20</span> enter the calculation? Taking logarithms in the desired inequality and adding <span class=\"m\">7\\log C</span> on both sides gives the equivalent condition</p><div class=\"dm\">7\\log(ABC)&lt;20\\log C.</div><p>By <a class=\"r\" href=\"#p=height\" data-n=\"height\">Proposition 4.5</a> we have <span class=\"nw\"><span class=\"m\">q\\log(ABC)&lt;\\log C</span>.</span> The calculation of <a class=\"r\" href=\"#p=integral\" data-n=\"integral\">Lemma 4.1</a> gives <span class=\"nw\"><span class=\"m\">q&gt;7/20</span>.</span> Since <span class=\"nw\"><span class=\"m\">ABC&gt;1</span>,</span> these two inequalities prove the claim.</p><p>The three directions are chosen so that the determinants of <span class=\"m\">(A,C)</span> with <span class=\"nw\"><span class=\"m\">(0,1)</span>,</span> <span class=\"m\">(1,1)</span> and <span class=\"m\">(1,0)</span> are <span class=\"nw\"><span class=\"m\">A,-B,-C</span>.</span> The inverse quadratic form assigns the same value to all three directions. This is what allows the logarithms to combine.</p>"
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
      "html": "<p>First <a class=\"r\" href=\"#p=split\" data-n=\"split\">separate the two ranges</a>. If <span class=\"nw\"><span class=\"m\">2X&lt;3Y</span>,</span> <a class=\"r\" href=\"#p=integral\" data-n=\"integral\">Lemma 4.1</a> gives <span class=\"nw\"><span class=\"m\">q(X+Y)&lt;15Y/16</span>.</span> Assume <span class=\"nw\"><span class=\"m\">2X\\ge3Y</span>.</span> The <a class=\"r\" href=\"#p=local\" data-n=\"local\">finite places</a>, <a class=\"r\" href=\"#p=stable\" data-n=\"stable\">stability estimate</a> and <a class=\"r\" href=\"#p=form\" data-n=\"form\">quadratic form</a> verify the hypotheses of <a class=\"r\" href=\"#p=spectral\" data-n=\"spectral\">Theorem 3.4</a> for <span class=\"nw\"><span class=\"m\">I=[1,2)</span>.</span> Put <span class=\"nw\"><span class=\"m\">D=C^2+1</span>.</span> Since <span class=\"nw\"><span class=\"m\">w_v=kc_v</span>,</span></p><div class=\"dm\">\\sum_v n_v(\\Psi_v-w_vS_v) =\\sum_v n_v c_v(J-k\\delta)=q\\log(ABC).</div><p>Dropping the nonnegative terms <span class=\"m\">2W\\Delta_v</span> from the left of <a class=\"r\" href=\"#p=spectral\" data-n=\"spectral\">(3.2)</a> and using <span class=\"m\">2\\theta_I=2\\log2-\\gamma-\\log(2\\pi)</span> gives</p><div class=\"dm\">\\begin{aligned} q\\log(ABC) &amp;\\le\\tfrac12\\bigl(\\tfrac12\\log(3D^2)+2\\log2+4\\theta_I\\bigr)\\\\ &amp;=\\log C+\\tfrac12\\log(1+C^{-2})+\\tfrac14\\log3+ 3\\log2-\\gamma-\\log(2\\pi). \\end{aligned}</div><p>The <a class=\"r\" href=\"#p=error\" data-n=\"error\">remaining real terms</a> have strictly negative sum. This proves the claimed inequality.</p>"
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
    "st": "<p>Suppose that <span class=\"m\">A+B=C</span> is primitive and <span class=\"m\">ABC</span> is <span class=\"m\">7</span>-full. Every prime divides at most one of <span class=\"nw\"><span class=\"m\">A,B,C</span>.</span> In particular, each is <span class=\"m\">7</span>-full. Since <span class=\"m\">C\\ge2</span> has a prime divisor,</p><div class=\"dm\">C\\ge2^7=128,\\qquad \\log C&gt;4 .</div><p>Write <span class=\"m\">X=\\log(AB)</span> and <span class=\"nw\"><span class=\"m\">Y=\\log C</span>.</span> We use the interval <span class=\"nw\"><span class=\"m\">[1,2)</span>,</span> for which <span class=\"m\">W=1/2</span> and <span class=\"nw\"><span class=\"m\">R=2</span>.</span> Put <span class=\"nw\"><span class=\"m\">k=27/40</span>,</span> <span class=\"m\">r=6/7</span> and <span class=\"nw\"><span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span>.</span> Define</p><div class=\"dm\">J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .</div><p>The number <span class=\"m\">r</span> comes from Lemma <a class=\"r\" href=\"#p=jetloss\" data-n=\"jetloss\">3.2</a>. The integral measures the gain per unit of prime multiplicity in logarithmic units. The constant <span class=\"m\">\\delta</span> will be the common value of <span class=\"nw\"><span class=\"m\">S_v</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The slope attached to a prime of multiplicity <span class=\"m\">m</span> loses at most one power under a jet. For <span class=\"m\">m\\ge7</span> this leaves <span class=\"nw\"><span class=\"m\">m-1\\ge6m/7</span>.</span> That is the origin of <span class=\"nw\"><span class=\"m\">r</span>.</span> The choice of <span class=\"m\">k</span> leaves a small positive margin above <span class=\"nw\"><span class=\"m\">7/20</span>.</span></p>"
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
    "st": "<p>With <span class=\"nw\"><span class=\"m\">X=\\log(AB)</span>,</span> <span class=\"nw\"><span class=\"m\">Y=\\log C</span>,</span> it suffices to treat the range <span class=\"nw\"><span class=\"m\">2X\\ge3Y</span>.</span></p>",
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
    "st": "<p>Let <span class=\"nw\"><span class=\"m\">k=27/40</span>,</span> <span class=\"m\">r=6/7</span> and <span class=\"nw\"><span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span>.</span> Set</p><div class=\"dm\">J=\\int_1^2\\min\\{ku,r,2-ku\\}\\,\\frac{\\dd u}{u^2},\\quad q=J-k\\delta .</div><p>We have</p><div class=\"dm\">J=\\frac7{20}+k\\log\\frac{12800}{11907}, \\qquad \\frac7{20}&lt;q&lt;\\frac38.</div>",
    "pf": [
     {
      "html": "<p>The minimum in <a class=\"r\" href=\"#p=size\" data-n=\"size\">(4.2)</a> changes at <span class=\"m\">s=r/k=80/63</span> and <span class=\"nw\"><span class=\"m\">t=(2-r)/k=320/189</span>.</span> Thus</p><div class=\"dm\">\\begin{aligned} J&amp;=k\\log s+r(1/s-1/t)+2/t-1-k\\log(2/t)\\\\ &amp;=2k-1+k\\log\\frac{r(2-r)}{2k^2}. \\end{aligned}</div><p>This gives the stated value. Writing <span class=\"nw\"><span class=\"m\">a=12800/11907</span>,</span> we have <span class=\"m\">\\log a&gt;\\tfrac14\\log(4/3)</span> because</p><div class=\"dm\">3\\cdot12800^4-4\\cdot11907^4=128163993323196&gt;0 .</div><p>For the upper bound apply <span class=\"m\">\\log u\\le u-1</span> to <span class=\"m\">a</span> and <span class=\"nw\"><span class=\"m\">3/4</span>.</span> It follows that</p><div class=\"dm\">q\\le\\frac7{20}+\\frac{27}{40} \\left(\\frac{893}{11907}-\\frac1{16}\\right)&lt;\\frac38 .</div>"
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
    "st": "<p>For <span class=\"m\">C\\ge128</span> and Euler’s constant <span class=\"nw\"><span class=\"m\">\\gamma</span>,</span></p><div class=\"dm\">\\begin{aligned} &amp;\\tfrac12\\log(1+C^{-2})+\\tfrac14\\log3\\\\ &amp;\\quad +3\\log2-\\gamma-\\log(2\\pi)&lt;0. \\end{aligned}</div>",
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
    "st": "<p>Assume <span class=\"m\">A+B=C</span> is primitive and <span class=\"m\">ABC</span> is <span class=\"m\">7</span>-full. Put <span class=\"nw\"><span class=\"m\">k=27/40</span>,</span> <span class=\"m\">r=6/7</span> and <span class=\"nw\"><span class=\"m\">[u,v]=u_1v_2-u_2v_1</span>.</span></p><p>Take <span class=\"nw\"><span class=\"m\">K=\\Q(\\zeta_3)</span>,</span> where <span class=\"m\">\\zeta_3</span> is a primitive cube root of unity. This imaginary quadratic field is totally complex and Galois. Put <span class=\"nw\"><span class=\"m\">x=(A,C)</span>.</span> For <span class=\"m\">v\\mid p</span> let</p><div class=\"dm\">m_p=\\ord_p(ABC),\\qquad c_v=m_p\\log p,\\qquad w_v=kc_v,\\qquad d_v=rc_v.</div><p>Choose the two vectors in the following table. The last case includes all primes outside <span class=\"nw\"><span class=\"m\">ABC</span>.</span></p><div class=\"dm\">\\begin{array}{ccccc} &amp;\\alpha_v&amp;\\beta_v&amp;[x,\\beta_v]&amp;[\\alpha_v,x]/[x,\\beta_v]\\\\ \\hline p\\mid A &amp;(0,1)&amp;(-1,0)&amp; C&amp;-A/C\\\\ p\\mid B &amp;(1,1)&amp;(0,1)&amp; A&amp;B/A\\\\ p\\nmid AB &amp;(1,0)&amp;(0,1)&amp; A&amp;C/A\\\\ \\end{array}</div>",
    "pf": [
     {
      "html": "<p>Each determinant <span class=\"m\">[\\alpha_v,\\beta_v]</span> is <span class=\"nw\"><span class=\"m\">1</span>.</span> For example, when <span class=\"nw\"><span class=\"m\">p\\mid B</span>,</span> the numerator is <span class=\"m\">C-A=B</span> and the denominator is <span class=\"nw\"><span class=\"m\">A</span>.</span> The denominator in each case is a <span class=\"m\">p</span>-adic unit.</p>"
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
    "st": "<p>Take the <a class=\"r\" href=\"#p=vectors\" data-n=\"vectors\">three directions</a> with <span class=\"m\">I=[1,2)</span> and the <a class=\"r\" href=\"#p=size\" data-n=\"size\">constants of §4</a>.</p><p>These data are admissible at <span class=\"nw\"><span class=\"m\">x</span>,</span> and</p><div class=\"dm\">\\Psi_v=c_v J,\\qquad \\sum_v n_v c_v=X+Y .</div>",
    "pf": [
     {
      "html": "<p>The numerator in the table has order <span class=\"nw\"><span class=\"m\">m_p</span>.</span> This is either zero or at least seven. Lemma <a class=\"r\" href=\"#p=jetloss\" data-n=\"jetloss\">3.2</a> gives precisely the two bounds <span class=\"nw\"><span class=\"m\">(m_p,rm_p)</span>,</span> even at the primes not dividing <span class=\"nw\"><span class=\"m\">ABC</span>.</span> The three parameters <span class=\"m\">w_v,c_v,d_v</span> vanish outside the finite set of places over the prime divisors of <span class=\"nw\"><span class=\"m\">ABC</span>.</span> For <span class=\"m\">u&gt;0</span> the integrand in <span class=\"m\">\\Psi_v</span> is <span class=\"m\">c_v\\min\\{ku,2-ku,r\\}/u^2</span> with respect to <span class=\"nw\"><span class=\"m\">\\dd u</span>.</span> Equivalently, the substitution <span class=\"m\">u=e^t</span> replaces <span class=\"m\">\\dd u/u</span> by <span class=\"nw\"><span class=\"m\">\\dd t</span>.</span> Finally <span class=\"m\">\\sum_{v\\mid p}n_v=1</span> and unique factorization give <span class=\"nw\"><span class=\"m\">\\sum_v n_v c_v=\\sum_p m_p\\log p=\\log(ABC)</span>.</span></p>"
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
    "st": "<p>Assume the <a class=\"r\" href=\"#p=size\" data-n=\"size\">hypotheses of §4</a> and <span class=\"nw\"><span class=\"m\">2X\\ge3Y</span>.</span> The <a class=\"r\" href=\"#p=vectors\" data-n=\"vectors\">local data</a> are stable for <span class=\"nw\"><span class=\"m\">[1,2)</span>.</span></p>",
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
    "st": "<p>Use <span class=\"m\">x=(A,C)</span> and the <a class=\"r\" href=\"#p=vectors\" data-n=\"vectors\">three directions</a>. Let <span class=\"nw\"><span class=\"m\">\\delta=\\tfrac14\\log(4/3)</span>.</span></p><p>Let <span class=\"m\">D=C^2+1</span> and <span class=\"nw\"><span class=\"m\">N=C^2+2AB</span>.</span> For the family of vectors</p><div class=\"dm\">(A,C),\\quad (B,C),\\quad (1,1),\\quad \\underbrace{(1,0),\\ldots,(1,0)}_{N\\ \\text{copies}},\\quad (0,0),\\quad (0,0),</div><p>the conditions of Section <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">3.3</a> hold. For every embedding <span class=\"m\">\\sigma</span> and every finite place <span class=\"nw\"><span class=\"m\">v</span>,</span></p><div class=\"dm\">M_\\sigma=D\\begin{pmatrix}2&amp;1\\\\1&amp;2\\end{pmatrix}, \\qquad h=\\tfrac12\\log(3D^2),\\qquad S_v=\\delta .</div>",
    "pf": [
     {
      "html": "<p>We want <span class=\"m\">S_v</span> to be independent of the direction <span class=\"nw\"><span class=\"m\">\\alpha_v</span>.</span> We seek a single real matrix <span class=\"m\">M</span> common to all embeddings. Write its inverse quadratic form as <span class=\"nw\"><span class=\"m\">as^2+2bst+ct^2</span>.</span> Equality of its values at <span class=\"m\">(1,0)</span> and <span class=\"m\">(0,1)</span> forces <span class=\"nw\"><span class=\"m\">a=c</span>.</span> Equality at <span class=\"m\">(1,1)</span> then gives <span class=\"nw\"><span class=\"m\">2b=-a</span>.</span> Within this class, <span class=\"m\">M</span> is determined up to a positive scalar. The next step is to realize it by integral vectors among which <span class=\"m\">x</span> occurs.</p><p>Every automorphism fixes <span class=\"nw\"><span class=\"m\">x=(A,C)</span>,</span> so the first vector suffices for all conjugates. All embeddings give the same real matrix. Including the identity term gives</p><div class=\"dm\">M_\\sigma= \\begin{pmatrix} A^2+B^2+N+2 &amp; C(A+B)+1\\\\ C(A+B)+1 &amp; 2C^2+2 \\end{pmatrix}.</div><p>Since <span class=\"nw\"><span class=\"m\">A+B=C</span>,</span> the stated formula follows. Its determinant is <span class=\"m\">3D^2</span> and its inverse is</p><div class=\"dm\">\\frac1{3D}\\begin{pmatrix}2&amp;-1\\\\-1&amp;2\\end{pmatrix}.</div><p>For each of our three vectors <span class=\"m\">\\alpha_v</span> the inverse form therefore takes the value <span class=\"nw\"><span class=\"m\">2/(3D)</span>.</span> Hence</p><div class=\"dm\">S_v=\\tfrac14\\log(3D^2)+\\tfrac12\\log\\frac{2}{3D} =\\tfrac14\\log\\frac43 .</div>"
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
    "st": "<p>Fix the <a class=\"r\" href=\"#p=band\" data-n=\"band\">field, interval and normalizations</a>. Use a nonzero integral vector <span class=\"nw\"><span class=\"m\">x</span>,</span> a <a class=\"r\" href=\"#p=metric\" data-n=\"metric\">family of integral vectors</a> containing its conjugates, and <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">admissible, stable local data</a>. Then</p><div class=\"dm\">\\sum_v n_v\\bigl(\\Psi_v+2W\\Delta_v-w_vS_v\\bigr) \\le W\\bigl(h+2\\log R+4\\theta_I\\bigr).</div>",
    "pf": [
     {
      "html": "<p>The terms in parentheses on the left compare the local divisibility of <span class=\"m\">x</span> with the length of the chosen direction in the inverse quadratic form. The term <span class=\"m\">h</span> on the right measures the size of the integral vectors. Our task is to arrange that the left side controls <span class=\"m\">\\log(ABC)</span> while the right side is strictly smaller than <span class=\"nw\"><span class=\"m\">\\log C</span>.</span></p><p>The formal theorem uses the image of Lebesgue measure under <span class=\"nw\"><span class=\"m\">t\\mapsto e^t</span>,</span> giving <span class=\"nw\"><span class=\"m\">\\dd u/u</span>.</span> The statement here is the single-interval inequality of OpenAI’s Lean development. The public declaration and its hypotheses are linked below.</p>"
     }
    ],
    "heading": "How to read this input",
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
    "st": "<p>Use natural logarithms and write <span class=\"nw\"><span class=\"m\">[u,v]=u_1v_2-u_2v_1</span>.</span></p><p>Let <span class=\"m\">K/\\Q</span> be a totally complex Galois number field with ring of integers <span class=\"nw\"><span class=\"m\">\\mathcal O_K</span>.</span> For every finite place <span class=\"m\">v</span> over <span class=\"nw\"><span class=\"m\">p</span>,</span> fix an embedding <span class=\"m\">K\\hookrightarrow\\overline{\\Q}_p</span> inducing <span class=\"nw\"><span class=\"m\">v</span>.</span> Use</p><div class=\"dm\">|p|_v=p^{-1},\\qquad n_v=\\frac{[K_v:\\Q_p]}{[K:\\Q]} .</div><p>In particular <span class=\"nw\"><span class=\"m\">\\sum_{v\\mid p}n_v=1</span>,</span> since <span class=\"m\">K\\otimes_\\Q\\Q_p\\simeq\\prod_{v\\mid p}K_v</span> as <span class=\"m\">\\Q_p</span>-algebras. All sums indexed by <span class=\"m\">v</span> below run over finite places. For an interval <span class=\"m\">I=[a,b)</span> with <span class=\"nw\"><span class=\"m\">0&lt;a&lt;b</span>,</span> put <span class=\"nw\"><span class=\"m\">R=b/a</span>,</span> <span class=\"m\">W=1/a-1/b</span> and</p><div class=\"dm\">\\theta_I=\\frac12\\left(\\frac{R\\log R}{R-1}-\\log(R-1)-\\gamma-\\log(2\\pi)\\right),</div><p>where <span class=\"nw\"><span class=\"m\">\\gamma=\\lim_{j\\to\\infty}(\\sum_{i=1}^j1/i-\\log j)</span>.</span></p>",
    "pf": [],
    "heading": "Proof",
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
    "st": "<p>Use the <a class=\"r\" href=\"#p=band\" data-n=\"band\">field and interval</a> and <a class=\"r\" href=\"#p=directions\" data-n=\"directions\">local data</a> of §3.</p><p>Choose an integer <span class=\"m\">m\\ge0</span> and vectors <span class=\"m\">u_1,\\ldots,u_{m+2}</span> in <span class=\"nw\"><span class=\"m\">\\mathcal O_K^2</span>.</span> The last two must be zero. For each <span class=\"m\">\\tau\\in\\operatorname{Gal}(K/\\Q)</span> at least one of the vectors must be <span class=\"nw\"><span class=\"m\">\\tau x</span>.</span> Different automorphisms may use the same index. For a complex embedding <span class=\"m\">\\sigma</span> of <span class=\"nw\"><span class=\"m\">K</span>,</span> let <span class=\"m\">M_\\sigma</span> be the Hermitian matrix with entries</p><div class=\"dm\">(M_\\sigma)_{ij}=\\mathbf{1}_{i=j}+ \\sum_{\\nu=1}^{m+2}\\overline{\\sigma(u_{\\nu,i})}\\,\\sigma(u_{\\nu,j}) \\qquad(1\\le i,j\\le2).</div><p>The identity term makes <span class=\"m\">M_\\sigma</span> positive definite. Write <span class=\"m\">\\langle\\,\\cdot\\,\\rangle_\\sigma</span> for the arithmetic mean over all <span class=\"m\">[K:\\Q]</span> embeddings into <span class=\"nw\"><span class=\"m\">\\C</span>,</span> and regard <span class=\"m\">\\alpha_v</span> as a column vector. Put</p><div class=\"dm\">\\begin{aligned} h&amp;=\\left\\langle \\tfrac12\\log\\det M_\\sigma\\right\\rangle_\\sigma,\\\\ S_v&amp;=\\left\\langle\\tfrac14\\log\\det M_\\sigma+ \\tfrac12\\log(\\alpha_v^{\\tr} M_\\sigma^{-1}\\alpha_v) \\right\\rangle_\\sigma,\\\\ \\Delta_v&amp;=-\\log\\max(\\abs{x_1}_v,\\abs{x_2}_v),\\\\ \\Psi_v&amp;=\\int_a^b\\min\\{w_v,\\,2c_v/u-w_v,\\,d_v/u\\}\\,\\frac{\\dd u}{u}. \\end{aligned}</div><p>Both arguments of the logarithms in <span class=\"m\">S_v</span> are positive. The quantity <span class=\"m\">\\Delta_v</span> is nonnegative by integrality and vanishes at almost all places because at least one coordinate of <span class=\"m\">x</span> is nonzero.</p>",
    "pf": [],
    "heading": "Proof",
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
    "st": "<p>Use the <a class=\"r\" href=\"#p=band\" data-n=\"band\">normalizations</a> of §3.2. The <a class=\"r\" href=\"#p=jet\" data-n=\"jet\">local bounds</a> include the conditions for every jet.</p><p>Let <span class=\"m\">x\\in\\mathcal O_K^2</span> be nonzero. At every finite place <span class=\"m\">v\\mid p</span> choose vectors <span class=\"m\">\\alpha_v,\\beta_v\\in\\Z^2</span> with <span class=\"m\">[\\alpha_v,\\beta_v]=1</span> and real numbers <span class=\"m\">w_v,c_v,d_v</span> satisfying</p><div class=\"dm\">w_v\\ge0,\\qquad c_v\\ge0,\\qquad d_v\\le c_v .</div><p>Require <span class=\"m\">w_v=c_v=d_v=0</span> outside a finite set. The data are <em>admissible at <span class=\"m\">x</span></em> if <span class=\"m\">[x,\\beta_v]\\ne0</span> at every place and</p><div class=\"dm\">\\frac{[\\alpha_v,x]}{[x,\\beta_v]} \\quad\\text{satisfies the local bounds}\\quad \\left(\\frac{c_v}{\\log p},\\frac{d_v}{\\log p}\\right)</div><p>in the chosen embedding, including at the places where all three parameters vanish. They are <em>stable for <span class=\"m\">I</span></em> if there is a number <span class=\"m\">\\rho&gt;W</span> such that, for every <span class=\"nw\"><span class=\"m\">0\\ne z\\in K^2</span>,</span></p><div class=\"dm\">\\sum_v n_v\\frac{w_v}{2}\\varepsilon_v(z)\\ge\\rho,\\qquad \\varepsilon_v(z)= \\begin{cases}-1 &amp;[\\alpha_v,z]=0,\\\\ 1 &amp;[\\alpha_v,z]\\ne0.\\end{cases}</div>",
    "pf": [],
    "heading": "Proof",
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
      "html": "<p>The second bound quantifies over all approximate derivations of this kind. A prime power loses at most one power of <span class=\"m\">p</span> under any of them.</p>"
     }
    ],
    "heading": "Quantifier",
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
    "st": "<p>Let <span class=\"m\">a,b</span> be nonzero rational integers with <span class=\"m\">p\\nmid b</span> and put <span class=\"nw\"><span class=\"m\">m=\\ord_p(a)</span>.</span> Then <span class=\"nw\"><span class=\"m\">\\abs{a/b}_p=p^{-m}</span>.</span> Every jet at <span class=\"m\">p</span> satisfies</p><div class=\"dm\">\\abs{D(a/b)}_p\\le \\begin{cases}1&amp;m=0,\\\\ p^{1-m}&amp;m\\ge1.\\end{cases}</div><p>In particular <span class=\"m\">a/b</span> satisfies the local bounds <span class=\"m\">(m,6m/7)</span> if <span class=\"m\">m=0</span> or <span class=\"nw\"><span class=\"m\">m\\ge7</span>.</span></p>",
    "pf": [
     {
      "html": "<p>The addition inequality at zero gives <span class=\"nw\"><span class=\"m\">D(0)=0</span>.</span> The product inequality at <span class=\"m\">1</span> gives <span class=\"nw\"><span class=\"m\">\\abs{D(1)}_p\\le1</span>.</span> Repeated addition and then addition of opposite integers show that <span class=\"m\">\\abs{D(h)}_p\\le1</span> for every <span class=\"nw\"><span class=\"m\">h\\in\\Z</span>.</span> For <span class=\"m\">m\\ge1</span> induction gives <span class=\"nw\"><span class=\"m\">\\abs{D(p^m)}_p\\le p^{1-m}</span>.</span> Indeed the error in the product rule for <span class=\"m\">p\\cdot p^m</span> is at most <span class=\"nw\"><span class=\"m\">p^{-m-1}</span>,</span> and the two main terms have absolute value at most <span class=\"nw\"><span class=\"m\">p^{-m}</span>.</span> Writing <span class=\"m\">a=p^m h</span> gives the same bound for <span class=\"nw\"><span class=\"m\">D(a)</span>.</span> Finally apply the product inequality to <span class=\"nw\"><span class=\"m\">b\\cdot(a/b)</span>.</span> Since <span class=\"nw\"><span class=\"m\">\\abs b_p=1</span>,</span></p><div class=\"dm\">\\abs{D(a/b)}_p\\le\\max\\{\\abs{D(a)}_p,p^{-m}\\}.</div><p>For <span class=\"m\">m\\ge7</span> we have <span class=\"nw\"><span class=\"m\">m-1\\ge6m/7</span>.</span></p>"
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
    "st": "<p>In any primitive solution <span class=\"m\">x^5+y^5=z^5</span> one has <span class=\"nw\"><span class=\"m\">x,y&lt;z\\le28526</span>.</span></p>",
    "pf": [
     {
      "html": "<p>Each fifth power is four-full. By <a class=\"r\" href=\"#p=fourfull\" data-n=\"fourfull\">Theorem 5.1</a> we have <span class=\"nw\"><span class=\"m\">z^5&lt;2^{74}</span>.</span> Now <span class=\"nw\"><span class=\"m\">28526^5&lt;2^{74}&lt;28527^5</span>,</span> which proves the bound.</p>"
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
      "html": "<p>The four-full case of the rational bounds for cyclic covers gives this estimate. The input combines <a class=\"r\" href=\"#p=spectral\" data-n=\"spectral\">the spectral inequality</a> with a local cyclic estimate. For positive integers the inequality <span class=\"m\">\\operatorname{ord}_p(T)\\ge4</span> for every prime <span class=\"m\">p\\mid T</span> is equivalent to <span class=\"m\">p^4\\mid T</span> for each such prime. The bound applies to the terms themselves. In the application these terms are fifth powers.</p>"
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
    "st": "<p>In a primitive solution <span class=\"m\">x^5+y^5=z^5</span> precisely one base is divisible by <span class=\"nw\"><span class=\"m\">101</span>.</span> Denote that base by <span class=\"m\">c</span> and the other two by <span class=\"nw\"><span class=\"m\">a,b</span>.</span> Then <span class=\"m\">a,b</span> are distinct, coprime and prime to <span class=\"nw\"><span class=\"m\">101</span>,</span> and</p><div class=\"dm\">a^{10}\\equiv b^{10}\\pmod{101^5}.</div>",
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
    "st": "<p>The pair <span class=\"m\">(7111,24504)</span> cannot occur among the bases of a solution in fifth powers.</p>",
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
    "st": "<p>Let <span class=\"nw\"><span class=\"m\">\\mathcal E=\\Z[\\omega]</span>,</span> with <span class=\"m\">\\omega</span> a primitive cube root of unity, and <span class=\"nw\"><span class=\"m\">\\lambda=\\omega-1</span>.</span> Suppose that <span class=\"m\">\\epsilon</span> is a unit and</p><div class=\"dm\">a^3+b^3=\\epsilon c^3,\\qquad c\\ne0,\\quad \\lambda\\nmid ab,\\quad\\lambda\\mid c,\\quad (a,b)=1 ,</div><p>Put <span class=\"nw\"><span class=\"m\">m=\\ord_\\lambda(c)</span>.</span> Then <span class=\"m\">m\\ge2</span> and the factors <span class=\"m\">P_i=a+\\omega^i b</span> have orders <span class=\"m\">3m-2,1,1</span> in a suitable order.</p>",
    "pf": [
     {
      "html": "<p>For <span class=\"m\">t\\in\\mathcal E</span> prime to <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> write <span class=\"m\">t=s+\\lambda d</span> with <span class=\"nw\"><span class=\"m\">s=\\pm1</span>.</span> As <span class=\"nw\"><span class=\"m\">3=-\\omega^2\\lambda^2</span>,</span></p><div class=\"dm\">t^3\\equiv s+\\lambda^3(d^3-\\omega^2d)\\equiv s\\pmod{\\lambda^4}.</div><p>The second congruence follows by reducing <span class=\"m\">d</span> modulo <span class=\"nw\"><span class=\"m\">\\lambda</span>.</span> The two signs for <span class=\"m\">a^3</span> and <span class=\"m\">b^3</span> must cancel modulo <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> so <span class=\"nw\"><span class=\"m\">\\lambda^4\\mid c^3</span>.</span> Consequently <span class=\"nw\"><span class=\"m\">m\\ge2</span>.</span></p><p>Put <span class=\"m\">P_i=a+\\omega^i b</span> for <span class=\"nw\"><span class=\"m\">i=0,1,2</span>.</span> Every <span class=\"m\">P_i</span> is divisible by <span class=\"nw\"><span class=\"m\">\\lambda</span>,</span> and their product is <span class=\"nw\"><span class=\"m\">\\epsilon c^3</span>.</span> For <span class=\"m\">i\\ne j</span> the difference <span class=\"m\">P_i-P_j</span> has order exactly one at <span class=\"nw\"><span class=\"m\">\\lambda</span>.</span> It follows that exactly one factor has order greater than one. Replacing <span class=\"m\">b</span> by <span class=\"m\">\\omega^i b</span> if necessary, take it to be <span class=\"nw\"><span class=\"m\">P_0</span>.</span> The orders of the three factors are then <span class=\"nw\"><span class=\"m\">3m-2,1,1</span>.</span></p>"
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
    "summary_tex": "The logarithmic and multiplicative forms encode the same strict inequality.",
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
      "tex": "The spectral comparison supplies the strict bound after the separate error estimate.",
      "uses": [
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
