import { TopicDepth } from '@/types/syllabus';

export const PPS_DEPTH: Record<string, TopicDepth> = {
  'pps:0:0': {
    intuition:
      'Think of writing an algorithm like giving precise Lego assembly steps to someone who takes every sentence literally—skip one hinge instruction and the model collapses! A flowchart draws those same steps with standard shapes so teammates can trace every branch before typing C code. And explicit `(float)` casting stops integer division from silently chopping off decimals the way an uncalibrated ruler truncates half-centimeters.',
    definition:
      'An algorithm is a finite, unambiguous sequence of computational steps rendered visually via standardized flowchart geometry and implemented in C using explicit type casting and formatted I/O.',
    keyResults: [
      {
        formula: '$\\text{Area}_{\\text{triangle}} = \\frac{(\\text{float})(b \\times h)}{2.0f}, \\quad \\text{Area}_{\\text{circle}} = \\pi r^2$',
        condition: 'Explicit cast promotes integer product before division so fractional `.5` is preserved',
        units: 'sq. units',
      },
      {
        formula: '$\\text{int} / \\text{int} \\implies \\text{truncated toward zero (e.g., } 7 / 2 = 3\\text{)}$',
        condition: 'Default C integer arithmetic rule unless at least one operand is floating-point',
      },
    ],
    derivation: [
      'Draw ANSI flowchart sequentially: Oval (`Start`) -> Parallelogram (`Input b, h, r`) -> Rectangle (`areaT = (float)(b * h) / 2.0f`) -> Parallelogram (`Print`) -> Oval (`Stop`).',
      'Pass variable memory addresses (`&b`, `&h`) into `scanf("%d %d", &b, &h)` so input bytes write directly to caller storage.',
      'Promote `(float)` prior to `/` so compiler emits floating-point division rather than integer quotient truncation.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing integer truncation vs explicit type casting',
        method: 'Evaluate innermost parentheses first; check operand types around `/` (`int/int` drops remainder, `float/int` keeps decimals).',
      },
      {
        pattern: 'Drawing ANSI-standard flowchart for multi-shape area selection',
        method: 'Pair ovals (Start/Stop), parallelograms (Read/Display), rectangles (Compute), and diamonds (`choice == 1?`).',
      },
      {
        pattern: 'Detecting common `scanf` runtime crashes',
        method: 'Audit every `scanf` format specifier (`%d`, `%f`) against matching `&variable` address operators.',
      },
    ],
    workedExample: {
      title: 'Triangle & Circle Area Trace with Odd Base/Height',
      given: [
        'Integer inputs $b = 9$, $h = 5$, floating radius $r = 3.0$',
        'Use $\\pi \\approx 3.14159$',
      ],
      steps: [
        'Compute `int` mistake first to verify hazard: `(9 * 5) / 2` yields `45 / 2 = 22` (lost `0.5`!).',
        'Apply explicit cast cleanly: `(float)(9 * 5) / 2.0f = 45.0f / 2.0f = 22.50f`.',
        'Compute circle area: `3.14159f * 3.0f * 3.0f = 28.27431f`, printed with `%.2f` as `28.27`.',
      ],
      answer: '$\\boxed{\\text{Triangle Area} = 22.50\\text{ sq. units}, \\quad \\text{Circle Area} = 28.27\\text{ sq. units}}$',
    },
    commonMistakes: [
      {
        slip: 'Writing `(float)(b * h / 2)` expecting decimal accuracy.',
        correction: 'C evaluates `b * h / 2` in `int` FIRST (`45 / 2 = 22`), then converts `22` to `22.0f` too late! Always cast an operand *before* dividing: `(float)(b * h) / 2.0f`.',
      },
      {
        slip: 'Using non-standard `void main()` and forgetting `&` inside `scanf("%d", n)`.',
        correction: 'Use ISO C `int main(void)` returning `0`, and pass `&n` to `scanf`.',
      },
    ],
    examAnswerSkeleton: [
      'List all 4 core flowchart symbols (Oval, Parallelogram, Rectangle, Diamond) and draw the Start-to-Stop diagram.',
      'Explain integer truncation hazard and demonstrate `(float)` casting.',
      'Write clean ISO C source code (`#include <stdio.h>`, `int main(void)`, `scanf`/`printf` with `%.2f`).',
      'Provide a sample test run showing exact inputs and formatted 2-decimal outputs.',
    ],
    checkYourself: [
      {
        q: 'What does `printf("%.2f", (float)11 / 4);` print?',
        a: '`2.75`, because casting `11` to `float` converts `4` implicitly to `4.0f` before division.',
      },
      {
        q: 'Why can `scanf("%f", &r);` fail silently if `%lf` is omitted for a `double r`?',
        a: '`scanf` expects `%f` for `float*` and `%lf` strictly for `double*`; mismatching sizes corrupts memory bytes.',
      },
    ],
  },

  'pps:0:1': {
    intuition:
      'Think of `if-else` like checking ticket prices on a continuous scale ("under 12 half price, 12 to 60 standard, over 60 senior"), whereas `switch-case` works like a multi-button elevator jumping directly to Floor 9! Because `switch` can only match exact discrete constants (`marks / 10`), missing a single `break` makes the elevator drop straight through every floor below it—called fall-through.',
    definition:
      'Decision control directs execution along mutually exclusive paths using conditional boolean ranges (`if-else` ladder) or constant integer/character jump targets (`switch-case`).',
    keyResults: [
      {
        formula: '$\\text{Bucket Mapping: } \\text{switch}(\\text{marks} / 10) \\implies \\text{case } 10, 9: \\text{O}; \\; \\text{case } 8: \\text{A}; \\; \\dots$',
        condition: 'Valid strictly after validating $0 \\le \\text{marks} \\le 100$ first',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping continuous 0–100 marks cleanly into `switch-case`',
        method: 'Guard `marks < 0 || marks > 100` first, then dispatch on integer quotient `marks / 10` sharing `case 10:` and `case 9:` fallthrough.',
      },
      {
        pattern: 'Tracing missing `break` fall-through bugs',
        method: 'Start executing at the first matching `case` and step sequentially through subsequent cases until hitting `break` or `}`.',
      },
      {
        pattern: 'Comparing `if-else` range flexibility vs `switch` constant clarity',
        method: 'Use `if-else` for floating/compound conditions (`a > 0 && b < 5`) and `switch` for clean menu/bucket integers.',
      },
    ],
    workedExample: {
      title: 'Switch-Case Grade Trace for Marks = 84 vs Boundary 100',
      given: [
        'Student score `marks = 84` ($0 \\le \\text{marks} \\le 100$)',
        'Bucketing rule: `marks / 10` (`9–10 -> O`, `8 -> A`, `7 -> B`, `<7 -> P/F`)',
      ],
      steps: [
        'Range validation check: `84 >= 0 && 84 <= 100` passes cleanly.',
        'Evaluate switch selector: `84 / 10 = 8` (integer division truncates `8.4 -> 8`).',
        'Jump straight to `case 8:`, assign `grade = \'A\'`, hit `break;` and exit `switch`.',
        'Check boundary `marks = 100`: `100 / 10 = 10`, matches stacked `case 10: case 9:` intentionally falling into `grade = \'O\'` then hitting `break;`.',
      ],
      answer: '$\\boxed{\\text{marks}=84 \\to \\text{bucket } 8 \\to \\text{Grade A}; \\quad \\text{marks}=100 \\to \\text{bucket } 10 \\to \\text{Grade O}}$',
    },
    commonMistakes: [
      {
        slip: 'Attempting `case (marks >= 90):` or switching on a `float` score inside `switch`.',
        correction: 'C `switch` labels require compile-time integer/char constants; divide by `10` first or use `if-else` for non-constant ranges.',
      },
      {
        slip: 'Omitting `break;` at the end of `case` blocks unintentionally.',
        correction: 'Always end each distinct case with `break;` unless deliberately stacking aliases like `case 10: case 9:`.',
      },
    ],
    examAnswerSkeleton: [
      'Explain `if-else` ladder sequential evaluation vs `switch-case` constant jump dispatch.',
      'Validate input bounds (`0..100`) before bucketing `marks / 10`.',
      'Write complete C code showing `break` and `default` safeguards.',
      'Dry-run at boundary inputs (`-5`, `84`, `100`) demonstrating branch execution.',
    ],
    checkYourself: [
      {
        q: 'What happens if you pass `marks = 95` with no `break;` inside `case 9:`?',
        a: 'Execution matches `case 9:` and falls straight down into `case 8:` (and lower) overwriting Grade O with a lower grade!',
      },
      {
        q: 'Can `switch-case` evaluate inequalities like `x > 50` natively in ISO C?',
        a: 'No—ISO C requires integer/character constant expressions inside `case` labels.',
      },
    ],
  },

  'pps:0:2': {
    intuition:
      'Testing if $N = 10{,}001$ is prime by checking every number up to $10{,}000$ is like searching a symmetrical pair of socks twice—if a factor exists above $\\sqrt{N}$, its smaller partner MUST sit at or below $\\sqrt{N}$! Stopping your loop at $d \\le \\sqrt{N}$ cuts search checks dramatically, while Fibonacci iteration slides two variables forward without repeating exponential calls.',
    definition:
      'Iteration repeats loop invariants via entry-controlled (`for`, `while`) or exit-controlled (`do-while`) constructs, solving primality in $O(\\sqrt{N})$ per candidate and Fibonacci sequences in $O(N)$ linear time.',
    keyResults: [
      {
        formula: '$\\text{Prime Trial Divisor Bound: } 2 \\le d \\le \\lfloor \\sqrt{n} \\rfloor \\quad (d \\times d \\le n)$',
        condition: 'Exact integer check $d \\times d \\le n$ avoids floating-point rounding bugs; $n \\le 1$ is never prime',
      },
      {
        formula: '$F_k = F_{k-1} + F_{k-2}, \\quad T(N) = O(N), \\quad S(N) = O(1)$',
        condition: 'Iterative two-variable swap computes Fibonacci without recursion stack overhead',
      },
    ],
    derivation: [
      'Suppose $n = a \\times b$ is composite with $1 < a \\le b < n$.',
      'If $a > \\sqrt{n}$, then multiplying $a \\le b$ yields $a \\cdot b \\ge a^2 > n$, contradiction.',
      'Hence at least one nontrivial divisor always satisfies $2 \\le a \\le \\lfloor \\sqrt{n} \\rfloor$; stopping at $d \\cdot d \\le n$ guarantees correctness in $O(\\sqrt{n})$ checks.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Printing all primes up to $N$ via nested loops',
        method: 'Outer loop walks `num = 2..N`; inner loop resets `isPrime = 1` and breaks immediately when `num % d == 0` for `d * d <= num`.',
      },
      {
        pattern: 'Generating $N$ Fibonacci terms iteratively',
        method: 'Track `long long a = 0, b = 1;`, print `a`, compute `next = a + b`, and shift `a = b; b = next;`.',
      },
    ],
    workedExample: {
      title: 'Primes up to $N = 20$ and First $7$ Fibonacci Numbers Trace',
      given: [
        'Prime upper limit $N = 20$',
        'Fibonacci term count $K = 7$ starting from $0, 1$',
      ],
      steps: [
        'Primes up to $20$: test `2, 3` (no `d*d <= num` breaks), `4` (`2|4`), `5` (prime, checked up to `2`), `7, 11, 13, 17, 19` (note for `19`, only `d = 2, 3, 4` run because `5*5 = 25 > 19`). Total 8 primes: `2, 3, 5, 7, 11, 13, 17, 19`.',
        'Fibonacci (`0, 1`): step 1 prints `0`; step 2 prints `1`; step 3 computes `0+1=1`; step 4 `1+1=2`; step 5 `1+2=3`; step 6 `2+3=5`; step 7 `3+5=8`.',
      ],
      answer: '$\\boxed{\\text{Primes} \\le 20: \\{2,3,5,7,11,13,17,19\\}; \\quad \\text{First 7 Fibonacci: } 0, 1, 1, 2, 3, 5, 8}$',
    },
    commonMistakes: [
      {
        slip: 'Declaring `isPrime = 1` once *before* the outer `for (num = 2; num <= N; num++)` loop.',
        correction: 'Always reset `isPrime = 1` inside the outer loop at the start of every new candidate `num`.',
      },
      {
        slip: 'Counting `1` as a prime number or stopping loop too early (`d < num / 2` misses `4`!).',
        correction: 'Start prime check at `num >= 2` and loop strictly while `d * d <= num`.',
      },
    ],
    examAnswerSkeleton: [
      'State `while`, `for`, and `do-while` differences briefly.',
      'Explain why testing divisors up to `d * d <= n` is mathematically complete and faster.',
      'Write clean nested prime loop + linear Fibonacci swap loop.',
      'Show sample dry-run output for $N = 20$ primes and $7$ Fibonacci terms.',
    ],
    checkYourself: [
      {
        q: 'How many loop iterations run inside `for (d = 2; d * d <= 97; d++)` if `97` is prime?',
        a: '`d` runs from `2` through `9` ($9^2=81 \\le 97$, while $10^2=100 > 97$), i.e., just $8$ checks instead of $95$!',
      },
      {
        q: 'Why can `int` overflow quickly in Fibonacci?',
        a: '32-bit signed `int` caps around $2.14 \\times 10^9$ (failing at $F_{47}$); use `unsigned long long` for larger terms.',
      },
    ],
  },

  'pps:1:0': {
    intuition:
      'A 1-D array acts like a row of post-office lockers bolted side-by-side in consecutive memory bytes: knowing the first locker’s address lets C jump instantly to locker `i` in $O(1)$ math! To find the maximum, minimum, and average via linear search, think of holding the current champion card in your hand as you glance left-to-right across every locker once.',
    definition:
      'A 1-D array is a contiguous homogeneous block of indexed memory cells ($0$ to $n-1$) scanned in $O(n)$ linear time to track running extrema and aggregate sums.',
    keyResults: [
      {
        formula: '$\\text{Addr}(A[i]) = \\text{Base} + i \\times \\text{sizeof}(T), \\quad \\bar{x} = \\frac{1}{n}\\sum_{i=0}^{n-1} A[i]$',
        condition: 'Valid indices satisfy $0 \\le i < n$; cast sum to `double`/`float` before dividing by `n`',
        units: 'bytes (for addresses)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Single-pass max, min, and mean extraction',
        method: 'Seed `maxVal = minVal = a[0]`, initialize `sum = a[0]`, loop `i = 1..n-1` updating both bounds and `sum`, then return `(double)sum / n`.',
      },
      {
        pattern: 'Computing raw memory byte address from base',
        method: 'Multiply zero-based index $i$ by `sizeof(type)` and add to base byte address.',
      },
    ],
    workedExample: {
      title: 'Single-Pass Max, Min & Average on 5 Negative/Mixed Scores',
      given: [
        'Array $A = [-12, 7, 0, -3, 18]$ ($n = 5$)',
      ],
      steps: [
        'Initialize `maxVal = -12`, `minVal = -12`, `sum = -12` (never seed `maxVal = 0`, which breaks for all-negative arrays!).',
        'Process index `1` (`7`): `7 > -12` -> `maxVal = 7`; `sum = -5`.',
        'Process index `2` (`0`): bounds unchanged; `sum = -5`. Index `3` (`-3`): `sum = -8`. Index `4` (`18`): `18 > 7` -> `maxVal = 18`; `sum = 10`.',
        'Divide using floating-point cast: `avg = (double)10 / 5 = 2.00`.',
      ],
      answer: '$\\boxed{\\max = 18, \\; \\min = -12, \\; \\text{Average} = 2.00}$',
    },
    commonMistakes: [
      {
        slip: 'Seeding `max = 0` instead of `a[0]` on an all-negative array like `[-9, -4, -15]`.',
        correction: 'Seeding `max = 0` returns wrong `0` (`0` is not even in the array!); always initialize `max = min = a[0]`.',
      },
      {
        slip: 'Looping `for (i = 0; i <= n; i++)`, causing out-of-bounds undefined behavior at `a[n]`.',
        correction: 'Valid indices stop strictly at `i < n`.',
      },
    ],
    examAnswerSkeleton: [
      'Define 1-D array contiguous layout and address formula `Base + i * sizeof(T)`.',
      'Explain initializing `max = min = a[0]` before scanning indices `1..n-1`.',
      'Provide clean C code with `n > 0` check and floating average cast.',
      'Show a mixed-sign dry run table.',
    ],
    checkYourself: [
      {
        q: 'If `int a[6]` starts at address `1000` with `sizeof(int) = 4`, where is `a[4]`?',
        a: '$1000 + 4 \\times 4 = 1016$.',
      },
      {
        q: 'What is the time complexity of finding both minimum and maximum in an unsorted array?',
        a: '$O(n)$ time and $O(1)$ auxiliary space.',
      },
    ],
  },

  'pps:1:1': {
    intuition:
      'Think of multiplying two spreadsheets $A$ and $B$: cell `(i, j)` of the result multiplies Row `i` of $A$ element-by-element against Column `j` of $B$, like computing total invoice cost across prices and quantities! Notice that if Matrix $A$ has $3$ columns, Matrix $B$ MUST have $3$ rows—otherwise items have no matching pair. Transpose simply flips rows into columns across the main diagonal.',
    definition:
      'Matrix multiplication maps compatible $(m \\times n)$ and $(n \\times p)$ 2-D arrays to an $(m \\times p)$ product via three nested loops, while transpose reflects elements across $i \\leftrightarrow j$.',
    keyResults: [
      {
        formula: '$C[i][j] = \\sum_{k=0}^{n-1} A[i][k]\\, B[k][j] \\quad (\\text{requires } \\text{cols}_A = \\text{rows}_B = n)$',
        condition: 'Product dimensions are $(m \\times p)$; initializes $C[i][j] = 0$ prior to $k$-loop',
      },
      {
        formula: '$T[j][i] = A[i][j], \\quad \\text{Row-Major Addr}(A[i][j]) = \\text{Base} + (i \\cdot \\text{cols} + j) \\cdot \\text{sizeof}(T)$',
        condition: 'C stores 2-D arrays contiguously row by row',
      },
    ],
    derivation: [
      'Check dimension guard `c1 != r2`; abort cleanly with message if incompatible.',
      'Loop `i` over rows of `A` (`0..r1-1`) and `j` over columns of `B` (`0..c2-1`).',
      'Reset accumulator `C[i][j] = 0` inside `(i, j)`, then accumulate `C[i][j] += A[i][k] * B[k][j]` for `k = 0..c1-1`.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Matrix multiply trace with non-square compatible shapes',
        method: 'Verify inner dimensions match (`r1 x c1` times `c1 x c2`), zero `C[i][j]`, and compute dot products.',
      },
      {
        pattern: 'Rectangular transpose $T[c][r]$ without overwriting input',
        method: 'Allocate separate $c \\times r$ destination matrix (in-place diagonal swap only works on square matrices!).',
      },
    ],
    workedExample: {
      title: 'Multiplying $(2 \\times 3)$ and $(3 \\times 2)$ Matrices & Transpose',
      given: [
        '$A = \\begin{bmatrix} 1 & 2 & 0 \\\\ 3 & -1 & 4 \\end{bmatrix}$, $B = \\begin{bmatrix} 2 & 1 \\\\ 0 & 5 \\\\ -2 & 3 \\end{bmatrix}$',
      ],
      steps: [
        'Check inner dimensions: $A$ is $2 \\times 3$, $B$ is $3 \\times 2$ -> valid! Result $C$ is $2 \\times 2$.',
        '$C[0][0] = 1(2) + 2(0) + 0(-2) = 2$; $C[0][1] = 1(1) + 2(5) + 0(3) = 11$.',
        '$C[1][0] = 3(2) + (-1)(0) + 4(-2) = 6 - 8 = -2$; $C[1][1] = 3(1) + (-1)(5) + 4(3) = 3 - 5 + 12 = 10$.',
        'Transpose $A^T$ ($3 \\times 2$): rows become columns -> $[[1,3], [2,-1], [0,4]]$.',
      ],
      answer: '$\\boxed{C = \\begin{bmatrix} 2 & 11 \\\\ -2 & 10 \\end{bmatrix}, \\quad A^T = \\begin{bmatrix} 1 & 3 \\\\ 2 & -1 \\\\ 0 & 4 \\end{bmatrix}}$',
    },
    commonMistakes: [
      {
        slip: 'Forgetting `C[i][j] = 0` before accumulating `C[i][j] += ...`.',
        correction: 'Uninitialized stack arrays hold garbage values that corrupt sums—always zero `C[i][j]` first.',
      },
      {
        slip: 'Writing `A[i][j] * B[i][j]` (elementwise Hadamard product) instead of `A[i][k] * B[k][j]`.',
        correction: 'Matrix multiplication sums across shared inner index `k`: row of `A` times column of `B`.',
      },
    ],
    examAnswerSkeleton: [
      'State compatibility rule `c1 == r2` and resulting dimensions `r1 x c2`.',
      'Write the 3 nested loop structure for multiplication and separate $T[j][i] = A[i][j]$ loop for transpose.',
      'Mention row-major memory formula.',
      'Show one complete $2 \\times 3$ by $3 \\times 2$ trace.',
    ],
    checkYourself: [
      {
        q: 'Why does in-place swapping `swap(A[i][j], A[j][i])` fail for a $2 \\times 3$ matrix?',
        a: 'Because `A[2][0]` is outside a $2$-row matrix! Non-square transposes require a separate $3 \\times 2$ array.',
      },
      {
        q: 'What happens if `cols_A != rows_B`?',
        a: 'Row vector length inside `A` fails to match column height inside `B`, leaving matrix multiplication undefined.',
      },
    ],
  },

  'pps:1:2': {
    intuition:
      'Think of a C string as train cars ending with a red caboose carrying a zero byte (`\'\\0\'`). Counting characters or vowels means walking from car zero until you spot that caboose, while reversing places one finger (`left`) at the start and a second finger (`right`) just before the caboose, swapping letters inward until your fingers meet in the middle!',
    definition:
      'In C, strings are null-terminated (`\'\\0\'`) character arrays traversable either by index offsets (`s[i]`) or pointer arithmetic (`*(p + i)`), enabling in-place two-pointer reversal and character classification.',
    keyResults: [
      {
        formula: '$p + 1 \\implies \\text{Base} + 1 \\times \\text{sizeof}(\\text{char}), \\quad s[\\text{len}] = \\text{\'\\textbackslash 0\'}$',
        condition: 'Must read safely with `fgets(s, sizeof s, stdin)` and strip trailing `\\n`',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Two-pointer in-place reversal (supporting BOTH `s[i]` index and `*p` pointer syntax)',
        method: 'Find length `len` up to `\'\\0\'`; set `l = s, r = s + len - 1` (or indices `0` and `len - 1`); swap `*l` with `*r` while `l < r`.',
      },
      {
        pattern: 'Counting vowels vs consonants without counting spaces/digits',
        method: 'Normalize letter to lowercase (`tolower((unsigned char)c)`), verify `isalpha((unsigned char)c)` first, then classify `a, e, i, o, u` vs consonant!',
      },
    ],
    workedExample: {
      title: 'Tracing `"Code 101"` Vowel/Consonant Count & In-Place Reversal',
      given: [
        'Input string `"Code"` (followed by null terminator `\'\\0\'` at index 4)',
      ],
      steps: [
        'Length calculation: indices `0(\'C\'), 1(\'o\'), 2(\'d\'), 3(\'e\')`, hits `\'\\0\'` at `4` -> `len = 4`.',
        'Vowel/consonant pass (letters only): `\'C\'` -> consonant (1), `\'o\'` -> vowel (1), `\'d\'` -> consonant (2), `\'e\'` -> vowel (2). Vowels = 2, Consonants = 2.',
        'Reversal pass: `l = 0, r = 3`: swap `\'C\'` & `\'e\'` -> `"eodC"`; advance `l = 1, r = 2`: swap `\'o\'` & `\'d\'` -> `"edoC"`; next `l = 2, r = 1` (`l >= r`), stop!',
      ],
      answer: '$\\boxed{\\text{Reversed: } \\text{"edoC"}, \\quad \\text{Vowels}=2, \\; \\text{Consonants}=2}$',
    },
    commonMistakes: [
      {
        slip: 'Counting spaces, punctuation, or digits inside the `else` branch as "consonants"!',
        correction: 'Always wrap checks inside `if (isalpha((unsigned char)c))` so non-letters are ignored cleanly.',
      },
      {
        slip: 'Using unsafe `gets(str)` (removed in C11) instead of bounded `fgets`, or failing to keep `\'\\0\'` untouched at the end during reversal.',
        correction: 'Reverse strictly indices `0..len-1` so `\'\\0\'` stays at `len`.',
      },
    ],
    examAnswerSkeleton: [
      'Define C strings and null sentinel `\'\\0\'`.',
      'Show both index (`s[l]`, `s[r]`) and pointer (`*l`, `*r`) traversal cleanly (noting both ways match syllabus wording).',
      'Check `isalpha` before branching vowels vs consonants.',
      'Dry-run step-by-step swaps on a 4–6 character example.',
    ],
    checkYourself: [
      {
        q: 'How many bytes does `char s[] = "AI";` occupy in memory?',
        a: '`3` bytes: `\'A\'`, `\'I\'`, and the hidden null byte `\'\\0\'`.',
      },
      {
        q: 'Why must `fgets` output often strip a trailing `\\n` before measuring string length?',
        a: '`fgets` keeps the Enter newline inside the buffer if space permits, inflating `len` by 1 unless replaced with `\'\\0\'`.',
      },
    ],
  },

  'pps:2:0': {
    intuition:
      'Think of recursion like nested Russian dolls: opening each doll reveals a smaller identical doll until you hit the smallest solid core—the base case! Without that solid core, opening continues forever until the CPU call stack overflows. Iteration achieves the exact same result using one flat loop and zero extra stack frames.',
    definition:
      'Recursion solves a problem by reducing it toward a terminating base case via self-calls pushed onto the call stack, whereas iteration repeats instructions in $O(1)$ stack space.',
    keyResults: [
      {
        formula: '$n! = n \\cdot (n-1)! \\; (0! = 1), \\quad \\gcd(a, b) = \\gcd(b, a \\bmod b) \\; (\\gcd(a, 0) = a)$',
        condition: 'Valid for non-negative integers; Euclidean GCD runs in $O(\\log(\\min(a,b)))$ steps',
      },
    ],
    derivation: [
      'Check base guard first (`if (n <= 1) return 1;` for factorial, `if (b == 0) return a;` for GCD).',
      'Push active call frames onto stack until reaching base case.',
      'Unwind frames upward: multiply returning values in factorial, or pass unchanged base remainder in tail-position Euclid GCD.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing recursive call stack frames and unwind values',
        method: 'List each stacked call `f(k)` downward until base case, then substitute results upward.',
      },
      {
        pattern: 'Comparing recursive vs iterative time & stack memory',
        method: 'Contrast $O(n)$ stack frames vs $O(1)$ iterative variables (`fact` loop / `while (b != 0)` GCD).',
      },
    ],
    workedExample: {
      title: 'Recursive Euclid GCD Trace for $(84, 30)$ & Factorial $5!$',
      given: [
        'Compute $\\gcd(84, 30)$ and $5!$',
      ],
      steps: [
        'Call 1: `gcd(84, 30)` -> `84 % 30 = 24` -> calls `gcd(30, 24)`.',
        'Call 2: `gcd(30, 24)` -> `30 % 24 = 6` -> calls `gcd(24, 6)`.',
        'Call 3: `gcd(24, 6)` -> `24 % 6 = 0` -> calls `gcd(6, 0)`.',
        'Base case hit (`b == 0`) -> returns `6` cleanly up all frames.',
        'Factorial $5!$: $5 \\times 4 \\times 3 \\times 2 \\times 1 = 120$.',
      ],
      answer: '$\\boxed{\\gcd(84, 30) = 6, \\quad 5! = 120}$',
    },
    commonMistakes: [
      {
        slip: 'Omitting base case or writing `if (n == 0)` with negative user input `n = -3`.',
        correction: 'Guard negative inputs (`if (n < 0)`) before recursing and check `n <= 1`.',
      },
      {
        slip: 'Using naive binary recursion for Fibonacci (`fib(n-1) + fib(n-2)`) and calling it fast.',
        correction: 'Binary Fibonacci recomputes subtrees exponentially in $O(2^n)$; iterative loop or memoization runs in $O(n)$.',
      },
    ],
    examAnswerSkeleton: [
      'Define recursion (base case + recursive reduction) and contrast stack usage against iteration.',
      'Write both recursive and iterative versions of Factorial and Euclid GCD.',
      'Provide a 4-row comparison table (memory, speed, clarity, termination risk).',
      'Trace call frames for one small example.',
    ],
    checkYourself: [
      {
        q: 'Does Euclid’s `gcd(30, 84)` work even if the first argument is smaller than the second?',
        a: 'Yes! Because `30 % 84 == 30`, the very first step swaps them cleanly into `gcd(84, 30)`.',
      },
      {
        q: 'What runtime error triggers when a recursive function forgets its base case?',
        a: 'Stack Overflow (segmentation fault) once call frames exhaust stack memory.',
      },
    ],
  },

  'pps:2:1': {
    intuition:
      'Sending arguments by **value** is like mailing a photocopy of your worksheet—your friend can scribble over their photocopy all afternoon, yet your original desk sheet stays untouched. Sending by **reference** (address pointer) hands over your actual GPS locker number so changes made inside the helper function edit the caller’s real variables permanently.',
    definition:
      'Call by value passes independent copies of caller variables to the callee frame, whereas call by reference passes memory pointers (`&x`) enabling direct dereferenced (`*p`) mutations of caller state.',
    keyResults: [
      {
        formula: '$\\text{Swap by Ptr: } t = *a;\\; *a = *b;\\; *b = t; \\quad (\\text{Array decays to } \\&arr[0])$',
        condition: 'Verify pointers are non-NULL (`a != NULL && b != NULL`) and valid targets',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing variable states before/inside/after swap by value vs pointers',
        method: 'Maintain two columns (`main` stack addresses vs helper parameters); mutate copies vs dereferenced addresses.',
      },
      {
        pattern: 'In-place scaling of array elements via decayed pointer parameter',
        method: 'Pass `(int arr[], int n)` (equivalent to `(int *arr, int n)`) so writes `arr[i] *= 2` directly update caller’s buffer.',
      },
    ],
    workedExample: {
      title: 'Tracing `x = 14, y = 29` Across Value Swap vs Pointer Swap',
      given: [
        'Caller `main` initializes `x = 14` (at address `0x100`) and `y = 29` (at `0x104`).',
      ],
      steps: [
        'Call `swapByValue(x, y)`: stack allocates fresh copies `a = 14`, `b = 29`. Swapping `a` and `b` sets `a = 29, b = 14`, which vanish on return; `x` remains `14`, `y` remains `29`.',
        'Call `swapByRef(&x, &y)`: passes pointers `pa = 0x100`, `pb = 0x104`. Reading `*pa` updates memory at `0x100` directly to `29` and `*pb` updates `0x104` to `14`.',
      ],
      answer: '$\\boxed{\\text{After Value Call: } (14, 29); \\quad \\text{After Reference Call: } (29, 14)}$',
    },
    commonMistakes: [
      {
        slip: 'Swapping the *pointer variables* (`int *t = a; a = b; b = t;`) inside `swapByRef` instead of `*a` and `*b`!',
        correction: 'Swapping local pointers changes only local pointer copies; always dereference (`*a`, `*b`) to swap caller values.',
      },
      {
        slip: 'Passing `&arr` or using `sizeof(arr)` inside a helper function expecting array byte size.',
        correction: 'An array parameter decays to a pointer (`sizeof(ptr)` = 4 or 8 bytes), so always pass length `n` explicitly.',
      },
    ],
    examAnswerSkeleton: [
      'Define Call by Value vs Call by Reference with memory/address diagrams.',
      'Write both C swap functions cleanly side-by-side (`int main(void)` + driver).',
      'Explain why C arrays naturally update in-place via pointer decay.',
      'Compare modification ability, memory overhead, and safety.',
    ],
    checkYourself: [
      {
        q: 'Why can `scanf` modify `n` in `main()` without returning `n` directly?',
        a: 'Because you pass `&n` (call by reference via address pointer), letting `scanf` write straight into `n`.',
      },
      {
        q: 'What does `const int *arr` guarantee when passed to an array print helper?',
        a: 'The helper can read elements fast via pointer address without accidentally altering caller data.',
      },
    ],
  },

  'pps:3:0': {
    intuition:
      'Think of a `struct` as an apartment with three separate bedrooms (`id`, `name`, `salary`) where every occupant stays safe simultaneously, whereas a `union` is a single Murphy-bed studio sharing one floor space—only whichever tenant checked in most recently remains valid! That explains why a `struct` occupies at least the sum of members (plus alignment padding) while a `union` fits the largest single member.',
    definition:
      'A `struct` aggregates heterogeneous members at distinct sequential aligned offsets, whereas a `union` overlays all members at identical base offset zero so memory footprint equals the largest aligned member.',
    keyResults: [
      {
        formula: '$\\text{sizeof(struct)} \\ge \\sum \\text{sizeof}(m_i), \\quad \\text{sizeof(union)} = \\max_i \\text{sizeof}(m_i)$',
        condition: 'Compiler inserts alignment padding bytes rounded to largest member alignment',
        units: 'bytes',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Calculating `sizeof(struct)` with byte alignment padding',
        method: 'Align each field offset to a multiple of its own size (e.g., 4-byte `int` at offset 0, 4, 8...), and round total size to max member alignment.',
      },
      {
        pattern: 'Payroll struct array vs memory-saving tagged union',
        method: 'Store Employee ID, name, basic, HRA, DA inside `struct Employee`, and demonstrate union sharing when storing one active payment identifier at a time.',
      },
    ],
    workedExample: {
      title: 'Computing Payroll Gross Pay & Struct vs Union Footprint',
      given: [
        'Struct `{ int id; double pay; char code; }` on 64-bit platform (`int=4, double=8, char=1`)',
        'Employee basic pay $= 30{,}000$, HRA $= 20\\%$, DA $= 15\\%$',
      ],
      steps: [
        'Struct layout: `id` at bytes `0..3`, insert `4` padding bytes so `double pay` aligns on 8-byte boundary at `8..15`, `code` at `16`, pad `7` trailing bytes to multiple of `8` -> total `24 bytes` (`>= 4+8+1 = 13`).',
        'Union `{ int id; double pay; char code; }` overlays all at `0` -> largest member `double` = `8 bytes`!',
        'Payroll calculation: `gross = 30000 + 0.20 * 30000 + 0.15 * 30000 = 30000 + 6000 + 4500 = 40500`.',
      ],
      answer: '$\\boxed{\\text{sizeof(struct)} = 24\\text{ B}, \\; \\text{sizeof(union)} = 8\\text{ B}; \\quad \\text{Gross Pay} = 40{,}500}$',
    },
    commonMistakes: [
      {
        slip: 'Adding member sizes naively (`4 + 8 + 1 = 13` bytes) ignoring struct alignment padding.',
        correction: 'Always report `sizeof(...)` explicitly (using `%zu`) rather than guessing packed byte totals.',
      },
      {
        slip: 'Reading two different fields out of a `union` at once expecting both values intact.',
        correction: 'Writing a second member overwrites the shared bytes of the previous member inside a `union`.',
      },
    ],
    examAnswerSkeleton: [
      'Define `struct` vs `union` syntax and contrast separate vs shared memory layout.',
      'Draw the byte-offset diagram for a 3-field `struct` vs `union`.',
      'Write a clean `struct Employee` payroll snippet computing gross salary.',
      'Include a 4-point comparison table (memory, simultaneous access, initialization, use-case).',
    ],
    checkYourself: [
      {
        q: 'Reordering `{ char code; double pay; int id; }` vs `{ double pay; int id; char code; }`: can field order shrink struct size?',
        a: 'Yes! Grouping largest types first (`double`, `int`, `char`) reduces internal padding from 24 down to 16 bytes!',
      },
      {
        q: 'What format specifier cleanly prints `sizeof(...)` in ISO C?',
        a: '`%zu` (`size_t` unsigned decimal specifier).',
      },
    ],
  },

  'pps:3:1': {
    intuition:
      'Closing an ordinary program wipes RAM completely clean like erasing a classroom whiteboard when class ends. File handling opens a permanent filing cabinet (`FILE *fp`) using `fopen`, reads or writes records with `fscanf` / `fprintf` / `fgets`, and safely locks the cabinet via `fclose(fp)` so buffered bytes actually flush onto disk.',
    definition:
      'Standard C file handling manages persistent byte/text streams through `FILE*` pointers across explicit `fopen`, I/O transfer (`fprintf`, `fscanf`, `fgets`), `strstr` keyword matching, and `fclose` steps.',
    keyResults: [
      {
        formula: '$\\text{fopen}(name, \\text{"r"}|\\text{"w"}|\\text{"a"}) \\neq \\text{NULL} \\implies \\text{read/write} \\to \\text{fclose}(fp)$',
        condition: '"w" truncates/overwrites existing file; "a" appends safely; "r" fails with NULL if missing',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Write-then-search student records text pipeline',
        method: 'Open `"w"` to write formatted records (`roll name marks`), `fclose`, reopen `"r"`, read lines with `fgets`, and match keywords via `strstr(line, key) != NULL`.',
      },
      {
        pattern: 'Avoiding classic `while (!feof(fp))` double-last-line bug',
        method: 'Loop strictly on input read return status: `while (fgets(buf, sizeof buf, fp) != NULL)` or `fscanf(...) == 3`.',
      },
    ],
    workedExample: {
      title: 'Tracing `while (fscanf(...) == 3)` vs File Mode Semantics',
      given: [
        'Records stored in `students.txt`: `"101 Asha 88.5"` and `"102 Ravi 91.0"`',
        'Search keyword: `"Ravi"`',
      ],
      steps: [
        'Open `"w"` creates `students.txt`, prints both records cleanly, and `fclose(fp)` flushes OS buffers.',
        'Reopen `"r"`; verify `if (!fp)` check passes.',
        'Loop `while (fgets(line, sizeof line, fp) != NULL)`: line 1 (`"101 Asha 88.5"`) -> `strstr(line, "Ravi") == NULL`; line 2 -> non-NULL pointer match, prints matched record! Line 3 returns `NULL` -> loop stops cleanly with zero duplicate print.',
      ],
      answer: '$\\boxed{\\text{Keyword search cleanly prints 1 matching record ("102 Ravi 91.0") with 0 duplicate EOF reads}}$',
    },
    commonMistakes: [
      {
        slip: 'Writing `while (!feof(fp))` before reading, causing the last student record to print twice!',
        correction: 'Use `while (fgets(...) != NULL)` directly—`feof()` only activates *after* a failed read attempt.',
      },
      {
        slip: 'Opening `"w"` when intending to add a new student, wiping the whole existing file!',
        correction: 'Use `"a"` (append) to preserve prior records, `"w"` only to create/overwrite fresh.',
      },
    ],
    examAnswerSkeleton: [
      'State `FILE*` pointer role and explain `"r"`, `"w"`, `"a"`, `"r+"` modes.',
      'Explain mandatory `if (fp == NULL)` guard and `fclose(fp)` buffer flushing.',
      'Write clean C program writing student records and searching via `fgets` + `strstr`.',
      'Highlight avoiding `while (!feof(fp))`.',
    ],
    checkYourself: [
      {
        q: 'What does `fopen("missing.txt", "r")` return if `missing.txt` does not exist?',
        a: '`NULL`, without creating a file (whereas `"w"` or `"a"` creates one).',
      },
      {
        q: 'Why must you call `fclose(fp)` before opening the same file again in `"r"` mode?',
        a: 'Because standard output stays buffered in RAM and might not appear on disk until `fclose` flushes the stream.',
      },
    ],
  },

  'pps:4:0': {
    intuition:
      'Think of a bank ATM vault: customers cannot reach through the wall to alter raw account ledger numbers directly (`private: balance`). Instead, the bank exposes clean vetted teller buttons (`deposit`, `withdraw`, `getBalance`) inside the `public` section! A `class` is the bank branch architectural blueprint, while each customer account variable built from it is an `object`.',
    definition:
      'A C++ `class` encapsulates private state variables alongside public member functions defining legal operations, preventing direct external corruption of invariants in every instantiated object.',
    keyResults: [
      {
        formula: '$\\text{Balance Inv: } \\text{withdraw}(amt) \\text{ runs iff } 0 < amt \\le \\text{balance}$',
        condition: 'Class defaults to `private` access; `struct` defaults to `public` in C++',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Designing encapsulated `BankAccount` C++ class',
        method: 'Put `accNo`, `name`, `balance` in `private:`; enforce non-negative checks inside `public:` methods `deposit()`, `withdraw()`, and `const display()`.',
      },
      {
        pattern: 'Class blueprint vs Object memory instantiation',
        method: 'Clarify zero RAM allocation at class declaration vs separate member data per object on instantiation.',
      },
    ],
    workedExample: {
      title: 'BankAccount State Trace Across Deposit & Guarded Overdraft',
      given: [
        'Account instantiated with opening `balance = 5000.0`',
        'Operations: `deposit(2500.0)`, then `withdraw(9000.0)`, then `withdraw(1200.0)`',
      ],
      steps: [
        'Step 1 (`deposit(2500.0)`): `2500 > 0` passes guard -> `balance = 5000 + 2500 = 7500.0`.',
        'Step 2 (`withdraw(9000.0)`): `9000 <= 7500` fails balance guard -> rejected with warning, `balance` remains protected at `7500.0`!',
        'Step 3 (`withdraw(1200.0)`): `0 < 1200 <= 7500` succeeds -> `balance = 7500 - 1200 = 6300.0`.',
      ],
      answer: '$\\boxed{\\text{Final Protected Balance} = 6300.0 \\; (\\text{Invalid } 9000 \\text{ withdrawal safely blocked})}$',
    },
    commonMistakes: [
      {
        slip: 'Leaving `double balance;` under `public:` so caller code can set `acc.balance = -50000;`.',
        correction: 'Keep state members `private:` and enforce validation rules inside public setter/transaction methods.',
      },
      {
        slip: 'Omitting the trailing semicolon `};` after the closing brace of a C++ class.',
        correction: 'Every C++ `class` or `struct` definition must end with `};`.',
      },
    ],
    examAnswerSkeleton: [
      'Define `class` vs `object` and explain Encapsulation (data hiding).',
      'List `private`, `public`, and `protected` access specifiers cleanly.',
      'Write clean C++ `BankAccount` code enforcing withdrawal checks.',
      'Trace sample transactions showing encapsulation protecting valid state.',
    ],
    checkYourself: [
      {
        q: 'In C++, what happens if you declare members at the top of a `class` without writing `public:` or `private:`?',
        a: 'They default strictly to `private:` (unlike `struct`, which defaults to `public:`).',
      },
      {
        q: 'Why mark read-only methods like `double getBalance() const` with `const`?',
        a: 'It proves to compiler and callers that the method never modifies object data, allowing calls on `const` objects.',
      },
    ],
  },

  'pps:4:1': {
    intuition:
      'Imagine moving into a furnished apartment: a **constructor** unlocks the door, turns on power, and fills the fridge the instant you create the object—without you calling setup manually! A **destructor** (`~String()`) locks the door and cancels utilities cleanly when you leave. And a deep **copy constructor** duplicates your keys onto a fresh buffer so deleting one clone doesn’t wreck the original’s memory!',
    definition:
      'Constructors automatically initialize newly created objects (supporting default, parameterized, and deep-copy overloads), while the destructor (`~ClassName()`) deterministically frees owned resources upon scope exit.',
    keyResults: [
      {
        formula: '$\\text{Deep Copy: } \\text{buf} = \\text{new char}[\\text{strlen}(o.\\text{buf}) + 1];\\; \\text{strcpy}(\\text{buf}, o.\\text{buf});$',
        condition: 'Prevents two objects pointing to identical heap memory (avoiding double-free crash in destructor)',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Custom `String` class with all 3 constructors + destructor',
        method: 'Allocate `new char[...]` cleanly in default (`""`), parameterized (`const char*`), and copy (`const String&`) constructors, paired with `delete[] buf;` in `~String()`.',
      },
      {
        pattern: 'Tracing construction/destruction LIFO order in block scopes',
        method: 'Objects construct top-to-bottom and destruct strictly in reverse (Last-In, First-Out) order upon hitting `}`.',
      },
    ],
    workedExample: {
      title: 'Deep Copy Safety vs Shallow Copy Pointer Aliasing Trace',
      given: [
        'Object `s1("LNJPIT")` holding heap pointer `0x500 -> "LNJPIT"` ($7$ bytes incl. `\'\\0\'`)',
        'Create `String s2 = s1;`, then exit block `}`',
      ],
      steps: [
        'With compiler default shallow copy: `s2.buf` copies raw address `0x500`. When `s2` dies first (LIFO), `delete[] 0x500` frees it; next `s1` calls `delete[] 0x500` -> undefined crash (double free)!',
        'With custom deep copy constructor: `s2.buf` allocates brand new heap block `0x800` ($7$ bytes) and copies `"LNJPIT"` into `0x800`.',
        'At block exit: `~String()` on `s2` frees `0x800`; `~String()` on `s1` frees `0x500` -> zero leak, zero crash!',
      ],
      answer: '$\\boxed{\\text{Deep copy isolates heap buffers } (0x500 \\neq 0x800) \\implies \\text{clean LIFO cleanup with zero double-free}}$',
    },
    commonMistakes: [
      {
        slip: 'Taking copy constructor argument by value `String(String s)` instead of reference `String(const String& s)`.',
        correction: 'Passing by value would call the copy constructor recursively to copy `s`, triggering infinite recursion (compilation error)! Always take `const ClassName&`.',
      },
      {
        slip: 'Using `delete buf;` instead of `delete[] buf;` for array allocations.',
        correction: 'Every `new char[...]` array allocation must be paired strictly with `delete[] buf;`.',
      },
    ],
    examAnswerSkeleton: [
      'Explain Constructor & Destructor syntax rules (same name, no return type, `~` prefix, overloading vs single destructor).',
      'Show default, parameterized, and deep-copy constructors cleanly.',
      'Explain why shallow copy crashes dynamic classes (double-free) -> deep copy solution.',
      'State LIFO destruction sequence at scope end.',
    ],
    checkYourself: [
      {
        q: 'Can a C++ class have multiple constructors, and can it have multiple destructors?',
        a: 'Constructors can be overloaded cleanly (many constructors); a class can have ONLY ONE destructor (takes no arguments).',
      },
      {
        q: 'When does a destructor run for an object allocated on the stack inside a function?',
        a: 'Automatically at the closing `}` of its enclosing block, in exact reverse order of creation.',
      },
    ],
  },

  'pps:4:2': {
    intuition:
      'Imagine three student ID cards (`Objects`): each carries its own name and roll number, yet ALL three share one school-wide counter keeping track of total admissions (`static int count`)—incremented by one shared counter rather than owned separately! Meanwhile, a **friend function** acts like an external government auditor holding special security clearance to inspect private vaults without joining the company staff.',
    definition:
      'A `static` class member provides single class-wide shared state (or stateless utility function without `this`), whereas a `friend` declaration grants a designated non-member function or class direct access to `private` data.',
    keyResults: [
      {
        formula: '$\\text{int } \\text{Cls::count} = 0; \\quad \\text{friend void inspect(const Cls\\&);}$',
        condition: 'Static data member must be defined once outside the class; `friend` is non-transitive and non-inherited',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracking live object counts via `static` member & `static` getter',
        method: 'Increment `count++` in constructor, decrement `count--` in destructor, define `int Cls::count = 0;` outside class, read via `Cls::getCount()`.',
      },
      {
        pattern: 'Bridging two unrelated classes cleanly using one `friend` function',
        method: 'Forward-declare `class B;`, declare `friend int sumPrivate(const A&, const B&);` inside both classes.',
      },
    ],
    commonMistakes: [
      {
        slip: 'Declaring `static int count;` inside class without defining `int Cls::count = 0;` outside, causing a linker error.',
        correction: 'Non-const `static` data members require an explicit out-of-class storage definition (or `inline static` in C++17+).',
      },
      {
        slip: 'Using `this->id` inside a `static` member function.',
        correction: '`static` member functions belong to the class as a whole and receive zero `this` pointer; they can only access `static` members.',
      },
    ],
    examAnswerSkeleton: [
      'Contrast `static` class variables/methods with normal per-object members.',
      'Highlight `static` method constraints (no `this` pointer, callable via `ClassName::func()`).',
      'Define `friend` function syntax and properties (symmetric only if both grant it, NOT inherited).',
      'Provide concise C++ code demonstrating both together.',
    ],
    checkYourself: [
      {
        q: 'If Class B is declared a `friend` of Class A, can Class A read `private` members of Class B automatically?',
        a: 'No—friendship in C++ is one-way unless B explicitly declares A as friend too.',
      },
      {
        q: 'How do you call a static method cleanly when zero objects exist yet?',
        a: 'Via the scope-resolution operator: `ClassName::method()`.',
      },
    ],
  },

  'pps:5:0': {
    intuition:
      'Think of inheritance as passing core machine designs down a family tree: a `Car` shares `Engine` traits automatically without rebuilding wheels from scratch! In **hybrid (diamond)** inheritance, if `B` and `C` both inherit from `A`, and `D` inherits from both `B` and `C`, `D` accidentally receives *two duplicate copies* of `A`—which C++ solves cleanly with **virtual inheritance** (`virtual public A`).',
    definition:
      'Inheritance derives specialized subclasses from base classes across five structural forms—single, multiple, multilevel, hierarchical, and hybrid—using `virtual` base inheritance to eliminate diamond duplication.',
    keyResults: [
      {
        formula: '$\\text{class B : virtual public A};\\; \\text{class C : virtual public A};\\; \\text{class D : public B, public C}$',
        condition: 'Guarantees `D` holds exactly 1 shared subobject of root `A`, resolving `D::a` ambiguity',
      },
    ],
    derivation: [
      'Map all 5 topologies cleanly: Single (`A->B`), Multilevel (`A->B->C`), Multiple (`A,B->C`), Hierarchical (`A->B, A->C`), Hybrid (Diamond `A->B,C->D`).',
      'Observe diamond hazard without `virtual`: `D` holds `B::A::x` and `C::A::x`; calling `d.x` triggers compiler ambiguity.',
      'Prefix `B` and `C` inheritance with `virtual public A`: compiler collapses `A` into one shared vbase offset.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Constructor execution order in multilevel / virtual hierarchies',
        method: 'Virtual bases construct first, then non-virtual bases left-to-right, then derived class body; destructors reverse cleanly.',
      },
      {
        pattern: 'Public vs Protected vs Private inheritance visibility matrix',
        method: 'Map how `public`/`protected` base members step down under each inheritance specifier (`private` remains inaccessible directly).',
      },
    ],
    workedExample: {
      title: 'Resolving Diamond Ambiguity & Base Init Order',
      given: [
        'Diamond graph `Person -> Student`, `Person -> TeachingAssistant`, `TAStudent : Student, TeachingAssistant`',
        '`Person` stores integer `id = 42`',
      ],
      steps: [
        'Without `virtual`: `TAStudent` contains two separate `Person` parts; accessing `obj.id` fails to compile (`request for member id is ambiguous`).',
        'With `class Student : virtual public Person` and `class TeachingAssistant : virtual public Person`: `TAStudent` constructs ONE `Person(42)` root first, followed by `Student`, `TeachingAssistant`, and `TAStudent`.',
      ],
      answer: '$\\boxed{\\text{Virtual base inheritance reduces } 2 \\text{ copies of Person to } 1 \\text{ unambiguous shared instance}}$',
    },
    commonMistakes: [
      {
        slip: 'Assuming `private` members of a base class become directly readable in a `public` derived class.',
        correction: '`private` base members remain inaccessible to children; expose `protected` or public getters/setters instead.',
      },
      {
        slip: 'Forgetting `virtual` on BOTH intermediate parents (`B` and `C`) in a diamond hierarchy.',
        correction: 'Both intermediate classes must inherit `virtual public Base` so the shared base table collapses cleanly.',
      },
    ],
    examAnswerSkeleton: [
      'Draw crisp boxes and arrows for all 5 inheritance topologies.',
      'Summarize access-specifier visibility rules (`public`, `protected`, `private` derivation).',
      'Explain the Diamond problem clearly with C++ ambiguity example.',
      'Write working `virtual public` solution showing single shared base.',
    ],
    checkYourself: [
      {
        q: 'In multilevel `A -> B -> C`, which constructor runs FIRST when creating a `C` object?',
        a: 'Base constructor `A()`, then `B()`, then finally `C()`; destructors run `~C()`, `~B()`, `~A()`.',
      },
      {
        q: 'Can you inherit privately yet keep one base method public in the child?',
        a: 'Yes, using a `using Base::methodName;` declaration in the child’s `public:` section.',
      },
    ],
  },

  'pps:5:1': {
    intuition:
      'Think of polymorphism like a universal remote button labeled `PLAY`: pressing `PLAY` on a music track plays audio, while pressing the same `PLAY` on a video renders frames! In C++, **compile-time polymorphism** overloads operators (`c1 + c2`) or function signatures, while **runtime polymorphism** points a base pointer `Shape *p` at a `Circle` or `Rectangle` and lets `virtual void area()` pick the right formula dynamically via its `vtable`.',
    definition:
      'Polymorphism enables identical interfaces to execute type-specific behavior either at compile time (function and operator overloading) or at runtime (virtual dispatch through abstract base pointers/references).',
    keyResults: [
      {
        formula: '$\\text{Abstract: } \\text{virtual double area}() = 0; \\quad \\text{Complex Add: } (a+bi)+(c+di) = (a+c)+(b+d)i$',
        condition: 'Abstract class cannot be instantiated; always include `virtual ~Shape() = default;` in polymorphic bases',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Abstract `Shape` hierarchy (`Circle`, `Rectangle`) via `Shape*` array',
        method: 'Declare pure `virtual double area() const = 0;` + `virtual ~Shape() = default;` in `Shape`, override cleanly with `override` in derived classes.',
      },
      {
        pattern: 'Binary operator overloading on `Complex(real, imag)`',
        method: 'Implement `Complex operator+(const Complex& rhs) const` returning `Complex(r + rhs.r, i + rhs.i)`.',
      },
    ],
    workedExample: {
      title: 'Complex Addition & Runtime Polymorphic Shape Dispatch',
      given: [
        'Complex numbers $z_1 = 3.5 + 4i$, $z_2 = -1.5 + 2.5i$',
        '`Shape* arr[2] = { new Circle(5.0), new Rectangle(4.0, 6.0) }`',
      ],
      steps: [
        'Complex `z1 + z2`: calls `z1.operator+(z2)` -> real `3.5 + (-1.5) = 2.0`, imag `4.0 + 2.5 = 6.5` -> `2.0 + 6.5i`.',
        'Polymorphic loop: `arr[0]->area()` dispatches via `Circle` vtable -> $\\pi \\cdot 5^2 \\approx 78.54$; `arr[1]->area()` dispatches via `Rectangle` vtable -> $4 \\times 6 = 24.00$.',
      ],
      answer: '$\\boxed{z_1 + z_2 = 2.0 + 6.5i; \\quad \\text{Shape Areas} = 78.54, \\; 24.00}$',
    },
    commonMistakes: [
      {
        slip: 'Declaring `Shape s;` directly when `Shape` has a pure virtual method `= 0`, or omitting `virtual` destructor on `Shape`.',
        correction: 'Abstract classes cannot be instantiated (`Shape*` pointers/references only), and deleting derived instances through `Shape*` needs `virtual ~Shape()`.',
      },
      {
        slip: 'Assuming return-type difference alone (`int f(int)` vs `double f(int)`) is valid function overloading.',
        correction: 'Overloads MUST differ in parameter types or count (signature), never return type alone.',
      },
    ],
    examAnswerSkeleton: [
      'Split Polymorphism into Compile-Time (Function/Operator Overloading) vs Runtime (Virtual Functions + Abstract Classes).',
      'Explain `= 0` pure virtual rule and virtual destructor safety.',
      'Write clean C++ `Shape` + `Complex operator+` examples.',
      'Show sample polymorphic output via base pointers.',
    ],
    checkYourself: [
      {
        q: 'Why can `::` (scope), `.` (member access), `sizeof`, and `?:` NOT be overloaded in C++?',
        a: 'Overloading them would break fundamental compile-time symbol resolution and memory layout semantics.',
      },
      {
        q: 'What happens if a child of `Shape` forgets to override `virtual double area() = 0;`?',
        a: 'That child class ALSO stays abstract and cannot be instantiated directly.',
      },
    ],
  },

  'pps:5:2': {
    intuition:
      'Think of `try–throw–catch` like safety air-bags in a vehicle: normal code drives smoothly inside `try`, an emergency hazard (`b == 0`) hits `throw` immediately halting the dangerous computation, and execution jumps cleanly straight to the matching `catch` recovery block instead of crashing the whole program or ignoring silent errors!',
    definition:
      'Exception handling decouples error detection (`throw`) from recovery (`catch`) across guarded `try` blocks through type-matched stack unwinding.',
    keyResults: [
      {
        formula: '$\\text{try } \\{\\text{ guard} \\to \\text{throw}(e);\\} \\; \\text{catch}(\\text{const std::exception\\& } e) \\{\\text{ recover}();\\}$',
        condition: 'Catch derived exception types BEFORE general base types or catch-all `catch(...)`',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Guarding division by zero (`throw std::runtime_error` / custom message)',
        method: 'Validate `if (denominator == 0.0) throw ...;` prior to computing quotient; recover cleanly inside matching `catch`.',
      },
      {
        pattern: 'Multi-catch hierarchy ordering & stack unwinding trace',
        method: 'Trace how local stack objects call destructors automatically (RAII) while unwinding toward a matching `catch`.',
      },
    ],
    workedExample: {
      title: 'Guarded Safe Division Trace (`20 / 0` vs `20 / 4`)',
      given: [
        'Call 1: `safeDivide(20.0, 0.0)`',
        'Call 2: `safeDivide(20.0, 4.0)`',
      ],
      steps: [
        'Call 1 enters `try`, sees `denom == 0.0`, throws `std::runtime_error("Zero divisor")`. Code below `throw` inside `try` is skipped completely!',
        'Control jumps cleanly to matching `catch(const std::runtime_error& ex)`, prints safe recovery warning without `INF`/`SIGFPE`.',
        'Call 2 evaluates `20.0 / 4.0 = 5.0`, returns normally, and skips `catch` block.',
      ],
      answer: '$\\boxed{\\text{Call 1 safely caught ("Zero divisor"); Call 2 returns } 5.0}$',
    },
    commonMistakes: [
      {
        slip: 'Placing `catch (...)` (catch-all) ABOVE specific handlers like `catch (const std::runtime_error&)`.',
        correction: 'Handlers match top-to-bottom; put specific classes first and `catch(...)` strictly last.',
      },
      {
        slip: 'Throwing exceptions while forgetting to clean up raw `new` pointers (instead of smart pointers/RAII).',
        correction: 'Stack unwinding automatically runs destructors on stack objects, so wrap resources in classes/RAII.',
      },
    ],
    examAnswerSkeleton: [
      'Define `try`, `throw`, and `catch` roles cleanly.',
      'Explain stack unwinding and ordering of specific vs catch-all handlers.',
      'Write clean C++ division-by-zero handler using `std::runtime_error` (or `const char*`).',
      'Show execution outputs for both zero and non-zero divisors.',
    ],
    checkYourself: [
      {
        q: 'What happens in C++ if an exception is thrown and NO `catch` block anywhere matches its type?',
        a: 'C++ invokes `std::terminate()`, cleanly aborting the program rather than running corrupted code.',
      },
      {
        q: 'Why catch standard exceptions by `const reference` (`const std::exception& e`) instead of by value?',
        a: 'Catching by value slices derived exception subclasses and creates needless copies; `const&` preserves polymorphism cleanly.',
      },
    ],
  },

  'pps:5:3': {
    intuition:
      'Think of a C++ template as a biscuit cutter mold rather than an already-baked biscuit: you write the shape `T maxOf(T a, T b)` ONCE, and whenever your code invokes `maxOf(3, 9)` or `maxOf(2.4, 1.8)`, the compiler stamps out exact, zero-overhead machine code specialized for `int` and `double` automatically!',
    definition:
      'Templates enable compile-time generic programming by parameterizing functions or classes over placeholder type parameters (`template <typename T>`), generating type-safe specialized instances on demand.',
    keyResults: [
      {
        formula: '$\\text{template <typename T> T maxOf(T a, T b) } \\implies \\text{instantiate } T \\in \\{\\text{int, double, string}\\}$',
        condition: 'Type `T` must support operations invoked inside template (e.g., `operator>`), checked at compile time',
      },
    ],
    standardProblemTypes: [
      {
        pattern: 'Writing generic `maxOf<T>` function template + explicit type specification',
        method: 'Compare `a > b ? a : b`; note mixed types (`maxOf(5, 3.2)`) require explicit `maxOf<double>(5, 3.2)` or dual type parameters.',
      },
      {
        pattern: 'Designing generic `Pair<T1, T2>` class template',
        method: 'Store `T1 first; T2 second;` and provide constructor + getters outside or inline inside header.',
      },
    ],
    workedExample: {
      title: 'Compiler Instantiation Trace for `maxOf` & `Pair<string, int>`',
      given: [
        'Call `maxOf(17, 42)`, `maxOf(3.14, 2.71)`, and `Pair<std::string, int>("CSE", 100105)`',
      ],
      steps: [
        '`maxOf(17, 42)` deduces `T = int`, generates `int maxOf(int, int)` returning `42`.',
        '`maxOf(3.14, 2.71)` deduces `T = double`, generates `double maxOf(double, double)` returning `3.14`.',
        '`Pair<std::string, int>` generates concrete class holding `first = "CSE"`, `second = 100105` cleanly with zero runtime casts.',
      ],
      answer: '$\\boxed{\\max(17,42)=42, \\; \\max(3.14,2.71)=3.14, \\; \\text{Pair}=(\\text{"CSE"}, 100105)}$',
    },
    commonMistakes: [
      {
        slip: 'Calling `maxOf(5, 7.2)` without matching types and expecting template argument deduction to guess `double`.',
        correction: 'Single-`T` deduction forbids differing types (`int` vs `double`); call `maxOf<double>(5, 7.2)` or declare `<typename T1, typename T2>`.',
      },
      {
        slip: 'Putting template definitions in a separate `.cpp` compilation unit hidden from callers.',
        correction: 'Because templates instantiate at compile time per caller type, place template implementations cleanly inside header/inclusion scope.',
      },
    ],
    examAnswerSkeleton: [
      'Define Generic Programming and contrast Templates (compile-time, type-safe) against C macros (unsafe text replacement).',
      'Write complete `template <typename T>` function template (`maxOf`) and class template (`Pair`).',
      'Explain compiler template instantiation per concrete type.',
      'Highlight mixed-argument resolution (`maxOf<double>(5, 7.2)`).',
    ],
    checkYourself: [
      {
        q: 'Do templates carry any runtime speed penalty compared to writing `int` and `double` functions by hand?',
        a: 'Zero runtime overhead—each used specialization compiles down to identical native machine code.',
      },
      {
        q: 'Are `template <typename T>` and `template <class T>` interchangeable when declaring type parameters?',
        a: 'Yes, in template parameter lists both keywords carry identical meaning.',
      },
    ],
  },
};
