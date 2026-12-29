import { TopicDepth } from '@/types/syllabus';
import { MATH_UNIT1_DEPTH } from './mathUnit1';
import { MATH_UNIT2_DEPTH } from './mathUnit2';
import { MATH_UNIT3_DEPTH } from './mathUnit3';
import { MATH_UNIT4_DEPTH } from './mathUnit4';

export const MATH_DEPTH: Record<string, TopicDepth> = {
  // ==========================================
  // UNIT 0: Basic Linear Algebra (8 Topics)
  // ==========================================
  'math:0:0': {
    intuition:
      'A matrix often hides redundant rows that repeat information already carried by earlier rows, much like a recipe sheet that lists the same spice ratio twice under different names. Elementary row operations sweep away those linear echoes without altering the underlying solution set of the associated linear system. Once reduced to staircase form, every surviving non-zero row contributes a genuinely new directional constraint. The count of those surviving steps is the rank—the true effective dimension of the row and column space.',
    definition:
      'The rank of a nonzero matrix $A$ via Row Echelon Form is the exact number of nonzero rows remaining after elementary row operations place all zero rows at the bottom and align each leading entry (pivot) strictly to the right of the pivot above it.',
    keyResults: [
      {
        formula: '$$\\operatorname{Rank}(A) = \\text{number of nonzero rows in Row Echelon Form}$$',
        condition: 'Only elementary row operations ($R_i \\leftrightarrow R_j$, $R_i \\to kR_i$ with $k \\neq 0$, $R_i \\to R_i + cR_j$) are permitted.',
        units: 'Dimensionless integer $r \\in \\{0, 1, \\dots, \\min(m, n)\\}$ for $A_{m \\times n}$',
      },
      {
        formula: '$$\\operatorname{Rank}(A) = \\operatorname{Rank}(A^T) = \\operatorname{Rank}(A^T A)$$',
        condition: 'Valid for every real $m \\times n$ matrix $A$.',
        units: 'Dimensionless integer',
      },
    ],
    derivation: [
      'Represent each row of an $m \\times n$ matrix $A$ as a vector in $\\mathbb{R}^n$; the row space $R(A)$ is the linear span of these $m$ vectors.',
      'Swapping two rows ($R_i \\leftrightarrow R_j$) reorders generators without changing their linear span, and scaling row $i$ by $k \\neq 0$ leaves $\\operatorname{span}\\{r_1, \\dots, kr_i, \\dots, r_m\\}$ identical to $R(A)$.',
      'Replacing $R_i$ with $R_i + cR_j$ ($i \\neq j$) keeps the new row inside $R(A)$, and any linear combination using old $R_i$ is recovered via $R_i = (R_i + cR_j) - cR_j$, so row operations preserve the row space.',
      'In Row Echelon Form, each nonzero row $i$ has a pivot in column $p_i$ with $p_1 < p_2 < \\dots < p_r$, while all rows below have zeros in column $p_i$.',
      'Testing $c_1 \\tilde{R}_1 + \\dots + c_r \\tilde{R}_r = \\mathbf{0}$ entry by entry from $p_1$ to $p_r$ forces $c_1 = 0$, then $c_2 = 0$, down to $c_r = 0$, proving the $r$ nonzero echelon rows form a basis of $R(A)$, hence $\\operatorname{Rank}(A) = r$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Rectangular matrix rank evaluation',
        method: 'Place a $1$ or convenient nonzero pivot in column $1$ via row swaps, zero out every entry below it, shift down-right to the next column, and count nonzero rows.',
      },
      {
        pattern: 'Finding parameter k for a prescribed rank',
        method: 'Reduce the matrix containing $k$ to echelon form, isolate $k$ in the last pivot position, and equate that expression to zero to drop rank below full.',
      },
      {
        pattern: 'Rank of a symmetric or skew-symmetric block matrix',
        method: 'Use row operations first; for a $3 \\times 3$ skew-symmetric real matrix, note $\\det A = 0$ immediately caps rank at $2$.',
      },
    ],
    workedExample: {
      title: 'Rank of a 3 x 4 matrix by Row Echelon Form',
      given: [
        'Matrix $A = \\begin{bmatrix} 2 & -1 & 3 & 1 \\\\ 4 & -2 & 6 & 2 \\\\ 1 & 2 & -1 & 3 \\end{bmatrix}$',
      ],
      steps: [
        'Swap $R_1 \\leftrightarrow R_3$ to get a unit leading pivot: $\\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 4 & -2 & 6 & 2 \\\\ 2 & -1 & 3 & 1 \\end{bmatrix}$.',
        'Eliminate below column $1$ using $R_2 \\to R_2 - 4R_1$ and $R_3 \\to R_3 - 2R_1$: $\\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 0 & -10 & 10 & -10 \\\\ 0 & -5 & 5 & -5 \\end{bmatrix}$.',
        'Eliminate below the second pivot via $R_3 \\to R_3 - \\frac{1}{2}R_2$ and scale $R_2 \\to -\\frac{1}{10}R_2$: $\\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 1 & -1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$.',
        'Pivots appear in columns $1$ and $2$, leaving $2$ nonzero rows and $1$ zero row at the bottom.',
      ],
      answer: '$\\operatorname{Rank}(A) = 2$',
    },
    commonMistakes: [
      {
        slip: 'Mixing column operations into Row Echelon reduction when solving linear equations $AX = B$.',
        correction: 'Column operations alter variable order; reserve column operations exclusively for Normal Form ($PAQ$) or pure rank calculations.',
      },
      {
        slip: 'Adding a row to a multiple of another row in reverse, such as $R_2 \\to 2R_1 - R_2$ while forgetting the sign flip on the pivot.',
        correction: 'Always write $R_i \\to R_i - cR_j$ (keeping coefficient $+1$ on the target row $R_i$) so determinants and pivot tracking stay error-free.',
      },
      {
        slip: 'Stopping before checking whether a lower row still has a leading entry in the same column as the row above it.',
        correction: 'Ensure every pivot column index strictly increases from top to bottom before counting nonzero rows.',
      },
    ],
    examAnswerSkeleton: [
      'State the target definition: reduce $A$ to Row Echelon Form using elementary row transformations only.',
      'Swap rows if needed to obtain a convenient nonzero leading entry in the top-left corner.',
      'Annotate every row operation explicitly alongside each arrow ($R_i \\to R_i - cR_j$).',
      'Verify the staircase structure where zero rows lie at the bottom and pivots step strictly rightward.',
      'Count the nonzero rows $r$ and box $\\operatorname{Rank}(A) = r$.',
    ],
    checkYourself: [
      {
        q: 'Can a $3 \\times 5$ matrix ever have rank $4$?',
        a: 'No. Rank is bounded by $\\min(m, n) = \\min(3, 5) = 3$, since at most $3$ rows can contain pivots.',
      },
      {
        q: 'Does multiplying a row by $-3$ change the rank of a matrix?',
        a: 'No. Scaling a row by any nonzero scalar preserves linear independence among rows and leaves the rank unchanged.',
      },
    ],
  },

  'math:0:1': {
    intuition:
      'While Row Echelon Form cleans a matrix from the top down like sweeping dust off a staircase, Normal Form polishes from both sides—rows and columns alike—until nothing remains except an identity block padded by zeros. Think of choosing both the best input coordinates and the best output coordinates so a complicated linear map acts simply as "keep the first $r$ components and discard the rest." Because invertible row and column moves never change matrix rank, the size of that clean identity core equals the rank.',
    definition:
      'The Normal Form (Canonical Form under equivalence) of an $m \\times n$ matrix $A$ of rank $r$ is a block matrix containing an $r \\times r$ identity matrix $I_r$ in the upper-left corner and zeros elsewhere, obtained through finite elementary row and column transformations.',
    keyResults: [
      {
        formula: '$$A \\sim N = \\begin{bmatrix} I_r & 0 \\\\ 0 & 0 \\end{bmatrix}_{m \\times n} \\implies \\operatorname{Rank}(A) = r$$',
        condition: 'Valid for all $m \\times n$ matrices; zero border blocks omit whenever $r = m$ or $r = n$.',
        units: 'Dimensionless integer $r \\in \\{0, 1, \\dots, \\min(m, n)\\}$',
      },
      {
        formula: '$$P A Q = \\begin{bmatrix} I_r & 0 \\\\ 0 & 0 \\end{bmatrix}$$',
        condition: '$P_{m \\times m}$ and $Q_{n \\times n}$ are nonsingular products of elementary row and column matrices, respectively.',
        units: 'Invertible matrices $P, Q$',
      },
    ],
    derivation: [
      'Start with an $m \\times n$ matrix $A \\neq 0$; permute rows and columns to move a nonzero entry $a_{11} \\neq 0$ into position $(1, 1)$, and scale $R_1 \\to a_{11}^{-1} R_1$ so the top-left pivot equals $1$.',
      'Apply row additions $R_i \\to R_i - a_{i1} R_1$ ($i > 1$) to clear column $1$ below the pivot, then apply column additions $C_j \\to C_j - a_{1j} C_1$ ($j > 1$) to clear row $1$ to the right of the pivot.',
      'This produces the block form $\\begin{bmatrix} 1 & 0 \\\\ 0 & A_1 \\end{bmatrix}$, where $A_1$ has size $(m-1) \\times (n-1)$.',
      'If $A_1 \\neq 0$, repeat the exact pivot-and-clear cycle inside $A_1$, which never disturbs the already cleared first row and column; after $r$ steps the trailing submatrix vanishes, yielding $\\operatorname{diag}(I_r, 0)$.',
      'Recording all row operations on $I_m$ yields nonsingular $P$, and recording all column operations on $I_n$ yields nonsingular $Q$, establishing $PAQ = N$ with $\\operatorname{Rank}(A) = \\operatorname{Rank}(N) = r$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Pure rank reduction to Normal Form',
        method: 'Alternate clearing down column $k$ with row ops and clearing across row $k$ with column ops until only an $I_r$ block remains.',
      },
      {
        pattern: 'Computing invertible matrices $P$ and $Q$ satisfying $PAQ = N$',
        method: 'Augment vertically and horizontally as $[A \\mid I_m]$ and $I_n$ underneath: apply every row operation to both $A$ and $I_m$, and every column operation to both $A$ and $I_n$.',
      },
      {
        pattern: 'Full-rank special cases',
        method: 'Notice that when $r = m < n$, the Normal Form shrinks to $[I_m \\mid 0]$; when $r = n < m$, it becomes $\\begin{bmatrix} I_n \\\\ 0 \\end{bmatrix}$.',
      },
    ],
    workedExample: {
      title: 'Reducing a 3 x 4 matrix to Normal Form',
      given: [
        'Matrix $A = \\begin{bmatrix} 1 & 2 & 1 & 0 \\\\ 3 & 6 & 5 & 2 \\\\ 2 & 4 & 0 & -2 \\end{bmatrix}$',
      ],
      steps: [
        'Clear column $1$ below $a_{11} = 1$ using $R_2 \\to R_2 - 3R_1$ and $R_3 \\to R_3 - 2R_1$: $\\begin{bmatrix} 1 & 2 & 1 & 0 \\\\ 0 & 0 & 2 & 2 \\\\ 0 & 0 & -2 & -2 \\end{bmatrix}$.',
        'Clear row $1$ right of pivot $1$ using $C_2 \\to C_2 - 2C_1$ and $C_3 \\to C_3 - C_1$: $\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 2 & 2 \\\\ 0 & 0 & -2 & -2 \\end{bmatrix}$.',
        'Eliminate $R_3$ via $R_3 \\to R_3 + R_2$, swap columns $C_2 \\leftrightarrow C_3$ to bring a nonzero entry to $(2, 2)$, and scale $R_2 \\to \\frac{1}{2} R_2$: $\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$.',
        'Clear the remaining entry in row $2$ via $C_4 \\to C_4 - C_2$: $\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix} = \\begin{bmatrix} I_2 & 0 \\\\ 0 & 0 \\end{bmatrix}$.',
      ],
      answer: 'Normal Form $= \\begin{bmatrix} I_2 & 0 \\\\ 0 & 0 \\end{bmatrix}$, $\\operatorname{Rank}(A) = 2$',
    },
    commonMistakes: [
      {
        slip: 'Building $Q$ by applying column operations to $I_n$ in transposed (row) form.',
        correction: 'Track $P$ by applying row ops to $I_m$ and track $Q$ by applying column ops strictly to columns of $I_n$.',
      },
      {
        slip: 'Destroying zeros already created in row $1$ when applying column operations in step $2$.',
        correction: 'Never add column $1$ to later columns when clearing row $2$; only use column $k$ to clear entries to the right of $(k, k)$.',
      },
      {
        slip: 'Forgetting that Normal Form permits column swaps to rescue a zero diagonal entry.',
        correction: 'If position $(k, k)$ becomes $0$ while entries remain in the lower-right submatrix, swap either rows $\\ge k$ or columns $\\ge k$ to restore a nonzero pivot.',
      },
    ],
    examAnswerSkeleton: [
      'Write the target block identity $[I_r, 0; 0, 0]$ (or $PAQ = N$ if $P, Q$ are requested).',
      'Make $(1, 1)$ equal to $1$, then zero out column $1$ via row ops and row $1$ via column ops.',
      'Repeat on the remaining lower-right submatrix until all remaining entries become zero.',
      'Present the final partitioned matrix clearly showing $I_r$ and state $\\operatorname{Rank}(A) = r$.',
    ],
    checkYourself: [
      {
        q: 'Are $P$ and $Q$ in $PAQ = N$ unique?',
        a: 'No. Different sequences of valid row and column operations yield different nonsingular $P$ and $Q$, though the resulting Normal Form $N$ and rank $r$ are unique.',
      },
      {
        q: 'When finding $P$ and $Q$ for $A_{m \\times n}$, what are the dimensions of $P$ and $Q$?',
        a: '$P$ is $m \\times m$ (tracks row operations) and $Q$ is $n \\times n$ (tracks column operations).',
      },
    ],
  },

  'math:0:2': {
    intuition:
      'Think of vectors as independent compass directions on a map: East and North let you reach any point on a flat sheet, whereas adding Northeast introduces a duplicate recipe because one step Northeast is just East plus North. A set of vectors is linearly independent if no vector in the collection can be synthesized as a weighted mixture of the others. Testing that condition turns directly into solving a homogeneous matrix equation and checking whether only the all-zero weight choice works.',
    definition:
      'Vectors $\\mathbf{v}_1, \\mathbf{v}_2, \\dots, \\mathbf{v}_k \\in \\mathbb{R}^n$ are linearly independent if the vector equation $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ holds solely for the trivial scalar tuple $c_1 = c_2 = \\dots = c_k = 0$, and linearly dependent if a nonzero tuple exists.',
    keyResults: [
      {
        formula: '$$c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0} \\iff c_1 = c_2 = \\dots = c_k = 0$$',
        condition: 'Criteria for linear independence in $\\mathbb{R}^n$; automatically fails whenever $k > n$.',
        units: 'Dimensionless scalars $c_i \\in \\mathbb{R}$',
      },
      {
        formula: '$$\\operatorname{Rank}([\\mathbf{v}_1 \\; \\mathbf{v}_2 \\; \\dots \\; \\mathbf{v}_k]) = k \\iff \\text{vectors are linearly independent}$$',
        condition: 'Equivalently, $\\det([\\mathbf{v}_1 \\; \\dots \\; \\mathbf{v}_n]) \\neq 0$ when $k = n$.',
        units: 'Dimensionless integer rank',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Testing n vectors in R^n',
        method: 'Place the vectors as columns (or rows) of an $n \\times n$ matrix and compute its determinant: $\\det \\neq 0$ gives independence, while $\\det = 0$ gives dependence.',
      },
      {
        pattern: 'Finding an explicit dependency relation',
        method: 'Row-reduce the homogeneous system $[\\mathbf{v}_1 \\; \\dots \\; \\mathbf{v}_k]C = \\mathbf{0}$, assign $1$ to a free variable $c_j$, and write $\\sum c_i \\mathbf{v}_i = \\mathbf{0}$.',
      },
      {
        pattern: 'More vectors than ambient dimension (k > n)',
        method: 'State immediately that any $k > n$ vectors in $\\mathbb{R}^n$ are linearly dependent because $\\operatorname{Rank} \\le n < k$ leaves at least $k - n$ free parameters.',
      },
    ],
    workedExample: {
      title: 'Checking dependence and extracting a relation in R^3',
      given: [
        '$\\mathbf{v}_1 = (1, -2, 3)^T$, $\\mathbf{v}_2 = (2, 1, -1)^T$, $\\mathbf{v}_3 = (4, -3, 5)^T$',
      ],
      steps: [
        'Form the coefficient matrix $A = [\\mathbf{v}_1 \\; \\mathbf{v}_2 \\; \\mathbf{v}_3] = \\begin{bmatrix} 1 & 2 & 4 \\\\ -2 & 1 & -3 \\\\ 3 & -1 & 5 \\end{bmatrix}$ for $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0}$.',
        'Apply $R_2 \\to R_2 + 2R_1$ and $R_3 \\to R_3 - 3R_1$: $\\begin{bmatrix} 1 & 2 & 4 \\\\ 0 & 5 & 5 \\\\ 0 & -7 & -7 \\end{bmatrix}$.',
        'Scale $R_2 \\to \\frac{1}{5} R_2$ and clear below via $R_3 \\to R_3 + 7R_2$: $\\begin{bmatrix} 1 & 2 & 4 \\\\ 0 & 1 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$, so $\\operatorname{Rank}(A) = 2 < 3$.',
        'Back-substitute with free parameter $c_3 = -1$: $c_2 + c_3 = 0 \\implies c_2 = 1$, and $c_1 + 2(1) + 4(-1) = 0 \\implies c_1 = 2$.',
      ],
      answer: 'Linearly dependent, with relation $2\\mathbf{v}_1 + \\mathbf{v}_2 - \\mathbf{v}_3 = \\mathbf{0}$',
    },
    commonMistakes: [
      {
        slip: 'Concluding three vectors are independent simply because no two are scalar multiples of each other.',
        correction: 'Pairwise non-proportionality does not block three-way dependence; always check the full determinant or matrix rank.',
      },
      {
        slip: 'Assuming a set containing the zero vector $\\mathbf{0}$ can be independent.',
        correction: 'Any set containing $\\mathbf{0}$ is immediately linearly dependent since $1 \\cdot \\mathbf{0} + 0\\mathbf{v}_2 + \\dots = \\mathbf{0}$ uses a nonzero weight.',
      },
    ],
    examAnswerSkeleton: [
      'Write the homogeneous equation $c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0}$ in matrix form $AC = \\mathbf{0}$.',
      'Compute $\\det(A)$ (if square) or reduce $A$ to echelon form to find $\\operatorname{Rank}(A)$.',
      'Compare $\\operatorname{Rank}(A)$ against the vector count $k$: equal means independent, less means dependent.',
      'If dependent, pick a nonzero value for a free parameter and display the explicit linear relation.',
    ],
    checkYourself: [
      {
        q: 'Are the four vectors $(1,0,0), (0,1,0), (0,0,1), (5,-2,7)$ in $\\mathbb{R}^3$ independent?',
        a: 'No. Any $4$ vectors in $\\mathbb{R}^3$ are linearly dependent because $k = 4 > 3 = n$.',
      },
      {
        q: 'If $\\operatorname{det}([\\mathbf{u} \\; \\mathbf{v} \\; \\mathbf{w}]) = -7$, what does that imply?',
        a: 'Because the determinant is nonzero, the matrix has full rank $3$, so $\\{\\mathbf{u}, \\mathbf{v}, \\mathbf{w}\\}$ are linearly independent.',
      },
    ],
  },

  'math:0:3': {
    intuition:
      'Imagine trying to satisfy several demands simultaneously—say, three sensors giving measurements along intersecting lines. If two sensors restrict you to a line and the third lies squarely on that line, every demand fits; if the third demands a conflicting offset, the system collapses. Rouché–Capelli pinpoints that conflict directly by checking whether appending vector $B$ pushes $\\operatorname{Rank}([A \\mid B])$ strictly above coefficient matrix rank $\\operatorname{Rank}(A)$.',
    definition:
      'A linear system $AX = B$ of $m$ equations in $n$ unknowns admits at least one solution whenever $\\operatorname{Rank}(A)$ matches $\\operatorname{Rank}([A \\mid B])$.',
    keyResults: [
      {
        formula: '$$\\operatorname{Rank}(A) = \\operatorname{Rank}([A \\mid B]) = r \\iff AX = B \\text{ is consistent}$$',
        condition: 'For $n$ unknowns: unique solution if $r = n$; infinitely many solutions ($n - r$ free parameters) if $r < n$.',
        units: 'Dimensionless integer ranks',
      },
      {
        formula: '$$AX = \\mathbf{0} \\implies \\text{always consistent; nontrivial solution iff } \\operatorname{Rank}(A) < n$$',
        condition: 'Homogeneous system always admits trivial solution $X = \\mathbf{0}$.',
        units: 'Nullity $= n - r$ free parameters',
      },
    ],
    derivation: [
      'Rewrite $AX = B$ by expanding columns of $A$ with scalar weights: $x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\dots + x_n\\mathbf{a}_n = B$.',
      'A solution vector $X = (x_1, \\dots, x_n)^T$ exists precisely when $B$ lies in the column space $\\operatorname{Col}(A) = \\operatorname{span}\\{\\mathbf{a}_1, \\dots, \\mathbf{a}_n\\}$.',
      'Appending $B$ as a new column keeps the column space unchanged ($\\operatorname{Col}([A \\mid B]) = \\operatorname{Col}(A)$) if and only if $B \\in \\operatorname{Col}(A)$, which holds iff $\\dim\\operatorname{Col}(A) = \\dim\\operatorname{Col}([A \\mid B])$, i.e., $\\operatorname{Rank}(A) = \\operatorname{Rank}([A \\mid B])$.',
      'When consistent with common rank $r$, row echelon reduction yields $r$ pivot variables and $n - r$ free variables; thus $r = n$ forces a unique solution while $r < n$ gives an $(n - r)$-parameter family of solutions.',
      'Conversely, $\\operatorname{Rank}([A \\mid B]) = \\operatorname{Rank}(A) + 1$ produces an echelon row $[0 \\; \\dots \\; 0 \\mid \\beta]$ with $\\beta \\neq 0$ ($0 = \\beta$), proving inconsistency.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Parameter analysis for no, unique, and infinite solutions',
        method: 'Row-reduce $[A \\mid B]$ to echelon form, then classify cases from the final row $[0, \\dots, a(k) \\mid b(m)]$: unique if $a \\neq 0$, infinite if $a = 0$ and $b = 0$, inconsistent if $a = 0$ and $b \\neq 0$.',
      },
      {
        pattern: 'Solving homogeneous equations AX = 0',
        method: 'Row-reduce $A$ alone; if $r = n$ write $X = \\mathbf{0}$, otherwise assign arbitrary constants $t_1, \\dots, t_{n-r}$ to the non-pivot columns and back-substitute.',
      },
      {
        pattern: 'Square system with determinant test',
        method: 'Compute $\\det A$ first when $m = n$; $\\det A \\neq 0$ guarantees $r = n$ and a unique solution immediately.',
      },
    ],
    workedExample: {
      title: 'Parameter classification for consistency of a 3 x 3 system',
      given: [
        'Equations $x + y - z = 2$, $2x + 3y + z = 9$, $x + 2y + kz = m$',
      ],
      steps: [
        'Write the augmented matrix $[A \\mid B] = \\begin{bmatrix} 1 & 1 & -1 & 2 \\\\ 2 & 3 & 1 & 9 \\\\ 1 & 2 & k & m \\end{bmatrix}$ (vertical bar separating $A$ and $B$).',
        'Apply $R_2 \\to R_2 - 2R_1$ and $R_3 \\to R_3 - R_1$: $\\begin{bmatrix} 1 & 1 & -1 & 2 \\\\ 0 & 1 & 3 & 5 \\\\ 0 & 1 & k+1 & m-2 \\end{bmatrix}$.',
        'Apply $R_3 \\to R_3 - R_2$: $\\begin{bmatrix} 1 & 1 & -1 & 2 \\\\ 0 & 1 & 3 & 5 \\\\ 0 & 0 & k-2 & m-7 \\end{bmatrix}$.',
        'Analyze row $3$: if $k \\neq 2$, $\\operatorname{Rank}(A) = \\operatorname{Rank}([A \\mid B]) = 3$ (unique solution for every $m$); if $k = 2$ and $m = 7$, both ranks equal $2 < 3$ (infinitely many solutions: $z = t$, $y = 5 - 3t$, $x = 4t - 3$); if $k = 2$ and $m \\neq 7$, $\\operatorname{Rank}(A) = 2 \\neq 3 = \\operatorname{Rank}([A \\mid B])$ (inconsistent).',
      ],
      answer: 'Unique if $k \\neq 2$; infinite solutions if $k = 2, m = 7$; no solution if $k = 2, m \\neq 7$',
    },
    commonMistakes: [
      {
        slip: 'Applying column operations to the augmented matrix $[A \\mid B]$.',
        correction: 'Column operations mix the unknown coefficients with the right-hand side constants $B$; use elementary row operations exclusively.',
      },
      {
        slip: 'Applying Cramer’s rule when $\\det A = 0$ and concluding the system has no solution.',
        correction: 'Singular matrices ($\\det A = 0$) still produce infinitely many answers when $B$ stays linearly consistent, or zero answers otherwise—compare $\\operatorname{Rank}(A)$ with $\\operatorname{Rank}([A \\mid B])$.',
      },
    ],
    examAnswerSkeleton: [
      'Express the linear system in matrix form $AX = B$ and build the augmented matrix $[A \\mid B]$.',
      'Reduce $[A \\mid B]$ to Row Echelon Form using row operations only.',
      'Compare $\\operatorname{Rank}(A)$ and $\\operatorname{Rank}([A \\mid B])$ explicitly (splitting parameter cases if unknowns appear).',
      'Classify as inconsistent, unique ($r = n$), or infinite ($r < n$ with $n - r$ parameters) and back-substitute.',
    ],
    checkYourself: [
      {
        q: 'Can a consistent system $AX = B$ with $4$ equations in $3$ unknowns have infinitely many solutions?',
        a: 'Yes, whenever $\\operatorname{Rank}(A) = \\operatorname{Rank}([A \\mid B]) < 3$, leaving at least one free parameter.',
      },
      {
        q: 'Why can a homogeneous system $AX = \\mathbf{0}$ never be inconsistent?',
        a: 'Because $B = \\mathbf{0}$ never increases rank: $\\operatorname{Rank}([A \\mid \\mathbf{0}]) = \\operatorname{Rank}(A)$ always, and $X = \\mathbf{0}$ always satisfies it.',
      },
    ],
  },

  'math:0:4': {
    intuition:
      'When a matrix transforms space, almost every arrow gets spun onto a new direction—except along special "spine" axes called eigenvectors, which merely stretch or flip along their original line without rotating. The stretching factor along each spine is its eigenvalue. For symmetric matrices, nature is even kinder: all eigenvalues are real and eigenvectors from distinct eigenvalues automatically stand perpendicular like coordinate axes.',
    definition:
      'For an $n \\times n$ matrix $A$, a scalar $\\lambda$ is an eigenvalue and a nonzero vector $X \\in \\mathbb{R}^n$ (or $\\mathbb{C}^n$) is an associated eigenvector if $AX = \\lambda X$.',
    keyResults: [
      {
        formula: '$$AX = \\lambda X \\iff |A - \\lambda I| = 0$$',
        condition: 'Valid for square matrices $A_{n \\times n}$; eigenvectors must be nonzero ($X \\neq \\mathbf{0}$).',
        units: 'Scalar $\\lambda$, vector $X \\in \\mathbb{R}^n \\setminus \\{\\mathbf{0}\\}$',
      },
      {
        formula: '$$\\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A), \\qquad \\prod_{i=1}^n \\lambda_i = \\det(A)$$',
        condition: 'Eigenvalues counted with algebraic multiplicity.',
        units: 'Trace and determinant invariants',
      },
      {
        formula: '$$A = A^T \\implies \\lambda_i \\in \\mathbb{R} \\text{ and } X_i^T X_j = 0 \\text{ for } \\lambda_i \\neq \\lambda_j \\; (Q^T Q = I)$$',
        condition: 'Real symmetric matrix $A$: geometric multiplicity equals algebraic multiplicity, yielding an orthogonal eigenbasis $Q$.',
        units: 'Orthogonal matrix $Q$',
      },
    ],
    derivation: [
      'Rewrite $AX = \\lambda X$ as the homogeneous linear system $(A - \\lambda I)X = \\mathbf{0}$.',
      'Since an eigenvector must be nonzero ($X \\neq \\mathbf{0}$), the coefficient matrix $(A - \\lambda I)$ cannot be invertible; therefore $\\det(A - \\lambda I) = 0$.',
      'Expanding $\\det(A - \\lambda I) = 0$ produces a degree-$n$ polynomial equation in $\\lambda$ (the characteristic equation), whose roots give the eigenvalues with algebraic multiplicity $m_a(\\lambda)$.',
      'For each root $\\lambda$, the eigenspace $\\ker(A - \\lambda I)$ has dimension $m_g(\\lambda) = n - \\operatorname{Rank}(A - \\lambda I)$ (geometric multiplicity), satisfying $1 \\le m_g(\\lambda) \\le m_a(\\lambda)$.',
      'For a real symmetric matrix ($A = A^T$), distinct eigenvalues satisfy $\\lambda_1 X_1^T X_2 = (AX_1)^T X_2 = X_1^T A X_2 = \\lambda_2 X_1^T X_2 \\implies X_1^T X_2 = 0$, and normalizing an orthonormal basis in each eigenspace constructs $Q$ with $Q^T Q = I$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Characteristic polynomial via trace and minors (3 x 3)',
        method: 'Use $\\lambda^3 - \\operatorname{tr}(A)\\lambda^2 + (M_{11}+M_{22}+M_{33})\\lambda - \\det(A) = 0$, where $M_{ii}$ are principal $2 \\times 2$ minors, to avoid sign slips.',
      },
      {
        pattern: 'Computing eigenvectors for repeated eigenvalues',
        method: 'Row-reduce $(A - \\lambda I)X = \\mathbf{0}$; count free variables ($m_g = n - r$). If $m_g = m_a$, write $m_g$ linearly independent eigenvectors; if $m_g < m_a$, the matrix is defective.',
      },
      {
        pattern: 'Eigenvalues of matrix polynomials and inverses',
        method: 'Use the fact that $AX = \\lambda X \\implies A^k X = \\lambda^k X$, $(A + cI)X = (\\lambda + c)X$, and $A^{-1}X = \\lambda^{-1}X$ (when $\\lambda \\neq 0$).',
      },
    ],
    workedExample: {
      title: 'Eigenvalues and orthogonal eigenvectors of a symmetric 3 x 3 matrix',
      given: [
        'Symmetric matrix $A = \\begin{bmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & 1 \\end{bmatrix}$',
      ],
      steps: [
        'Compute invariants: $\\operatorname{tr}(A) = 1 + 2 + 1 = 4$, principal minor sum $= (2 - 1) + (1 - 0) + (2 - 1) = 3$, and $\\det A = 1(1) - 1(1) = 0$. Thus $|A - \\lambda I| = 0$ becomes $\\lambda^3 - 4\\lambda^2 + 3\\lambda = 0$.',
        'Factor: $\\lambda(\\lambda - 1)(\\lambda - 3) = 0$, giving distinct eigenvalues $\\lambda_1 = 0$, $\\lambda_2 = 1$, $\\lambda_3 = 3$ (sum $= 4 = \\operatorname{tr} A$, product $= 0 = \\det A$).',
        'For $\\lambda_1 = 0$: $x_1 + x_2 = 0$ and $x_2 + x_3 = 0 \\implies X_1 = (1, -1, 1)^T$. For $\\lambda_2 = 1$: $x_2 = 0$ and $x_1 + x_3 = 0 \\implies X_2 = (1, 0, -1)^T$.',
        'For $\\lambda_3 = 3$: $-2x_1 + x_2 = 0$ and $x_2 - 2x_3 = 0 \\implies X_3 = (1, 2, 1)^T$. Check orthogonality: $X_1^T X_2 = 0$, $X_1^T X_3 = 0$, $X_2^T X_3 = 0$.',
      ],
      answer: '$\\lambda = 0, 1, 3$ with orthogonal eigenvectors $(1,-1,1)^T, (1,0,-1)^T, (1,2,1)^T$',
    },
    commonMistakes: [
      {
        slip: 'Writing the zero vector $X = \\mathbf{0}$ as an eigenvector or multiplying $\\det(A - \\lambda I)$ carelessly.',
        correction: 'Eigenvectors must be nonzero; always check your roots against $\\sum \\lambda_i = \\operatorname{tr}(A)$ and $\\prod \\lambda_i = \\det(A)$.',
      },
      {
        slip: 'Assuming a repeated root of algebraic multiplicity $2$ always produces two independent eigenvectors.',
        correction: 'For non-symmetric matrices, $m_g(\\lambda)$ can be strictly less than $m_a(\\lambda)$; always solve $(A - \\lambda I)X = \\mathbf{0}$ explicitly to count free parameters.',
      },
      {
        slip: 'Forgetting to normalize eigenvectors when constructing an orthogonal matrix $Q$ for symmetric $A$.',
        correction: 'Divide each orthogonal eigenvector by its Euclidean length $\\|X_i\\|$ so $Q^T Q = I$.',
      },
    ],
    examAnswerSkeleton: [
      'Form the characteristic equation $\\det(A - \\lambda I) = 0$ using trace and principal minors as a quick check.',
      'Solve for all eigenvalues $\\lambda_1, \\dots, \\lambda_n$ and verify $\\sum \\lambda_i = \\operatorname{tr}(A)$ and $\\prod \\lambda_i = \\det(A)$.',
      'For each eigenvalue $\\lambda_i$, solve $(A - \\lambda_i I)X = \\mathbf{0}$ by row reduction.',
      'Confirm $m_g(\\lambda_i) = n - \\operatorname{Rank}(A - \\lambda_i I)$ and write nonzero basis eigenvectors (orthonormalizing if $Q^T Q = I$ is required).',
    ],
    checkYourself: [
      {
        q: 'If a $3 \\times 3$ matrix has eigenvalues $2, -3, 5$, what are the eigenvalues of $A^2 + I$?',
        a: 'They are $\\lambda^2 + 1$: $2^2 + 1 = 5$, $(-3)^2 + 1 = 10$, and $5^2 + 1 = 26$.',
      },
      {
        q: 'When does a matrix have $0$ as an eigenvalue?',
        a: 'Precisely when $\\det(A) = 0$, i.e., when $A$ is singular.',
      },
    ],
  },

  'math:0:5': {
    intuition:
      'The characteristic polynomial starts life as a scalar test asking which numbers $\\lambda$ make $(A - \\lambda I)$ collapse. Remarkably, if you replace the number $\\lambda$ inside that polynomial with the matrix $A$ itself, the whole matrix expression collapses to the zero matrix. That single identity turns expensive matrix inversions and high powers like $A^8$ into quick low-degree polynomial arithmetic.',
    definition:
      'The Cayley–Hamilton theorem states that every square matrix $A$ over $\\mathbb{R}$ or $\\mathbb{C}$ satisfies its own characteristic equation $p(A) = 0$, where $p(\\lambda) = \\det(A - \\lambda I)$.',
    keyResults: [
      {
        formula: '$$p(\\lambda) = |\\lambda I - A| = \\lambda^n + c_{n-1}\\lambda^{n-1} + \\dots + c_0 = 0 \\implies A^n + c_{n-1}A^{n-1} + \\dots + c_0 I = 0$$',
        condition: 'Holds for every square matrix $A_{n \\times n}$ (symmetric or non-symmetric, distinct or repeated eigenvalues).',
        units: 'Matrix zero $0_{n \\times n}$',
      },
      {
        formula: '$$A^{-1} = -\\frac{1}{c_0}\\left(A^{n-1} + c_{n-1}A^{n-2} + \\dots + c_1 I\\right)$$',
        condition: 'Valid iff $c_0 = (-1)^n \\det(A) \\neq 0$ (i.e., $A$ is nonsingular).',
        units: 'Invertible matrix $A^{-1}$',
      },
    ],
    derivation: [
      'Let $B(\\lambda) = \\operatorname{adj}(\\lambda I - A)$; since each cofactor of $(\\lambda I - A)$ is a polynomial in $\\lambda$ of degree at most $n - 1$, expand $B(\\lambda) = \\sum_{k=0}^{n-1} \\lambda^k B_k$ with constant $n \\times n$ matrices $B_k$.',
      'By the fundamental adjugate identity, $(\\lambda I - A) B(\\lambda) = \\det(\\lambda I - A) I = (\\lambda^n + c_{n-1}\\lambda^{n-1} + \\dots + c_0) I$.',
      'Multiply out the left-hand side and equate coefficients of like powers $\\lambda^k$ ($k = 0, 1, \\dots, n$): $B_{n-1} = I$, $B_{k-1} - AB_k = c_k I$ for $1 \\le k \\le n-1$, and $-AB_0 = c_0 I$.',
      'Left-multiply each matrix equation by $A^k$ ($k = n, n-1, \\dots, 0$) and sum all equations vertically; all $A^k B_{k-1}$ terms telescope pairwise to zero.',
      'The right-hand side sums directly to $A^n + c_{n-1}A^{n-1} + \\dots + c_1 A + c_0 I = 0$; when $c_0 \\neq 0$, multiplying by $A^{-1}$ isolates $A^{-1} = -c_0^{-1}(A^{n-1} + c_{n-1}A^{n-2} + \\dots + c_1 I)$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Verifying Cayley-Hamilton and finding A^-1',
        method: 'Find $p(\\lambda) = 0$, compute $A^2, A^3$, verify $p(A) = 0$ entrywise, verify $|A| \\neq 0$, multiply $p(A) = 0$ by $A^{-1}$, and solve for $A^{-1}$.',
      },
      {
        pattern: 'Reducing high matrix polynomials',
        method: 'Divide the high-degree polynomial $f(\\lambda)$ by $p(\\lambda)$ to get $f(\\lambda) = q(\\lambda)p(\\lambda) + r(\\lambda)$ with $\\deg r < n$; since $p(A) = 0$, simply evaluate $r(A)$.',
      },
      {
        pattern: 'Computing A^k for positive or negative integer k',
        method: 'Use $A^n = -c_{n-1}A^{n-1} - \\dots - c_0 I$ recursively to express higher powers (or negative powers via $A^{-1}$) as combinations of $I, A, \\dots, A^{n-1}$.',
      },
    ],
    workedExample: {
      title: 'Verification of Cayley-Hamilton and inverse of a 3 x 3 matrix',
      given: [
        'Matrix $A = \\begin{bmatrix} 2 & 1 & 1 \\\\ 0 & 1 & 0 \\\\ 1 & 1 & 2 \\end{bmatrix}$',
      ],
      steps: [
        'Expand $|\\lambda I - A|$ along row $2$: $(\\lambda - 1)[(\\lambda - 2)^2 - 1] = \\lambda^3 - 5\\lambda^2 + 7\\lambda - 3 = 0$ ($\\det A = 3 \\neq 0$).',
        'Compute powers: $A^2 = \\begin{bmatrix} 5 & 4 & 4 \\\\ 0 & 1 & 0 \\\\ 4 & 4 & 5 \\end{bmatrix}$ and $A^3 = \\begin{bmatrix} 14 & 13 & 13 \\\\ 0 & 1 & 0 \\\\ 13 & 13 & 14 \\end{bmatrix}$.',
        'Verify $A^3 - 5A^2 + 7A - 3I = \\begin{bmatrix} 14-25+14-3 & 13-20+7-0 & 13-20+7-0 \\\\ 0 & 1-5+7-3 & 0 \\\\ 13-20+7-0 & 13-20+7-0 & 14-25+14-3 \\end{bmatrix} = 0_{3\\times 3}$.',
        'Since $|A| = 3 \\neq 0$, multiply $A^3 - 5A^2 + 7A - 3I = 0$ by $A^{-1}$: $3A^{-1} = A^2 - 5A + 7I = \\begin{bmatrix} 2 & -1 & -1 \\\\ 0 & 3 & 0 \\\\ -1 & -1 & 2 \\end{bmatrix}$.',
      ],
      answer: '$A^3 - 5A^2 + 7A - 3I = 0$, and $A^{-1} = \\frac{1}{3}\\begin{bmatrix} 2 & -1 & -1 \\\\ 0 & 3 & 0 \\\\ -1 & -1 & 2 \\end{bmatrix}$',
    },
    commonMistakes: [
      {
        slip: 'Leaving off the identity matrix $I$ on the constant term, writing $A^2 - 5A + 7 = 0$.',
        correction: 'A scalar cannot be added to a matrix; always write $c_0 I$ explicitly.',
      },
      {
        slip: 'Using Cayley–Hamilton to solve for $A^{-1}$ when the constant term $c_0 = 0$.',
        correction: 'If $c_0 = 0$, then $\\det A = 0$ and $A^{-1}$ does not exist—never multiply the equation by $A^{-1}$ without checking $|A| \\neq 0$.',
      },
    ],
    examAnswerSkeleton: [
      'Compute the characteristic equation $\\det(A - \\lambda I) = 0$ and rewrite with $+\\lambda^n$ leading term.',
      'State Cayley–Hamilton: replace $\\lambda$ by $A$ and the constant term $c_0$ by $c_0 I$.',
      'Compute $A^2, A^3$ (up to $A^n$) and explicitly verify the matrix sum equals the zero matrix $0$.',
      'Check $|A| \\neq 0$, multiply the matrix identity by $A^{-1}$, isolate $A^{-1}$, and verify $AA^{-1} = I$.',
    ],
    checkYourself: [
      {
        q: 'Can you verify $A \\cdot A^{-1} = I$ quickly after computing $A^{-1}$ via Cayley–Hamilton?',
        a: 'Yes—multiply the original first row of $A$ by the columns of your candidate $A^{-1}$; obtaining $[1, 0, 0]$ catches almost any arithmetic error.',
      },
      {
        q: 'If $A$ has characteristic equation $\\lambda^2 - 4\\lambda + 5 = 0$, what is $A^3$ in terms of $A$ and $I$?',
        a: 'Since $A^2 = 4A - 5I$, multiply by $A$: $A^3 = 4A^2 - 5A = 4(4A - 5I) - 5A = 11A - 20I$.',
      },
    ],
  },

  'math:0:6': {
    intuition:
      'Viewing the same physical transformation from a rotated or skewed coordinate frame changes all the entries inside its matrix without altering its intrinsic stretching behavior—just as describing a staircase in feet versus meters changes the numbers, not the rise. Matrices related by $B = P^{-1} A P$ represent the exact same linear operator in two different bases. Diagonalization picks the eigenvector basis $P$ where the matrix simplifies completely to pure diagonal scaling $D$, making powers $A^k$ trivial.',
    definition:
      'Two square matrices $A$ and $B$ of order $n$ are similar ($B \\sim A$) if there exists an invertible matrix $P$ such that $B = P^{-1} A P$; $A$ is diagonalizable if it is similar to a diagonal matrix $D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$.',
    keyResults: [
      {
        formula: '$$P^{-1} A P = D = \\operatorname{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_n)$$',
        condition: '$A_{n \\times n}$ is diagonalizable iff it possesses $n$ linearly independent eigenvectors (forming columns of $P$).',
        units: 'Modal matrix $P$, diagonal matrix $D$',
      },
      {
        formula: '$$A^k = P D^k P^{-1} = P \\operatorname{diag}(\\lambda_1^k, \\dots, \\lambda_n^k) P^{-1}$$',
        condition: 'Valid for all integers $k \\ge 1$ (and $k < 0$ when all $\\lambda_i \\neq 0$).',
        units: 'Matrix power $A^k$',
      },
    ],
    derivation: [
      'Suppose $A_{n \\times n}$ has $n$ linearly independent eigenvectors $X_1, \\dots, X_n$ satisfying $AX_i = \\lambda_i X_i$ for $i = 1, \\dots, n$.',
      'Form the modal matrix $P = [X_1 \\; X_2 \\; \\dots \\; X_n]$; linear independence of its columns guarantees $\\det(P) \\neq 0$, so $P^{-1}$ exists.',
      'Multiply $AP = [AX_1 \\; AX_2 \\; \\dots \\; AX_n] = [\\lambda_1 X_1 \\; \\lambda_2 X_2 \\; \\dots \\; \\lambda_n X_n]$.',
      'Notice the right-hand side factors cleanly as $[X_1 \\; \\dots \\; X_n] \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n) = PD$.',
      'Left-multiplying $AP = PD$ by $P^{-1}$ yields $P^{-1}AP = D$, and $A = PDP^{-1}$ immediately induces $A^k = (PDP^{-1})^k = PD^k P^{-1}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Modal matrix construction and diagonalization',
        method: 'Find eigenvalues and $n$ independent eigenvectors, pack eigenvectors into columns of $P$, compute $P^{-1}$, and verify $P^{-1}AP = D$.',
      },
      {
        pattern: 'Computing high matrix powers A^k',
        method: 'Diagonalize $A = PDP^{-1}$, raise each diagonal eigenvalue $\\lambda_i$ to power $k$, and compute $PD^k P^{-1}$.',
      },
      {
        pattern: 'Testing diagonalizability with repeated roots',
        method: 'Check whether $m_g(\\lambda) = n - \\operatorname{Rank}(A - \\lambda I)$ equals $m_a(\\lambda)$ for every repeated eigenvalue; a single shortage blocks diagonalization.',
      },
    ],
    workedExample: {
      title: 'Diagonalization of a non-symmetric matrix and computation of A^4',
      given: [
        'Matrix $A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$',
      ],
      steps: [
        'Characteristic equation: $|A - \\lambda I| = \\lambda^2 - 7\\lambda + 10 = (\\lambda - 2)(\\lambda - 5) = 0$, giving distinct eigenvalues $\\lambda_1 = 2, \\lambda_2 = 5$.',
        'Solve $(A - 2I)X = 0 \\implies 2x_1 + x_2 = 0 \\implies X_1 = (1, -2)^T$; solve $(A - 5I)X = 0 \\implies -x_1 + x_2 = 0 \\implies X_2 = (1, 1)^T$.',
        'Form modal matrix $P = \\begin{bmatrix} 1 & 1 \\\\ -2 & 1 \\end{bmatrix}$ ($\\det P = 3$) and $P^{-1} = \\frac{1}{3}\\begin{bmatrix} 1 & -1 \\\\ 2 & 1 \\end{bmatrix}$; verify $P^{-1}AP = \\frac{1}{3}\\begin{bmatrix} 1 & -1 \\\\ 2 & 1 \\end{bmatrix}\\begin{bmatrix} 2 & 5 \\\\ -4 & 5 \\end{bmatrix} = \\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix} = D$.',
        'Compute $A^4 = PD^4 P^{-1} = \\frac{1}{3}\\begin{bmatrix} 1 & 1 \\\\ -2 & 1 \\end{bmatrix}\\begin{bmatrix} 16 & 0 \\\\ 0 & 625 \\end{bmatrix}\\begin{bmatrix} 1 & -1 \\\\ 2 & 1 \\end{bmatrix} = \\frac{1}{3}\\begin{bmatrix} 1266 & 609 \\\\ 1218 & 657 \\end{bmatrix} = \\begin{bmatrix} 422 & 203 \\\\ 406 & 219 \\end{bmatrix}$.',
      ],
      answer: '$P = \\begin{bmatrix} 1 & 1 \\\\ -2 & 1 \\end{bmatrix}$, $D = \\begin{bmatrix} 2 & 0 \\\\ 0 & 5 \\end{bmatrix}$, $A^4 = \\begin{bmatrix} 422 & 203 \\\\ 406 & 219 \\end{bmatrix}$',
    },
    commonMistakes: [
      {
        slip: 'Reversing the order of columns in $P$ relative to the diagonal entries in $D$.',
        correction: 'The $j$-th column of $P$ must correspond to the $j$-th diagonal eigenvalue $\\lambda_j$ in $D$.',
      },
      {
        slip: 'Assuming all invertible matrices are diagonalizable.',
        correction: 'For example, $\\begin{bmatrix} 2 & 1 \\\\ 0 & 2 \\end{bmatrix}$ has $\\det = 4 \\neq 0$ yet only one independent eigenvector, so it cannot be diagonalized.',
      },
    ],
    examAnswerSkeleton: [
      'Solve $\\det(A - \\lambda I) = 0$ for eigenvalues $\\lambda_1, \\dots, \\lambda_n$.',
      'Find $n$ linearly independent eigenvectors; confirm geometric multiplicity equals algebraic multiplicity.',
      'Assemble $P = [X_1 \\; \\dots \\; X_n]$, compute $P^{-1}$, and confirm $P^{-1}AP = D$.',
      'If $A^k$ is asked, compute $PD^k P^{-1}$ and check $k = 1$ matches $A$.',
    ],
    checkYourself: [
      {
        q: 'Do two similar matrices share the same determinant, trace, and rank?',
        a: 'Yes. Similarity preserves determinant, trace, rank, and characteristic polynomial.',
      },
      {
        q: 'Is every real symmetric matrix diagonalizable?',
        a: 'Yes. By the real spectral theorem, every real symmetric matrix admits $n$ orthonormal eigenvectors and is orthogonally diagonalizable ($Q^T A Q = D$).',
      },
    ],
  },

  'math:0:7': {
    intuition:
      'A quadratic form such as $3x_1^2 - 2x_1x_2 + 5x_2^2$ tilts an ellipse or hyperbola across the coordinate axes because of the cross term $x_1 x_2$. Reducing it to canonical form eliminates all cross products, either by rotating the axes orthogonally ($X = PY$) to align with the conic’s principal axes, or by completing squares (Lagrange reduction) to classify its bowl shape. Once only pure squares remain, counting positive and negative signs instantly settles definiteness.',
    definition:
      'A real quadratic form $Q(X) = X^T A X$ (with $A = A^T$) is reduced to canonical form $\\sum_{i=1}^r c_i y_i^2$ (containing no cross-product terms $y_i y_j$) via a nonsingular linear substitution $X = PY$, where $P$ is orthogonal if eigenvalues are preserved.',
    keyResults: [
      {
        formula: '$$Q(X) = X^T A X \\xrightarrow{X = PY,\\; P^T P = I} \\lambda_1 y_1^2 + \\lambda_2 y_2^2 + \\dots + \\lambda_n y_n^2$$',
        condition: 'Orthogonal transformation uses normalized eigenvectors of symmetric $A$; preserves geometry and eigenvalues.',
        units: 'Real quadratic scalar $Q(X)$',
      },
      {
        formula: '$$Q(X) \\xrightarrow{\\text{Lagrange congruent reduction}} \\sum_{i=1}^p y_i^2 - \\sum_{j=p+1}^r y_j^2$$',
        condition: 'Rank $r$ = nonzero squares; Index $p$ = positive squares; Signature $s = 2p - r$. Positive definite iff $r = p = n$.',
        units: 'Dimensionless invariants $(r, p, s)$',
      },
    ],
    derivation: [
      'Represent any homogeneous degree-$2$ polynomial $\\sum_{i,j} a_{ij} x_i x_j$ symmetrically by setting $a_{ij} = a_{ji} = \\frac{1}{2}(\\text{coefficient of } x_i x_j)$ for $i \\neq j$, so $Q(X) = X^T A X$ with $A = A^T$.',
      'Method 1 (Orthogonal modal reduction): Since $A$ is real symmetric, construct an orthogonal matrix $P$ ($P^T = P^{-1}$) whose columns are orthonormal eigenvectors of $A$ satisfying $P^T A P = D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n)$.',
      'Substituting $X = PY$ gives $Q = (PY)^T A (PY) = Y^T (P^T A P) Y = Y^T D Y = \\sum_{i=1}^n \\lambda_i y_i^2$.',
      'Method 2 (Lagrange sum-of-squares congruent reduction): Group all terms containing $x_1$ and complete the square $a_{11}(x_1 + \\dots)^2$ (or factor $x_1 x_2 = [(x_1+x_2)^2 - (x_1-x_2)^2]/4$ if all diagonal terms vanish), reducing variable count step by step without computing eigenvalues.',
      'By Sylvester’s Law of Inertia, different nonsingular reductions may produce different coefficients, yet the counts of positive ($p$) and negative ($r - p$) squares remain invariant: $Q > 0$ for all $X \\neq 0$ iff $r = p = n$ (positive definite).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Orthogonal reduction to canonical form',
        method: 'Write symmetric matrix $A$, find eigenvalues and mutually orthogonal unit eigenvectors, assemble $P$ with $P^T P = I$, and report $X = PY$ with $Q = \\sum \\lambda_i y_i^2$.',
      },
      {
        pattern: 'Lagrange reduction for rank, index, signature, and nature',
        method: 'Complete squares sequentially on $x_1, x_2, \\dots$, rename bracketed linear combinations to $y_i$, and count nonzero ($r$) and positive ($p$) terms.',
      },
      {
        pattern: 'Classifying definiteness directly from eigenvalues or leading minors',
        method: 'Positive definite: all $\\lambda_i > 0$ (all leading principal minors $> 0$); Positive semidefinite: all $\\lambda_i \\ge 0$ with some $0$; Indefinite: mixed signs.',
      },
    ],
    workedExample: {
      title: 'Orthogonal canonical reduction and classification of a 3-variable quadratic form',
      given: [
        '$Q(x_1, x_2, x_3) = 3x_1^2 + 5x_2^2 + 3x_3^2 - 2x_1x_2 + 2x_2x_3 - 2x_1x_3$',
      ],
      steps: [
        'Halve off-diagonal coefficients to form symmetric $A = \\begin{bmatrix} 3 & -1 & -1 \\\\ -1 & 5 & 1 \\\\ -1 & 1 & 3 \\end{bmatrix}$.',
        'Solve $|A - \\lambda I| = 0$: $\\lambda^3 - 11\\lambda^2 + 36\\lambda - 36 = (\\lambda - 2)(\\lambda - 3)(\\lambda - 6) = 0$, giving $\\lambda_1 = 2, \\lambda_2 = 3, \\lambda_3 = 6$.',
        'Find and normalize eigenvectors: $u_1 = \\frac{1}{\\sqrt{2}}(1, 0, 1)^T$, $u_2 = \\frac{1}{\\sqrt{3}}(1, 1, -1)^T$, $u_3 = \\frac{1}{\\sqrt{6}}(1, -2, -1)^T$. Verify $u_i^T u_j = 0$ ($i \\neq j$).',
        'Set $X = PY$ with $P = [u_1 \\; u_2 \\; u_3]$ ($P^T P = I_3$), yielding $Q = 2y_1^2 + 3y_2^2 + 6y_3^2$. Rank $r = 3$, Index $p = 3$, Signature $s = 2(3) - 3 = 3$; all eigenvalues are strictly positive.',
      ],
      answer: 'Canonical form $Q = 2y_1^2 + 3y_2^2 + 6y_3^2$, Rank $= 3$, Index $= 3$, Signature $= 3$, Positive Definite',
    },
    commonMistakes: [
      {
        slip: 'Putting full cross-product coefficients into $A$ without dividing by $2$.',
        correction: 'Because $x_i x_j$ appears twice in $X^T A X$ ($a_{ij} x_i x_j + a_{ji} x_j x_i$), always set $a_{ij} = a_{ji} = \\frac{1}{2} c_{ij}$.',
      },
      {
        slip: 'Confusing Lagrange’s non-orthogonal $X = PY$ (which gives $\\pm 1$ squares) with orthogonal diagonalization (which preserves eigenvalues $\\lambda_i$).',
        correction: 'Check the question prompt: if it asks for an orthogonal transformation, find unit eigenvectors of $A$; if it asks only for rank/index/signature/nature, completing squares is faster.',
      },
    ],
    examAnswerSkeleton: [
      'Construct the symmetric matrix $A$ by placing squared coefficients on the diagonal and half cross-term coefficients off-diagonal.',
      'Choose orthogonal reduction (eigenvalues + normalized eigenvectors) or Lagrange square-completion as requested.',
      'Write the explicit transformation $X = PY$ and the canonical form without cross terms.',
      'State Rank $r$, Index $p$, Signature $s = 2p - r$, and definiteness nature clearly.',
    ],
    checkYourself: [
      {
        q: 'What is the nature of $Q = 4y_1^2 + 7y_2^2 + 0y_3^2$?',
        a: 'Positive semidefinite ($r = 2, p = 2, s = 2$): $Q \\ge 0$ everywhere, and $Q = 0$ along $y_1 = y_2 = 0, y_3 \\neq 0$.',
      },
      {
        q: 'If a $3 \\times 3$ quadratic form has Rank $3$ and Signature $-1$, how many positive and negative eigenvalues does it have?',
        a: '$p + q = 3$ and $p - q = -1 \\implies p = 1$ positive and $q = 2$ negative eigenvalues (indefinite).',
      },
    ],
    beyondSyllabus: {
      label: 'Hermitian and Unitary Matrices',
      summary:
        'Over $\\mathbb{C}$, the transpose $A^T$ generalizes to the conjugate transpose $A^{\\dagger} = \\overline{A}^T$. A **Hermitian matrix** satisfies $A^{\\dagger} = A$, guaranteeing purely real eigenvalues and orthogonal eigenvectors across distinct eigenvalues ($X_i^{\\dagger} X_j = 0$). A **Unitary matrix** satisfies $U^{\\dagger} U = I$ (preserving complex inner products $\\|Ux\\| = \\|x\\|$), so every eigenvalue satisfies $|\\lambda| = 1$ and every Hermitian matrix diagonalizes via $U^{\\dagger} A U = D$.',
    },
  },
  ...MATH_UNIT1_DEPTH,
  ...MATH_UNIT2_DEPTH,
  ...MATH_UNIT3_DEPTH,
  ...MATH_UNIT4_DEPTH,
};
