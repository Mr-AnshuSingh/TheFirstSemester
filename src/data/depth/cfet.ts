import { TopicDepth } from '@/types/syllabus';
import { CFET_UNIT2_DEPTH } from './cfetUnit2';
import { CFET_UNIT3_DEPTH } from './cfetUnit3';
import { CFET_UNIT4_DEPTH } from './cfetUnit4';

export const CFET_DEPTH: Record<string, TopicDepth> = {
  'cfet:0:0': {
    intuition:
      'Think of any computing machine as a structured kitchen rather than a single magic appliance. Raw ingredients arrive at the prep counter (input), recipes and supplies sit on shelves or counters (secondary storage and RAM), the chef chops, mixes, and sequences every action (ALU and control unit inside the CPU), and plated dishes leave through the serving window (output). Whether that kitchen is a tiny single-chef food cart (microcomputer) or an industrial central commissary feeding an entire city (supercomputer), every computer performs the same four core roles: accept, store, process, and present data.',
    definition:
      'A digital computer is a programmable electronic system integrating hardware, software, data, and users across four functional units: Input, Storage (Primary and Secondary), Central Processing Unit (ALU plus Control Unit), and Output. Computers are classified by processing capacity, physical footprint, and concurrency into supercomputers, mainframes, minicomputers (mid-range servers), and microcomputers, as well as by signal nature into analog, digital, and hybrid machines.',
    keyResults: [
      {
        formula: '$\\text{Computer System} = \\text{Hardware} + \\text{Software} + \\text{Data} + \\text{Users}$',
        condition: 'All four components must interact for useful computation',
        units: 'conceptual architecture',
      },
      {
        formula: '$\\text{FLOPS} = \\text{Cores} \\times \\text{Clock Frequency} \\times \\frac{\\text{FLOP}}{\\text{Cycle}}$',
        condition: 'Peak floating-point throughput metric used to rank supercomputers',
        units: 'FLOP/s (GFLOPS, TFLOPS, PFLOPS, EFLOPS)',
      },
      {
        formula: '$\\text{Functional Flow: } \\text{Input} \\rightarrow \\text{Primary Memory} \\leftrightarrow \\text{CPU (CU + ALU)} \\rightarrow \\text{Output}$',
        condition: 'Control Unit coordinates timing signals to all subsystems',
        units: 'data and control pathways',
      },
    ],
    derivation: [
      'Begin with the stored-program requirement: a general-purpose machine must accept arbitrary instructions and operands without rewiring circuits.',
      'An Input unit converts external physical signals (keystrokes, sensor voltages, packets) into binary words and places them into Primary Memory.',
      'The Control Unit (CU) coordinates read/write timing while the Arithmetic Logic Unit (ALU) executes arithmetic and bitwise operations on operands held in registers or fetched from memory.',
      'Intermediate results return to Primary Memory (fast, volatile) or spill to Secondary Storage (slower, non-volatile), and final results pass through an Output unit.',
      'Scaling clock rate, core parallelism, and memory capacity across this identical functional blueprint yields the taxonomy from embedded microcontrollers ($\\text{kW}$ or $\\text{mW}$) up to exascale supercomputers ($>10^{18}\\text{ FLOPS}$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Classification by size, cost, and workload',
        method: 'Map the workload trait: massive parallel scientific simulation -> supercomputer; high-throughput banking/airline transaction I/O -> mainframe; departmental server -> mid-range/minicomputer; personal desktop/laptop/phone -> microcomputer.',
      },
      {
        pattern: 'Signal-type classification (Analog vs Digital vs Hybrid)',
        method: 'Check whether the quantity varies continuously (analog voltmeter/op-amp integrator), discretely in binary states (digital CPU), or combines real-time analog sensing with digital processing (ICU patient monitor -> hybrid).',
      },
      {
        pattern: 'Functional unit identification',
        method: 'Trace whether a device translates human/physical signals into binary (input), transforms data (ALU), directs control timing (CU), retains state (memory), or renders binary into human/physical form (output).',
      },
    ],
    workedExample: {
      title: 'Peak FLOPS Comparison Between Microcomputer and Cluster',
      given: [
        'Workstation CPU: $8$ cores at $3.2\\text{ GHz}$ performing $16\\text{ FLOP/cycle}$ per core',
        'Research cluster: $500$ compute nodes, each containing $64$ cores at $2.5\\text{ GHz}$ performing $32\\text{ FLOP/cycle}$ per core',
      ],
      steps: [
        'Compute workstation peak throughput: $8 \\times (3.2 \\times 10^9\\text{ Hz}) \\times 16 = 409.6 \\times 10^9\\text{ FLOP/s} = 409.6\\text{ GFLOPS}$.',
        'Compute single cluster node throughput: $64 \\times (2.5 \\times 10^9\\text{ Hz}) \\times 32 = 5.12 \\times 10^{12}\\text{ FLOP/s} = 5.12\\text{ TFLOPS}$.',
        'Multiply by $500$ nodes: $500 \\times 5.12\\text{ TFLOPS} = 2{,}560\\text{ TFLOPS} = 2.56\\text{ PFLOPS}$.',
        'Find performance ratio: $\\frac{2.56 \\times 10^{15}}{409.6 \\times 10^9} = 6{,}250\\times$.',
      ],
      answer: 'Workstation peaks at $409.6\\text{ GFLOPS}$ while the cluster reaches $2.56\\text{ PFLOPS}$ ($6{,}250\\times$ higher peak compute).',
    },
    commonMistakes: [
      {
        slip: 'Confusing mainframes with supercomputers because both occupy large rooms and cost millions.',
        correction: 'Supercomputers maximize raw floating-point speed (FLOPS) on few huge scientific jobs, whereas mainframes maximize concurrent I/O reliability and transaction volume (MIPS/transactions per second) for thousands of users.',
      },
      {
        slip: 'Treating the monitor or keyboard alone as the computer, or calling the system cabinet the CPU.',
        correction: 'The CPU is solely the microprocessor chip housing the ALU, CU, and registers; the tower chassis also holds RAM, motherboard, power supply, and drives.',
      },
    ],
    examAnswerSkeleton: [
      'Define a computer system as four interacting pillars: hardware, software, data, and users.',
      'Draw the five-block functional diagram: Input -> Primary Memory -> Output, linked bi-directionally to Secondary Storage and CPU (ALU + CU).',
      'Explain each functional unit in one crisp sentence, emphasizing that ALU computes while CU orchestrates timing.',
      'Classify computers by signal (analog, digital, hybrid) and by scale/purpose (microcomputer, minicomputer, mainframe, supercomputer).',
      'Contrast mainframe (I/O transaction throughput) vs supercomputer (parallel scientific FLOPS) for full distinction marks.',
    ],
    checkYourself: [
      {
        q: 'Which functional unit interprets instructions and generates timing signals without performing arithmetic itself?',
        a: 'The Control Unit (CU) inside the CPU decodes opcodes and issues control signals across buses while leaving arithmetic and comparisons to the ALU.',
      },
      {
        q: 'Why is an intensive-care ECG bedside monitor classified as a hybrid computer?',
        a: 'Its sensors capture continuous analog cardiac voltages, an ADC digitizes them, and a digital processor filters, analyzes, and displays heart-rate metrics.',
      },
    ],
  },

  'cfet:0:1': {
    intuition:
      'Picture an assembly-line orchestra conductor reading sheet music bar by bar. The Program Counter (PC) keeps a finger on the next bar number, the Memory Address Register (MAR) walks that number to the shelf, the Memory Data Register (MDR) carries the musical note back, and the Instruction Register (IR) holds the note steady while the conductor (Control Unit) signals the percussionist (ALU) to strike. Every instruction in every app—from adding two integers to rendering a video frame—repeats this deterministic Fetch–Decode–Execute heartbeat billions of times each second.',
    definition:
      'CPU organization partitions the processor into the Control Unit (CU), Arithmetic Logic Unit (ALU), internal register file, and internal data paths. The CPU executes programs through the repetitive Instruction Cycle—Fetch, Decode, Execute, and optional Interrupt check—synchronized by a master square-wave clock.',
    keyResults: [
      {
        formula: '$T_{\\text{clk}} = \\frac{1}{f_{\\text{clk}}}$',
        condition: 'Fundamental clock period for synchronous CPU logic',
        units: '$T_{\\text{clk}}$ in $\\text{s}$ or $\\text{ns}$, $f_{\\text{clk}}$ in $\\text{Hz}$ or $\\text{GHz}$',
      },
      {
        formula: '$T_{\\text{exec}} = N_{\\text{inst}} \\times \\text{CPI} \\times T_{\\text{clk}} = \\frac{N_{\\text{inst}} \\times \\text{CPI}}{f_{\\text{clk}}}$',
        condition: 'CPU Execution Time equation (Iron Law of processor performance)',
        units: '$T_{\\text{exec}}$ in $\\text{s}$, $\\text{CPI}$ in cycles/instruction',
      },
      {
        formula: '$\\text{MIPS} = \\frac{f_{\\text{clk}}}{\\text{CPI} \\times 10^6}$',
        condition: 'Valid only when comparing processors using the same instruction set',
        units: 'millions of instructions per second',
      },
    ],
    derivation: [
      'Fetch stage: The CU copies the current instruction address from $\\text{PC}$ to $\\text{MAR}$, asserts a memory READ on the control bus, receives the instruction word in $\\text{MDR}$, copies it into $\\text{IR}$, and increments $\\text{PC}$ to the next sequential address.',
      'Decode stage: The CU’s opcode decoder parses the bit fields inside $\\text{IR}$ to determine the operation class, addressing mode, and source/destination registers.',
      'Operand fetch (if memory-referenced): The effective address moves to $\\text{MAR}$, memory returns the operand to $\\text{MDR}$, and internal buses route it to an ALU input latch.',
      'Execute & write-back: The ALU computes the result (updating status flags such as Zero, Carry, Sign, Overflow), writes it to the accumulator or destination register, and checks the Interrupt line before starting the next Fetch.',
      'Multiplying total dynamic instructions $N_{\\text{inst}}$ by average cycles per instruction $\\text{CPI}$ and clock period $T_{\\text{clk}}$ yields $T_{\\text{exec}} = N_{\\text{inst}} \\cdot \\text{CPI} / f_{\\text{clk}}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Register transfer trace of Fetch–Decode–Execute',
        method: 'Walk sequentially through PC -> MAR -> Mem -> MDR -> IR, increment PC, decode IR, fetch operand via MAR/MDR if needed, compute in ALU, and update flags.',
      },
      {
        pattern: 'CPU execution time, CPI, and MIPS calculation',
        method: 'Convert GHz to Hz ($10^9$), apply $T_{\\text{exec}} = (N_{\\text{inst}} \\cdot \\text{CPI})/f_{\\text{clk}}$, and check units carefully ($\\text{ms}$ vs $\\text{ns}$).',
      },
      {
        pattern: 'Interrupt handling sequence',
        method: 'Finish the current instruction, push PC and status flags onto the stack, jump to the Interrupt Service Routine (ISR) vector, execute ISR, and restore state via return-from-interrupt.',
      },
    ],
    workedExample: {
      title: 'Instruction Cycle Timing & MIPS on a 2.5 GHz Processor',
      given: [
        'Clock frequency $f_{\\text{clk}} = 2.5\\text{ GHz} = 2.5 \\times 10^9\\text{ Hz}$',
        'A program executes $N_{\\text{inst}} = 5 \\times 10^8$ instructions with average $\\text{CPI} = 4$ cycles/instruction',
        'First instruction sits at $\\text{PC} = \\text{0x0100}$ (2-byte length) and adds memory operand at $\\text{0x0400}$ into accumulator $\\text{AC}$',
      ],
      steps: [
        'Clock period: $T_{\\text{clk}} = \\frac{1}{2.5 \\times 10^9} = 0.4\\text{ ns}$.',
        'Single instruction average duration: $\\text{CPI} \\times T_{\\text{clk}} = 4 \\times 0.4\\text{ ns} = 1.6\\text{ ns}$.',
        'Fetch trace for $\\text{0x0100}$: $\\text{MAR} \\leftarrow \\text{0x0100}$; $\\text{MDR} \\leftarrow \\text{Mem}[\\text{0x0100}]$; $\\text{IR} \\leftarrow \\text{MDR}$; $\\text{PC} \\leftarrow \\text{0x0102}$.',
        'Decode & Execute trace: CU decodes $\\text{ADD}$; $\\text{MAR} \\leftarrow \\text{0x0400}$; $\\text{MDR} \\leftarrow \\text{Mem}[\\text{0x0400}]$; $\\text{AC} \\leftarrow \\text{AC} + \\text{MDR}$.',
        'Total program time: $T_{\\text{exec}} = 5 \\times 10^8 \\times 1.6\\text{ ns} = 0.80\\text{ s}$.',
        'Throughput: $\\text{MIPS} = \\frac{2.5 \\times 10^9}{4 \\times 10^6} = 625\\text{ MIPS}$.',
      ],
      answer: 'Each instruction averages $1.6\\text{ ns}$, total execution takes $0.80\\text{ s}$, and throughput is $625\\text{ MIPS}$.',
    },
    commonMistakes: [
      {
        slip: 'Assuming a higher clock frequency (GHz) alone guarantees a faster CPU.',
        correction: 'Execution time depends on the product $N_{\\text{inst}} \\times \\text{CPI} / f_{\\text{clk}}$; a high-GHz chip with a high CPI or inefficient ISA can run slower than a lower-clocked processor with lower CPI.',
      },
      {
        slip: 'Forgetting to increment the Program Counter (PC) during the Fetch stage.',
        correction: 'PC increments immediately after the instruction word is fetched so that, absent branches, it already points to the next instruction before Execute completes.',
      },
    ],
    examAnswerSkeleton: [
      'State the three core CPU components: ALU (arithmetic/logic + flags), CU (instruction decoding + timing), and Registers (high-speed on-chip storage).',
      'List key control registers: PC, MAR, MDR, IR, AC, and Status/Flag register.',
      'Walk step-by-step through Fetch -> Decode -> Execute -> Interrupt check using register transfer arrows.',
      'Write the CPU performance equation $T_{\\text{exec}} = N_{\\text{inst}} \\times \\text{CPI} / f_{\\text{clk}}$.',
      'Explain how interrupts suspend the current flow cleanly by saving PC and flags on the stack.',
    ],
    checkYourself: [
      {
        q: 'Why does the CPU need both MAR and MDR instead of wiring RAM directly to the ALU?',
        a: 'MAR holds the stable binary address on the address bus while MDR buffers incoming or outgoing data across the timing mismatch between fast CPU logic and slower memory.',
      },
      {
        q: 'If clock rate doubles from $2\\text{ GHz}$ to $4\\text{ GHz}$ while CPI rises from $2$ to $4$ for the same instruction count, what happens to $T_{\\text{exec}}$?',
        a: 'Execution time stays unchanged because $\\frac{\\text{CPI}}{f_{\\text{clk}}} = \\frac{2}{2\\text{ GHz}} = \\frac{4}{4\\text{ GHz}} = 1\\text{ ns/instruction}$.',
      },
    ],
  },

  'cfet:0:2': {
    intuition:
      'Imagine writing a research paper in a library. Pencils and sticky notes right in your hand (CPU registers) take a split second to grab, notes spread across your desk (L1/L2 cache) take a few seconds, books on nearby library shelves (RAM) take a short walk, and archival boxes in a basement warehouse (SSD/HDD) take minutes. No computer can afford to build every gigabyte out of ultra-expensive SRAM, so hardware stacks small, fast memories on top of large, cheap ones and relies on locality of reference to keep what you need next right on the desk.',
    definition:
      'Memory architecture organizes storage into a multi-tier pyramid trading off speed, cost per bit, capacity, and volatility—moving downward from CPU registers and SRAM caches to DRAM main memory and non-volatile secondary/archival storage. Effective Access Time (EAT) measures average memory latency weighted by the cache hit ratio $h$.',
    keyResults: [
      {
        formula: '$\\text{EAT}_{\\text{seq}} = h \\cdot T_c + (1 - h) \\cdot (T_c + T_m) = T_c + (1 - h) \\cdot T_m$',
        condition: 'Sequential (look-through) cache lookup: cache is probed first; on a miss, main memory is queried afterward ($0 \\le h \\le 1$)',
        units: '$T_c, T_m, \\text{EAT}$ in $\\text{ns}$',
      },
      {
        formula: '$\\text{EAT}_{\\text{par}} = h \\cdot T_c + (1 - h) \\cdot T_m$',
        condition: 'Parallel (look-aside) cache lookup: cache and RAM start simultaneously so a miss finishes in $\\max(T_c, T_m) = T_m$ ($T_m > T_c$)',
        units: '$T_c, T_m, \\text{EAT}$ in $\\text{ns}$',
      },
      {
        formula: '$h = \\frac{N_{\\text{hits}}}{N_{\\text{hits}} + N_{\\text{misses}}}, \\qquad m = 1 - h$',
        condition: 'Hit ratio $h$ and miss rate $m$; relies on temporal and spatial locality',
        units: 'dimensionless ratio or percentage',
      },
    ],
    derivation: [
      'Suppose a CPU executes $N_{\\text{total}}$ memory reads, of which $N_{\\text{hits}} = h \\cdot N_{\\text{total}}$ find the word in cache and $N_{\\text{misses}} = (1 - h) \\cdot N_{\\text{total}}$ miss cache.',
      'Under sequential (look-through) lookup, every hit incurs cache latency $T_c$, while every miss pays $T_c$ to check cache tags plus $T_m$ to fetch the block from RAM, totaling $(T_c + T_m)$.',
      'Total memory time is $T_{\\text{total}} = N_{\\text{total}}[h \\cdot T_c + (1 - h)(T_c + T_m)]$.',
      'Dividing by $N_{\\text{total}}$ and expanding $h T_c + T_c - h T_c$ yields $\\text{EAT}_{\\text{seq}} = T_c + (1 - h) T_m$.',
      'Under parallel (look-aside) lookup, RAM begins reading concurrently, so misses take $T_m$ instead of $T_c + T_m$, giving $\\text{EAT}_{\\text{par}} = h T_c + (1 - h) T_m$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Single-level Effective Access Time (EAT) & speedup',
        method: 'Verify from the problem wording whether cache and memory are checked sequentially ($T_c + (1-h)T_m$) or in parallel ($h T_c + (1-h) T_m$), compute EAT in ns, and divide $T_m / \\text{EAT}$ for speedup.',
      },
      {
        pattern: 'Memory hierarchy comparison (SRAM vs DRAM vs Flash/HDD)',
        method: 'Compare volatility, transistor/capacitor cell structure, speed order ($1\\text{ ns}$ cache vs $50\\text{ ns}$ DRAM vs $\\mu\\text{s}$–$\\text{ms}$ secondary), and cost/GB.',
      },
      {
        pattern: 'Locality of reference identification',
        method: 'Loop counter reused repeatedly -> temporal locality; sequential array traversal `a[i]` -> spatial locality.',
      },
    ],
    workedExample: {
      title: 'Single-Level Cache EAT Under Sequential vs Parallel Lookup',
      given: [
        'Cache access time $T_c = 3\\text{ ns}$',
        'Main RAM access time $T_m = 70\\text{ ns}$',
        'Cache hit ratio $h = 96\\% = 0.96$ (so miss rate $1 - h = 0.04$)',
      ],
      steps: [
        'Sequential (look-through) model: $\\text{EAT}_{\\text{seq}} = T_c + (1 - h) T_m = 3 + (0.04)(70) = 3 + 2.80 = 5.80\\text{ ns}$.',
        'Speedup vs uncached RAM (sequential): $\\frac{T_m}{\\text{EAT}_{\\text{seq}}} = \\frac{70}{5.80} \\approx 12.07\\times$.',
        'Parallel (look-aside) model for comparison: $\\text{EAT}_{\\text{par}} = h T_c + (1 - h) T_m = (0.96)(3) + (0.04)(70) = 2.88 + 2.80 = 5.68\\text{ ns}$.',
        'Observe that high hit ratio ($96\\%$) shrinks memory latency from $70\\text{ ns}$ down below $6\\text{ ns}$ in both models.',
      ],
      answer: '$\\text{EAT}_{\\text{seq}} = 5.80\\text{ ns}$ (speedup $12.07\\times$), or $\\text{EAT}_{\\text{par}} = 5.68\\text{ ns}$ under simultaneous lookup.',
    },
    commonMistakes: [
      {
        slip: 'Confusing SRAM (cache) and DRAM (main RAM) cell technology and volatility.',
        correction: 'Both SRAM and DRAM are volatile; SRAM uses 6-transistor flip-flops needing no refresh (fast, low density), while DRAM uses 1 transistor + 1 capacitor requiring periodic refresh (slower, high density).',
      },
      {
        slip: 'Plugging hit percentage $96$ instead of decimal $0.96$ into the EAT formula.',
        correction: 'Always normalize $h$ into $[0, 1]$ so $(1 - h)$ is positive; otherwise EAT turns negative.',
      },
    ],
    examAnswerSkeleton: [
      'Draw the five-level memory hierarchy pyramid: Registers -> Cache (L1/L2/L3) -> Main RAM -> Secondary (SSD/HDD) -> Archival/Tape.',
      'State the four inverse trade-offs down the pyramid: access time increases, cost/bit decreases, capacity increases, and volatility transitions to non-volatile.',
      'Explain temporal locality (recent item reused soon) and spatial locality (nearby addresses accessed soon).',
      'Distinguish SRAM (cache), DRAM (main memory), ROM/Flash (firmware/SSD), and magnetic disks.',
      'Quote $\\text{EAT} = T_c + (1 - h) T_m$ (sequential) and show how $h \\to 1$ drives average latency toward $T_c$.',
    ],
    checkYourself: [
      {
        q: 'Why does ROM remain non-volatile while DRAM loses contents milliseconds after power loss?',
        a: 'DRAM stores bits as charge on tiny leaky capacitors that need millisecond refresh pulses, whereas ROM/Flash encodes bits in hardwired junctions or trapped floating-gate charge that persists without power.',
      },
      {
        q: 'What happens to EAT if a program jumps randomly through memory so $h$ drops to $0$?',
        a: 'Under sequential lookup, $\\text{EAT} = T_c + T_m$ ($73\\text{ ns}$ in the example above)—cache actually becomes slight overhead when locality breaks down.',
      },
    ],
  },

  'cfet:0:3': {
    intuition:
      'Registers are the tools clipped straight to a technician’s belt, whereas L1, L2, and L3 caches are layered rolling toolboxes parked beside the workbench. Reaching the belt takes zero trips; checking L1 takes a single arm-reach, L2 takes a step, and walking out to the warehouse (RAM) wastes dozens of idle cycles where the CPU stalls twiddling its thumbs. Every extra percent of cache hit rate eliminates expensive warehouse trips and multiplies real application speed.',
    definition:
      'CPU registers are small, named, zero-wait-state flip-flop storage slots inside the processor core (general-purpose, pointer/index, and special control registers like PC, IR, MAR, MDR, SP, and Flags). Cache memory is a transparent, hardware-managed SRAM buffer holding active memory blocks (cache lines) between registers and DRAM to hide the processor–memory speed gap.',
    keyResults: [
      {
        formula: '$\\text{EAT}_{2\\text{-level}} = T_1 + (1 - h_1)\\bigl[T_2 + (1 - h_2)\\,T_m\\bigr]$',
        condition: 'Sequential L1 -> L2 -> RAM lookup where $h_1, h_2$ are local hit rates at L1 and L2',
        units: '$T_1, T_2, T_m, \\text{EAT}$ in $\\text{ns}$',
      },
      {
        formula: '$\\text{Speedup} = \\frac{T_{\\text{without cache}}}{T_{\\text{with cache}}} = \\frac{T_m}{\\text{EAT}}$',
        condition: 'Ignores pipeline stalls unrelated to memory; assumes equal instruction stream',
        units: 'dimensionless factor ($\\times$)',
      },
      {
        formula: '$\\text{AMAT} = \\text{Hit Time}_{\\text{L1}} + \\text{Miss Rate}_{\\text{L1}} \\times \\text{Miss Penalty}_{\\text{L1}}$',
        condition: 'General recursive Average Memory Access Time formulation across any number of cache levels',
        units: '$\\text{ns}$ or clock cycles',
      },
    ],
    derivation: [
      'Model a two-level sequential cache: L1 access takes $T_1$ with local hit rate $h_1$; L2 access takes $T_2$ with local hit rate $h_2$ (evaluated only on L1 misses); main RAM takes $T_m$ (evaluated only when both L1 and L2 miss).',
      'The effective miss penalty upon missing L1 is the expected latency of the remaining hierarchy: $\\text{Miss Penalty}_{\\text{L1}} = h_2 \\cdot T_2 + (1 - h_2)(T_2 + T_m) = T_2 + (1 - h_2) T_m$.',
      'Substitute into the L1 equation $\\text{EAT} = h_1 T_1 + (1 - h_1)(T_1 + \\text{Miss Penalty}_{\\text{L1}})$.',
      'Cancel $h_1 T_1 - h_1 T_1$ to get $\\text{EAT} = T_1 + (1 - h_1)\\bigl[T_2 + (1 - h_2) T_m\\bigr]$.',
      'Dividing uncached RAM latency $T_m$ by $\\text{EAT}$ quantifies the end-to-end cache speedup.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Multi-level cache EAT and speedup',
        method: 'Work bottom-up: compute $\\text{Miss Penalty}_{\\text{L1}} = T_2 + (1 - h_2) T_m$, then compute $\\text{EAT} = T_1 + (1 - h_1) \\cdot \\text{Miss Penalty}_{\\text{L1}}$, and finally $\\text{Speedup} = T_m / \\text{EAT}$.',
      },
      {
        pattern: 'Register role & width identification',
        method: 'Match task to register: next instruction address -> PC; current opcode -> IR; memory address/data buffers -> MAR/MDR; top of call stack -> SP; ALU flags -> PSW/Status register.',
      },
      {
        pattern: 'Write-through vs Write-back policy choice',
        method: 'Select write-through for simplicity and immediate RAM coherence; select write-back (with dirty bit) when minimizing memory bus traffic is paramount.',
      },
    ],
    workedExample: {
      title: 'Two-Level Cache Latency & Performance Speedup',
      given: [
        'L1 cache: $T_1 = 1.0\\text{ ns}$, local hit rate $h_1 = 92\\% = 0.92$',
        'L2 cache: $T_2 = 10.0\\text{ ns}$, local hit rate $h_2 = 80\\% = 0.80$',
        'Main DRAM: $T_m = 80.0\\text{ ns}$ (sequential look-through hierarchy)',
      ],
      steps: [
        'Compute L1 miss rate: $1 - h_1 = 1 - 0.92 = 0.08$.',
        'Compute L2 miss rate: $1 - h_2 = 1 - 0.80 = 0.20$.',
        'Compute L1 miss penalty: $T_{\\text{miss, L1}} = T_2 + (1 - h_2) T_m = 10.0 + (0.20)(80.0) = 10.0 + 16.0 = 26.0\\text{ ns}$.',
        'Compute overall EAT: $\\text{EAT} = T_1 + (1 - h_1) T_{\\text{miss, L1}} = 1.0 + (0.08)(26.0) = 1.0 + 2.08 = 3.08\\text{ ns}$.',
        'Compute speedup over uncached RAM: $\\text{Speedup} = \\frac{80.0}{3.08} \\approx 25.97\\times$.',
      ],
      answer: 'Effective Access Time is $3.08\\text{ ns}$, delivering a $25.97\\times$ speedup over direct main memory access.',
    },
    commonMistakes: [
      {
        slip: 'Treating CPU registers and L1 cache as the same thing because both sit inside the processor.',
        correction: 'Registers are explicitly named inside machine instructions (programmer/compiler-visible, zero-cycle access), whereas cache is transparent to the instruction set and indexed automatically by memory addresses.',
      },
      {
        slip: 'Multiplying L1 hit rate and L2 hit rate directly instead of applying $(1 - h_1)$ to L2.',
        correction: 'L2 is only consulted on the $(1 - h_1)$ fraction of accesses that miss L1, so its global hit contribution is $(1 - h_1) h_2$.',
      },
    ],
    examAnswerSkeleton: [
      'Define CPU registers as internal, ISA-addressed flip-flops and list key registers (PC, IR, MAR, MDR, SP, AC, Status).',
      'Explain why cache is necessary: CPU speeds scale much faster than DRAM latency (the memory wall).',
      'Contrast L1 (private per core, smallest/fastest), L2 (medium), and L3 (shared last-level cache).',
      'Write the two-level EAT and Speedup formulas with hit/miss terms defined clearly.',
      'Summarize cache mapping strategies (direct-mapped, fully associative, set-associative) and write policies (write-through vs write-back).',
    ],
    checkYourself: [
      {
        q: 'Which register changes automatically whenever a function call (`CALL`) or interrupt pushes a return address?',
        a: 'The Stack Pointer (SP) updates to track the new top-of-stack address in RAM while PC loads the target subroutine address.',
      },
      {
        q: 'In the worked example above, what global percentage of all memory accesses reach main DRAM?',
        a: 'Only $(1 - h_1)(1 - h_2) = 0.08 \\times 0.20 = 0.016$, i.e., $1.6\\%$ of requests ever hit RAM.',
      },
    ],
  },

  'cfet:0:4': {
    intuition:
      'If the CPU is the brain and RAM is the short-term notebook, the motherboard is the nervous system and spine linking every organ together. Its printed copper traces act as highways: the Address Bus carries the house number, the Data Bus hauls the cargo, and the Control Bus operates traffic lights telling devices whether to read or write. Socket type, chipset lanes, and bus widths decide what hardware can plug in and how fast components can talk.',
    definition:
      'The motherboard (system board) is a multi-layer printed circuit board (PCB) providing mechanical mounting, power delivery (VRM), clock generation, firmware (BIOS/UEFI), and electrical interconnections—via CPU socket, chipset, DIMM slots, PCIe expansion slots, storage headers, and I/O controllers—using the Address, Data, and Control system buses.',
    keyResults: [
      {
        formula: '$M_{\\text{max}} = 2^k \\text{ locations}$',
        condition: 'Byte-addressable memory capacity for a $k$-bit unidirectional Address Bus',
        units: 'bytes (e.g., $2^{32}\\text{ B} = 4\\text{ GiB}$)',
      },
      {
        formula: '$\\text{BW}_{\\text{bus}} = W_{\\text{data}} \\times f_{\\text{eff}}$',
        condition: 'Peak theoretical data bus bandwidth; $W_{\\text{data}}$ is bus width in bytes and $f_{\\text{eff}}$ is transfers per second',
        units: '$\\text{B/s}$ or $\\text{GB/s}$',
      },
      {
        formula: '$\\text{System Buses} = \\text{Address Bus (unidirectional)} + \\text{Data Bus (bidirectional)} + \\text{Control Bus}$',
        condition: 'Shared or point-to-point interconnects coordinating CPU, memory, and I/O',
        units: 'signal lines / bits',
      },
    ],
    derivation: [
      'Each line of an Address Bus carries a binary $0$ or $1$, so $k$ independent address lines generate $2^k$ unique binary addresses.',
      'In a byte-addressable architecture, each unique address selects $1\\text{ byte}$, fixing the upper architectural limit of physical addressable memory at $2^k\\text{ bytes}$.',
      'Meanwhile, a $w$-bit Data Bus transfers $W_{\\text{data}} = w/8\\text{ bytes}$ in parallel on every valid bus beat.',
      'Multiplying bytes per beat by the effective transfer rate $f_{\\text{eff}}$ (double the clock for DDR) gives peak theoretical bus bandwidth $\\text{BW}_{\\text{bus}} = (w/8) \\cdot f_{\\text{eff}}$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Addressable memory limit from address bus width',
        method: 'Compute $2^k$ bytes using powers of two ($2^{10}=1\\text{ KiB}, 2^{20}=1\\text{ MiB}, 2^{30}=1\\text{ GiB}$). If word-addressable ($b$ bytes/word), multiply locations by $b$.',
      },
      {
        pattern: 'Bus bandwidth calculation',
        method: 'Convert data bus width from bits to bytes ($\\div 8$) and multiply by effective transfer rate in $\\text{Hz}$ or $\\text{MT/s}$.',
      },
      {
        pattern: 'Component & firmware role matching',
        method: 'Distinguish BIOS/UEFI ROM + CMOS battery (boot firmware + RTC settings) from volatile DIMM slots, high-speed PCIe lanes, and chipset I/O hubs.',
      },
    ],
    workedExample: {
      title: 'Address Space & Peak Memory Bus Bandwidth Calculation',
      given: [
        'Byte-addressable motherboard with $k = 32$ address bus lines',
        'Data bus width $w = 64\\text{ bits}$ operating at effective rate $f_{\\text{eff}} = 1600\\text{ MT/s}$ ($1.6 \\times 10^9\\text{ transfers/s}$)',
      ],
      steps: [
        'Calculate maximum addressable bytes: $M_{\\text{max}} = 2^{32}\\text{ bytes} = 2^2 \\times 2^{30}\\text{ bytes} = 4\\text{ GiB}$.',
        'Convert data bus width to bytes per transfer: $W_{\\text{data}} = \\frac{64\\text{ bits}}{8} = 8\\text{ bytes/transfer}$.',
        'Multiply by effective transfer rate: $\\text{BW}_{\\text{bus}} = 8\\text{ B} \\times 1.6 \\times 10^9\\text{ s}^{-1} = 12.8 \\times 10^9\\text{ B/s} = 12.8\\text{ GB/s}$.',
      ],
      answer: 'The bus addresses up to $4\\text{ GiB}$ of physical memory and delivers $12.8\\text{ GB/s}$ peak bandwidth.',
    },
    commonMistakes: [
      {
        slip: 'Saying the Address Bus is bidirectional like the Data Bus.',
        correction: 'The CPU (or DMA master) drives addresses outward toward memory and I/O devices, making the Address Bus unidirectional from master to slave.',
      },
      {
        slip: 'Confusing BIOS/UEFI Flash memory with CMOS RAM powered by the coin-cell battery.',
        correction: 'BIOS/UEFI boot code sits in non-volatile Flash ROM (retained without any battery), whereas the coin cell powers the Real-Time Clock (RTC) and small CMOS configuration settings.',
      },
    ],
    examAnswerSkeleton: [
      'Define the motherboard as the main PCB hosting CPU socket, chipset, RAM DIMM slots, expansion slots (PCIe), storage connectors (SATA/M.2), power connectors, and rear I/O.',
      'Explain the three system buses: Address Bus (unidirectional, sets max memory $2^k$), Data Bus (bidirectional, sets word transfer width), and Control Bus (Read/Write, Clock, Interrupts).',
      'Describe BIOS/UEFI firmware and POST (Power-On Self-Test) executed before handing control to the OS bootloader.',
      'Contrast legacy Northbridge/Southbridge layout with modern CPU-integrated memory/PCIe controllers linked to a single PCH chipset.',
    ],
    checkYourself: [
      {
        q: 'How many address lines are required to directly address $64\\text{ MiB}$ of byte-addressable RAM?',
        a: 'Since $64\\text{ MiB} = 2^6 \\times 2^{20} = 2^{26}\\text{ bytes}$, the address bus needs $26$ lines.',
      },
      {
        q: 'What does POST verify during the first second after pressing the power button?',
        a: 'Power-On Self-Test checks critical motherboard subsystems—CPU, RAM, video adapter, and keyboard/boot storage—before UEFI/BIOS invokes the OS loader.',
      },
    ],
  },

  'cfet:0:5': {
    intuition:
      'Early calculators worked like fixed-function kitchen blenders: changing from arithmetic tables to ballistic trajectories meant unplugging and rewiring patch cords for days. John von Neumann’s breakthrough was treating the recipe itself just like the ingredients—storing program instructions as numbers inside the very same memory as data. That single insight enabled reprogrammable software, though sharing one hallway for both chefs and ingredients eventually creates a traffic jam called the Von Neumann bottleneck.',
    definition:
      'Von Neumann architecture (stored-program computer model) houses both binary instructions and data in a single unified read/write memory space, accessed sequentially by a CPU (Control Unit + ALU) over one shared system bus. Its structural limitation—where instruction fetches and data transfers compete for the same finite memory bandwidth—is the Von Neumann bottleneck.',
    keyResults: [
      {
        formula: '$\\text{Effective Throughput} \\le \\text{Memory Bus Bandwidth} - \\text{Instruction Fetch Traffic}$',
        condition: 'Single shared path between CPU and unified memory in pure Von Neumann design',
        units: '$\\text{B/s}$ or instructions/s',
      },
      {
        formula: '$U_{\\text{CPU}} = \\min\\!\\left(1,\\; \\frac{\\text{BW}_{\\text{bus}}}{\\text{Demand}_{\\text{inst}} + \\text{Demand}_{\\text{data}}}\\right)$',
        condition: 'Stall-free CPU utilization bounded by shared bus capacity',
        units: 'dimensionless fraction',
      },
    ],
    derivation: [
      'Consider a pure Von Neumann core demanding $B_{\\text{inst}}$ bytes/s for instruction fetches and $B_{\\text{data}}$ bytes/s for data loads/stores.',
      'Because instructions and data reside in the same unified RAM array behind a single Address/Data bus of capacity $\\text{BW}_{\\text{bus}}$, they cannot be transferred simultaneously on the same bus beat.',
      'Total memory traffic per second is $B_{\\text{inst}} + B_{\\text{data}}$.',
      'Whenever $B_{\\text{inst}} + B_{\\text{data}} > \\text{BW}_{\\text{bus}}$, the CPU stalls waiting on the bus, capping useful data rate at $\\text{BW}_{\\text{bus}} - B_{\\text{inst}}$ and creating the Von Neumann bottleneck.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Core tenets of the stored-program concept',
        method: 'Enumerate: (1) instructions and data share one linear memory, (2) contents are addressed by location without inherent type tags, (3) execution proceeds sequentially via PC unless altered by branch instructions.',
      },
      {
        pattern: 'Von Neumann bottleneck calculation',
        method: 'Compare total CPU byte demand (instruction fetch + operand load/store) against shared bus bandwidth $\\text{BW}_{\\text{bus}}$ and compute the utilization fraction or stall cycles.',
      },
    ],
    workedExample: {
      title: 'Quantifying the Von Neumann Bus Bottleneck',
      given: [
        'A processor core attempts to consume $1$ instruction ($4\\text{ B}$) and $1$ data word ($8\\text{ B}$) per cycle at $2.0\\text{ GHz}$',
        'Shared unified memory bus is $64\\text{ bits}$ ($8\\text{ B}$) wide operating at $800\\text{ MHz}$ ($8 \\times 10^8\\text{ transfers/s}$)',
      ],
      steps: [
        'Compute peak CPU demand: $(4 + 8)\\text{ B/cycle} \\times 2.0 \\times 10^9\\text{ cycles/s} = 24.0\\text{ GB/s}$.',
        'Compute shared bus bandwidth: $\\text{BW}_{\\text{bus}} = 8\\text{ B} \\times 8 \\times 10^8\\text{ s}^{-1} = 6.4\\text{ GB/s}$.',
        'Compute maximum sustainable CPU utilization: $U_{\\text{CPU}} = \\frac{6.4}{24.0} \\approx 0.267 = 26.7\\%$.',
        'Identify cause: over $73\\%$ of potential CPU cycles stall waiting on the single shared bus.',
      ],
      answer: 'The shared $6.4\\text{ GB/s}$ bus caps the $24.0\\text{ GB/s}$ core to just $26.7\\%$ peak utilization unless on-chip caches absorb most fetches.',
    },
    commonMistakes: [
      {
        slip: 'Saying Von Neumann machines cannot run compilers or treat data as code.',
        correction: 'Storing code and data in the same addressable RAM is precisely what lets compilers write machine instructions to memory and execute them—the exact strength of the stored-program design.',
      },
      {
        slip: 'Blaming the ALU for the Von Neumann bottleneck.',
        correction: 'The bottleneck lies in the shared memory interface and bus bandwidth between CPU and RAM, not inside the ALU logic gates.',
      },
    ],
    examAnswerSkeleton: [
      'State the stored-program principle: binary instructions and data occupy the same addressable read/write memory.',
      'Sketch the Von Neumann block diagram: Input -> CPU (CU + ALU + Registers) <-> Single Unified Memory -> Output.',
      'Trace sequential execution via PC and explain how self-modifying code, OS loaders, and compilers exploit unified storage.',
      'Define the Von Neumann bottleneck: single bus multiplexing instruction fetches and data traffic limits throughput.',
      'List modern mitigations: split L1 instruction/data caches, prefetchers, wide buses, and multi-channel DDR memory.',
    ],
    checkYourself: [
      {
        q: 'How does unified storage of instructions and data enable an operating system to launch new programs?',
        a: 'Because executable code is just bytes in memory, the OS loader reads binary instructions from disk into RAM like ordinary data and then sets the CPU’s PC to the entry address.',
      },
      {
        q: 'Why can a single bug in C (like a buffer overflow) corrupt control flow in a Von Neumann machine?',
        a: 'Because code, return addresses, and user data inhabit the same unified address space, writing past a data buffer can overwrite return pointers or inject executable bytes.',
      },
    ],
    beyondSyllabus: {
      label: 'Harvard Architecture vs Von Neumann Bottleneck',
      summary:
        'Pure Harvard architecture physically splits instruction memory and data memory onto two separate buses, letting the CPU fetch the next opcode in the exact same clock cycle it reads or writes an operand—eliminating Von Neumann bus contention at the cost of extra wiring and rigid code/data partitioning. Microcontrollers (like AVR and DSPs) often use pure Harvard layouts, whereas modern desktop and mobile CPUs adopt a **Modified Harvard** compromise: unified RAM holds everything outside the chip (Von Neumann flexibility), while on-chip **L1 Instruction Cache (L1i)** and **L1 Data Cache (L1d)** run on separate internal buses so the core feeds its pipeline without stalling.',
    },
  },

  'cfet:0:6': {
    intuition:
      'Think of giving cooking instructions at three abstraction levels. Machine language is shouting exact muscle contractions to the robot arm (`0101 1011`), assembly language uses short mnemonic labels (`ADD R1, R2`) translated one-for-one by an assembler, and a high-level language is writing a human-readable recipe (`total = price + tax`) where one sentence unfolds into dozens of elementary hardware steps. As abstraction rises, programmers gain speed and portability across different chips, while translation software handles the machine details.',
    definition:
      'Programming languages form a three-tier hierarchy by hardware abstraction: (1) Machine Language (1GL), raw binary opcodes and operands executed directly by a specific CPU ISA; (2) Assembly Language (2GL), symbolic mnemonics and labels mapped nearly 1:1 to machine code via an assembler; and (3) High-Level Languages (3GL+), human-oriented, hardware-independent syntax translated into target binaries by compilers or executed via interpreters.',
    keyResults: [
      {
        formula: '$\\text{High-Level Source} \\xrightarrow{\\text{Compiler}} \\text{Assembly} \\xrightarrow{\\text{Assembler}} \\text{Machine Code (0s \\& 1s)}$',
        condition: 'Standard ahead-of-time native build pipeline before linking',
        units: 'abstraction layers',
      },
      {
        formula: '$\\text{Expansion Factor: } 1 \\text{ HLL Statement} \\approx k \\text{ Machine Instructions } (k \\ge 1)$',
        condition: 'High-level constructs unroll into multiple load/ALU/store instructions',
        units: 'instructions per statement',
      },
    ],
    derivation: [
      'A CPU decoder circuit only recognizes fixed-width binary bit patterns (e.g., opcode bits plus register specifier bits).',
      'Replacing raw bitfields like `0001` with readable tokens like `ADD` creates assembly language; an assembler performs symbol-table lookup to emit exact binary words with nearly $1:1$ correspondence.',
      'High-level statements express algebraic expressions, loops, and typed structures independent of register names or memory layouts.',
      'A compiler lowers each HLL statement into target assembly instructions (`LOAD`, `ADD`, `STORE`), which the assembler converts to object machine code and the linker resolves into a runnable executable.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparison matrix across 1GL, 2GL, and 3GL',
        method: 'Compare across four axes: readability, hardware portability, execution speed/control, and required translator (none vs assembler vs compiler/interpreter).',
      },
      {
        pattern: 'Identifying translator role (Assembler vs Linker vs Loader)',
        method: 'Assembler converts `.asm` mnemonics to object code (`.o`/`.obj`); Linker merges object files and libraries resolving external symbols into an executable; Loader copies the executable into RAM and sets PC.',
      },
    ],
    workedExample: {
      title: 'Lowering One HLL Statement Through Assembly to Machine Code',
      given: [
        'High-level statement: `sum = a + b;` where variables `a`, `b`, `sum` sit at byte addresses `0x20`, `0x24`, `0x28`',
        'Toy 16-bit ISA: `LOAD R, addr` = opcode `0001`, `ADD Rd, Rs` = opcode `0010`, `STORE addr, R` = opcode `0011`',
      ],
      steps: [
        'Compiler generates 4 assembly instructions: `LOAD R1, [0x20]`, `LOAD R2, [0x24]`, `ADD R1, R2`, `STORE [0x28], R1`.',
        'Assembler encodes `LOAD R1, [0x20]` ($R_1 = 0001_2$, addr $= 00100000_2$) -> `0001 0001 00100000` (`0x1120`).',
        'Assembler encodes `LOAD R2, [0x24]` -> `0001 0010 00100100` (`0x1224`).',
        'Assembler encodes `ADD R1, R2` -> `0010 0001 0010 0000` (`0x2120`), and `STORE [0x28], R1` -> `0011 0001 00101000` (`0x3128`).',
        'Compute binary code footprint: $4 \\text{ instructions} \\times 2\\text{ bytes} = 8\\text{ bytes}$.',
      ],
      answer: 'One HLL line expands into $4$ assembly instructions and $8\\text{ bytes}$ (`0x1120, 0x1224, 0x2120, 0x3128`) of machine code.',
    },
    commonMistakes: [
      {
        slip: 'Claiming assembly language is portable across different CPU families.',
        correction: 'Assembly is tied directly to a processor’s Instruction Set Architecture (e.g., x86 assembly will not assemble or run natively on an ARM microcontroller).',
      },
      {
        slip: 'Treating machine language as slower than high-level code.',
        correction: 'Machine language is already native binary requiring zero runtime translation; compiled HLL programs only match or approach well-tuned machine code once optimized.',
      },
    ],
    examAnswerSkeleton: [
      'Define Machine Language (binary, CPU-native, error-prone, non-portable, no translator needed).',
      'Define Assembly Language (mnemonics like `MOV`, `ADD`, symbolic labels, ISA-specific, translated by Assembler).',
      'Define High-Level Languages (English-like syntax, portable across ISAs, rich data abstractions, translated by Compiler/Interpreter).',
      'Trace the build chain: Source -> Compiler -> Assembly -> Assembler -> Object Code -> Linker -> Executable -> Loader -> RAM.',
      'Summarize trade-offs: programmer productivity and portability grow upward; direct hardware control peaks downward.',
    ],
    checkYourself: [
      {
        q: 'Why do device drivers and bootloaders occasionally still contain small blocks of assembly language?',
        a: 'Bootstrapping before RAM/stack setup and accessing privileged CPU control registers or exact cycle timing require ISA instructions that standard C syntax cannot express directly.',
      },
      {
        q: 'Which software tool resolves library calls like `printf` across separate compiled object files?',
        a: 'The Linker binds unresolved symbol references across object files and standard libraries into a single executable binary.',
      },
    ],
  },

  'cfet:0:7': {
    intuition:
      'Translating a foreign speech works in two distinct ways. You can hand the entire script to a translator beforehand so they publish a fluent local booklet—slow up front, yet every reader later flies through the finished text at top speed (Compiler). Or you can hire a live simultaneous translator standing beside the podium translating sentence by sentence as the speaker talks—zero preparation wait, immediate error feedback if a sentence makes no sense, yet slower overall delivery (Interpreter).',
    definition:
      'A Compiler is a language processor that translates an entire high-level source program into target machine (or bytecode) code ahead of execution, reporting syntax and semantic errors together before running. An Interpreter parses and executes source code (or intermediate bytecode) statement-by-statement at runtime without emitting a standalone native binary.',
    keyResults: [
      {
        formula: '$T_{\\text{compiled}}(N) = T_{\\text{compile}} + N \\cdot T_{\\text{native}}$',
        condition: 'Total wall time for building once and running a workload loop $N$ times',
        units: '$\\text{ms}$ or $\\text{s}$',
      },
      {
        formula: '$T_{\\text{interpreted}}(N) = N \\cdot T_{\\text{interp}}$',
        condition: 'Interpreter incurs zero ahead-of-time compile delay ($T_{\\text{compile}} = 0$), with $T_{\\text{interp}} > T_{\\text{native}}$',
        units: '$\\text{ms}$ or $\\text{s}$',
      },
      {
        formula: '$N^* = \\left\\lceil \\frac{T_{\\text{compile}}}{T_{\\text{interp}} - T_{\\text{native}}} \\right\\rceil$',
        condition: 'Break-even iteration count above which compilation outperforms pure interpretation',
        units: 'iterations',
      },
    ],
    derivation: [
      'A compiler executes six structured phases—Lexical Analysis (tokens), Syntax Analysis (parse tree), Semantic Analysis (types/scopes), Intermediate Code Generation, Optimization, and Target Code Generation—incurring upfront cost $T_{\\text{compile}}$.',
      'Once produced, the optimized native executable runs directly on hardware at $T_{\\text{native}}$ per iteration.',
      'An interpreter skips target code emission ($T_{\\text{compile}} = 0$) but re-evaluates dispatch and execution overhead on every statement, costing $T_{\\text{interp}}$ per iteration.',
      'Equating total durations $T_{\\text{compile}} + N^* T_{\\text{native}} = N^* T_{\\text{interp}}$ solves for the crossover count $N^* = T_{\\text{compile}} / (T_{\\text{interp}} - T_{\\text{native}})$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Side-by-side comparison of Compiler vs Interpreter',
        method: 'Contrast translation unit (whole program vs statement-by-statement), output artifact (object/binary file vs none), runtime speed, memory overhead, error reporting, and debugging ease.',
      },
      {
        pattern: 'Break-even performance calculation',
        method: 'Compute $T_{\\text{compiled}}(N)$ and $T_{\\text{interpreted}}(N)$ and solve $T_{\\text{compile}} + N T_{\\text{native}} = N T_{\\text{interp}}$.',
      },
      {
        pattern: 'Hybrid VM/JIT architecture (Java, Python, JS)',
        method: 'Explain how source compiles to platform-neutral bytecode first, then a Virtual Machine interprets or Just-In-Time (JIT) compiles hot loops to native machine code.',
      },
    ],
    workedExample: {
      title: 'Break-Even Execution Cost: Compiled vs Interpreted Loop',
      given: [
        'Ahead-of-time compilation time $T_{\\text{compile}} = 450\\text{ ms}$',
        'Compiled native loop iteration time $T_{\\text{native}} = 0.02\\text{ ms}$',
        'Pure interpreter iteration time $T_{\\text{interp}} = 0.50\\text{ ms}$',
      ],
      steps: [
        'Compare at $N = 100$ iterations: Compiled $= 450 + 100(0.02) = 452\\text{ ms}$; Interpreted $= 100(0.50) = 50\\text{ ms}$ (interpreter finishes $9.04\\times$ sooner).',
        'Solve break-even point $N^*$: $450 + 0.02 N^* = 0.50 N^* \\implies 0.48 N^* = 450 \\implies N^* = 937.5$.',
        'At $N = 938$ iterations, compilation breaks even; evaluate $N = 10{,}000$ iterations.',
        'Compiled at $10{,}000$: $450 + 10{,}000(0.02) = 650\\text{ ms}$; Interpreted at $10{,}000$: $10{,}000(0.50) = 5{,}000\\text{ ms}$.',
        'Speedup at $10{,}000$ iterations: $\\frac{5{,}000}{650} \\approx 7.69\\times$ faster for compiled execution.',
      ],
      answer: 'Break-even occurs at $938$ iterations; below $938$ the interpreter wins, while at $10{,}000$ iterations the compiler runs $7.69\\times$ faster.',
    },
    commonMistakes: [
      {
        slip: 'Saying compilers detect runtime logic bugs like division by zero better than interpreters.',
        correction: 'Compilers only list static compile-time errors (syntax/type mismatches) together; runtime errors (null pointers, divide-by-zero) surface only during execution.',
      },
      {
        slip: 'Claiming Python or Java has zero compilation step.',
        correction: 'Java (`javac`) and CPython both compile source code into intermediate bytecode (`.class` / `.pyc`) first before the JVM or Python VM interprets or JIT-compiles it.',
      },
    ],
    examAnswerSkeleton: [
      'Define Compiler (whole-program ahead-of-time translator producing executable binary) and Interpreter (line/statement-by-statement runtime executor).',
      'Compare across 6 structured criteria: unit of translation, intermediate output, execution speed, error detection, memory needed at runtime, and portability.',
      'Cite concrete examples: C, C++, Rust (compiled); bash, classic BASIC (interpreted); Java, C#, modern JS (hybrid bytecode + JIT).',
      'Explain why compiled binaries require a target-specific build whereas an interpreter lets identical source scripts run wherever the interpreter exists.',
    ],
    checkYourself: [
      {
        q: 'Why does a compiled C program use less RAM during execution than an interpreted script?',
        a: 'The compiler itself is no longer resident in memory once the standalone machine binary runs, whereas an interpreter must stay loaded alongside the source/AST.',
      },
      {
        q: 'How does JIT (Just-In-Time) compilation combine the strengths of both approaches?',
        a: 'It starts fast via interpretation or lightweight bytecode execution, profiles which loops run thousands of times, and compiles only those hot paths into native machine code on the fly.',
      },
    ],
  },

  'cfet:1:0': {
    intuition:
      'Any positional number system works like an odometer whose dials carry $r$ symbols instead of ten. In base $10$, each dial turn to the left multiplies digit weight by $10$; in binary ($r=2$), each step left merely doubles weight; in hexadecimal ($r=16$), each step multiplies by $16$. Once you grasp that every digit $d_i$ simply scales $r^i$, every radix—binary, octal, decimal, or hex—obeys one identical summation rule.',
    definition:
      'A positional radix-$r$ number system represents a real number using an ordered sequence of digits $d_i \\in \\{0, 1, \\dots, r - 1\\}$ split by a radix point into $n$ integer positions and $m$ fractional positions, where each digit contributes $d_i \\cdot r^i$ to the total value.',
    keyResults: [
      {
        formula: '$N_r = \\sum_{i=-m}^{n-1} d_i \\cdot r^i = d_{n-1} r^{n-1} + \\dots + d_0 r^0 + d_{-1} r^{-1} + \\dots + d_{-m} r^{-m}$',
        condition: 'Valid for any integer radix $r \\ge 2$ with $0 \\le d_i \\le r - 1$',
        units: 'decimal value in base $10$',
      },
      {
        formula: '$N_{\\max}(n, r) = r^n - 1, \\qquad \\text{Count} = r^n$',
        condition: 'Maximum unsigned integer and total distinct combinations across $n$ integer digits in base $r$',
        units: 'states / combinations',
      },
      {
        formula: '$\\text{Base Alphabet: } r=2 \\{0,1\\},\\; r=8 \\{0..7\\},\\; r=10 \\{0..9\\},\\; r=16 \\{0..9, A..F\\}$',
        condition: 'Letters $A$–$F$ represent decimal values $10$–$15$ in hexadecimal',
        units: 'symbols',
      },
    ],
    derivation: [
      'Take an unsigned $n$-digit integer $(d_{n-1}\\dots d_1 d_0)_r$ with radix $r \\ge 2$.',
      'Counting upward from $0$ adds $1$ at $r^0$; whenever a position reaches $r$, it resets to $0$ and propagates carry $+1$ to weight $r^{i+1}$.',
      'Position $i$ therefore carries $r$ times the weight of position $i-1$, producing geometric weights $r^0, r^1, \\dots, r^{n-1}$ left of the radix point and $r^{-1}, r^{-2}, \\dots, r^{-m}$ right of the radix point.',
      'Summing all weighted digits yields $N = \\sum_{i=-m}^{n-1} d_i r^i$; setting every integer digit to its maximum $(r - 1)$ evaluates the finite geometric series $(r-1)\\sum_{i=0}^{n-1} r^i = r^n - 1$.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Radix-$r$ expansion to decimal',
        method: 'Multiply each digit by $r^i$ (with $i \\ge 0$ left of radix point and $i < 0$ right of radix point) and sum the terms.',
      },
      {
        pattern: 'Unknown base $r$ equation',
        method: 'Verify every digit satisfies $d_i < r$, expand both sides into polynomial equations in $r$, solve the quadratic/linear equation, and keep the positive integer root exceeding $\\max(d_i)$.',
      },
      {
        pattern: 'Bit/digit capacity sizing',
        method: 'Find smallest $n$ such that $r^n \\ge K$ (e.g., $n = \\lceil \\log_2 K \\rceil$ bits to encode $K$ distinct states).',
      },
    ],
    workedExample: {
      title: 'Solving for Unknown Radix and Expanding Hexadecimal Fractions',
      given: [
        'Part A: Determine the radix $r$ satisfying $(213)_r = (81)_{10}$',
        'Part B: Evaluate $(3A.4)_{16}$ in base $10$',
      ],
      steps: [
        'Part A constraint: Since digits include $3$, we require integer $r > 3$.',
        'Expand $(213)_r$: $2r^2 + 1r^1 + 3r^0 = 81 \\implies 2r^2 + r - 78 = 0$.',
        'Factor quadratic: $(2r + 13)(r - 6) = 0 \\implies r = 6$ or $r = -6.5$. Reject negative root; accept $r = 6$.',
        'Verify: $2(36) + 1(6) + 3 = 72 + 6 + 3 = 81_{10}$.',
        'Part B expansion: $(3A.4)_{16} = 3 \\times 16^1 + 10 \\times 16^0 + 4 \\times 16^{-1} = 48 + 10 + 0.25 = 58.25_{10}$.',
      ],
      answer: 'The unknown radix is $r = 6$, and $(3A.4)_{16} = (58.25)_{10}$.',
    },
    commonMistakes: [
      {
        slip: 'Assigning positional index $1$ instead of $0$ to the rightmost integer digit.',
        correction: 'The units place immediately left of the radix point always carries weight $r^0 = 1$, and the first fractional place carries $r^{-1} = 1/r$.',
      },
      {
        slip: 'Allowing invalid digits like `8` in octal (`(28)_8`) or accepting a root $r \\le \\max(d_i)$.',
        correction: 'Every digit in base $r$ must strictly satisfy $0 \\le d_i \\le r - 1$.',
      },
    ],
    examAnswerSkeleton: [
      'Define a positional number system via its base/radix $r$ and allowed digit alphabet $\\{0, \\dots, r-1\\}$.',
      'State the universal weighted expansion $N = \\sum_{i=-m}^{n-1} d_i r^i$.',
      'Summarize the four computing bases: Binary ($2$), Octal ($8$), Decimal ($10$), and Hexadecimal ($16$, using $A$–$F$ for $10$–$15$).',
      'Explain why computers rely on binary physically (two high-noise-margin voltage states) and hexadecimal human shorthand ($4\\text{ bits/digit}$).',
    ],
    checkYourself: [
      {
        q: 'How many distinct unsigned integers can $10$ binary bits represent, and what is the largest?',
        a: '$2^{10} = 1{,}024$ values, spanning $0$ to $2^{10} - 1 = 1{,}023$.',
      },
      {
        q: 'Why is $(47.8)_8$ invalid notation?',
        a: 'Base $8$ permits only digits $0$ through $7$, so the digit `8` cannot appear in an octal literal.',
      },
    ],
  },

  'cfet:1:1': {
    intuition:
      'Think of packing an amount of money into coin denominations of $1, 2, 4, 8, 16, \\dots$ using at most one coin of each size. Repeatedly dividing the integer part by $2$ peels off the $1$-coin first (odd vs even remainder), then the $2$-coin, $4$-coin, and so on upward to the MSB. For the fractional tail, multiplying by $2$ shifts the first half-unit ($0.5$) across the decimal point into the integer column, repeating step by step until the fraction vanishes or cycles.',
    definition:
      'Decimal-to-binary conversion splits a real number into integer and fractional components: the integer part converts by repeated division by $2$ collecting remainders bottom-up (LSB to MSB), while the fractional part converts by repeated multiplication by $2$ collecting integer carries top-down. Binary-to-decimal evaluates the positional sum $\\sum b_i 2^i$.',
    keyResults: [
      {
        formula: '$(N_{\\text{int}})_{10} \\xrightarrow{\\div 2} (b_{n-1}\\dots b_1 b_0)_2 \\quad (\\text{remainders read bottom-up})$',
        condition: 'Divide quotient by $2$ until quotient $= 0$; first remainder is LSB ($2^0$)',
        units: 'binary bits',
      },
      {
        formula: '$(0.F)_{10} \\xrightarrow{\\times 2} (0.b_{-1}b_{-2}\\dots)_2 \\quad (\\text{integer carries read top-down})$',
        condition: 'Stops only when fractional residue reaches $0.0$; otherwise periodic/truncated at $m$ bits with max truncation error $< 2^{-m}$',
        units: 'fractional binary bits',
      },
      {
        formula: '$\\text{Terminating Condition: } 0.F = \\frac{p}{2^k} \\text{ in lowest terms}$',
        condition: 'A decimal fraction terminates in binary iff its reduced denominator has only prime factor $2$',
        units: 'exactness criterion',
      },
    ],
    derivation: [
      'Write any positive integer as $N = 2q_0 + b_0$, where $b_0 \\in \\{0, 1\\}$ is the remainder upon dividing by $2$ and $q_0 = \\lfloor N/2 \\rfloor$.',
      'Recursively expand $q_0 = 2q_1 + b_1$, yielding $N = b_0 + 2 b_1 + 2^2 b_2 + \\dots$, proving the remainders equal the exact binary digits from LSB to MSB.',
      'For fraction $f \\in [0, 1)$, write $f = b_{-1} 2^{-1} + b_{-2} 2^{-2} + \\dots$; multiplying by $2$ yields $2f = b_{-1} + (b_{-2} 2^{-1} + \\dots)$, separating $b_{-1} = \\lfloor 2f \\rfloor$ as the integer part.',
      'Repeating multiplication on the remaining fractional part $\{2f\}$ extracts $b_{-2}, b_{-3}, \\dots$ from MSB-fraction downward; if the reduced denominator contains a factor like $5$ (e.g., $0.1_{10} = 1/10$), the fraction never reaches $0$ and becomes an infinite repeating binary sequence ($0.000110011\\dots_2$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mixed decimal integer + fraction to binary',
        method: 'Convert the integer part via repeated $\\div 2$ (remainders bottom-up) and the fractional part via repeated $\\times 2$ (integer parts top-down), then rejoin at the binary point.',
      },
      {
        pattern: 'Non-terminating binary fraction precision',
        method: 'Stop once the requested bit precision $m$ is reached or a repeating cycle appears, noting whether rounding or truncation applies (e.g., $0.2_{10} = 0.\\overline{0011}_2$).',
      },
      {
        pattern: 'Mixed binary to decimal',
        method: 'Sum positive powers $2^0, 2^1, \\dots$ where integer bits equal $1$, and negative powers $0.5, 0.25, 0.125, 0.0625, \\dots$ where fractional bits equal $1$.',
      },
    ],
    workedExample: {
      title: 'Bidirectional Decimal and Binary Mixed-Number Conversion',
      given: [
        'Part A: Convert $(157.625)_{10}$ into binary',
        'Part B: Convert $(1101011.1011)_2$ back into decimal',
      ],
      steps: [
        'Part A integer ($157 \\div 2$ trace): $157=2(78)+1$, $78=2(39)+0$, $39=2(19)+1$, $19=2(9)+1$, $9=2(4)+1$, $4=2(2)+0$, $2=2(1)+0$, $1=2(0)+1$.',
        'Read remainders bottom-up: $(157)_{10} = 10011101_2$ (Verify: $128+16+8+4+1 = 157$).',
        'Part A fraction ($0.625 \\times 2$ trace): $0.625 \\times 2 = 1.25$ (bit $1$, rem $0.25$); $0.25 \\times 2 = 0.50$ (bit $0$, rem $0.50$); $0.50 \\times 2 = 1.00$ (bit $1$, rem $0.00$, stops).',
        'Read integer bits top-down: $(0.625)_{10} = .101_2 \\implies (157.625)_{10} = (10011101.101)_2$.',
        'Part B integer: $64 + 32 + 0 + 8 + 0 + 2 + 1 = 107$.',
        'Part B fraction: $1(2^{-1}) + 0(2^{-2}) + 1(2^{-3}) + 1(2^{-4}) = 0.5 + 0.125 + 0.0625 = 0.6875 \\implies (107.6875)_{10}$.',
      ],
      answer: '$(157.625)_{10} = (10011101.101)_2$, and $(1101011.1011)_2 = (107.6875)_{10}$.',
    },
    commonMistakes: [
      {
        slip: 'Reading fractional bits bottom-up or integer remainders top-down.',
        correction: 'Integer remainders go **bottom-up** (last remainder is MSB), while fractional carries go **top-down** (first carry is $2^{-1}$).',
      },
      {
        slip: 'Multiplying the entire $1.25$ by $2$ instead of stripping the integer `1` first.',
        correction: 'Record the integer part (`1`) and multiply **only** the remaining fractional part (`0.25`) by $2$ at the next step.',
      },
    ],
    examAnswerSkeleton: [
      'State the split strategy: treat integer and fractional components separately around the radix point.',
      'Detail integer conversion: repeated division by $2$ until quotient reaches $0$, collecting remainders bottom-up.',
      'Detail fractional conversion: repeated multiplication by $2$, extracting integer bits top-down until fraction hits $0$ or target precision.',
      'State the reverse binary-to-decimal positional rule: $\\sum b_i 2^i$.',
      'Note why values like $0.1_{10}$ repeat infinitely in binary ($0.000110011\\dots_2$) and cause floating-point rounding discrepancy.',
    ],
    checkYourself: [
      {
        q: 'Without converting, why does $(0.3)_{10}$ fail to terminate exactly in binary?',
        a: 'Because $0.3 = 3/10$, whose reduced denominator $10 = 2 \\times 5$ contains a prime factor of $5$ rather than strictly powers of $2$.',
      },
      {
        q: 'Convert $(0.375)_{10}$ to binary.',
        a: '$0.375 \\times 2 = 0.75$ ($0$), $0.75 \\times 2 = 1.50$ ($1$), $0.50 \\times 2 = 1.00$ ($1$), giving $(0.011)_2$.',
      },
    ],
  },

  'cfet:1:2': {
    intuition:
      'Long strings of bits like `110101101011` exhaust human eyes within seconds, yet converting through base $10$ every time is needless work. Because $8 = 2^3$ and $16 = 2^4$, octal and hexadecimal are nothing more than binary packaged in neat 3-bit and 4-bit bundles. Grouping outward from the radix point turns a 16-bit binary word into four crisp hex characters instantly, with zero division required.',
    definition:
      'Because $8 = 2^3$ and $16 = 2^4$, every octal digit encodes exactly $3$ binary bits and every hexadecimal digit encodes exactly $4$ binary bits. Conversions among binary, octal, and hexadecimal use direct bit grouping (padding zeros outward away from the radix point) and direct octal $\\leftrightarrow$ binary $\\leftrightarrow$ hex bridging.',
    keyResults: [
      {
        formula: '$1 \\text{ Octal Digit} \\iff 3 \\text{ Bits } (2^3 = 8); \\qquad 1 \\text{ Hex Digit} \\iff 4 \\text{ Bits } (2^4 = 16)$',
        condition: 'Exact one-to-one mapping with zero rounding loss',
        units: 'bits per digit',
      },
      {
        formula: '$\\text{Padding Rule: Pad } 0\\text{s on the LEFT of integer part and on the RIGHT of fractional part}$',
        condition: 'Preserves positional powers $2^0, 2^1, \\dots$ and $2^{-1}, 2^{-2}, \\dots$ around the radix point',
        units: 'binary group alignment',
      },
      {
        formula: '$\\text{Octal} \\xleftrightarrow{3\\text{-bit unpack}} \\text{Binary} \\xleftrightarrow{4\\text{-bit pack}} \\text{Hexadecimal}$',
        condition: 'Standard two-step bridge between base $8$ and base $16$ without decimal arithmetic',
        units: 'radix equivalence',
      },
    ],
    derivation: [
      'Group any binary expansion $(b_{3k-1}\\dots b_0)_2$ into blocks of three bits: $\\sum_{j=0}^{k-1} (4b_{3j+2} + 2b_{3j+1} + b_{3j}) (2^3)^j$.',
      'Since $0 \\le 4b_{3j+2} + 2b_{3j+1} + b_{3j} \\le 7$, each 3-bit triple is directly a valid base-$8$ digit $o_j$ multiplying $8^j$.',
      'Identically, grouping by four bits yields $\\sum_{j=0}^{m-1} (8b_{4j+3} + 4b_{4j+2} + 2b_{4j+1} + b_{4j}) (2^4)^j$, where each 4-bit nibble lies in $[0, 15]$, directly producing a base-$16$ digit multiplying $16^j$.',
      'Because $16$ is not a power of $8$, direct octal $\\leftrightarrow$ hex conversion unpacks through binary as the common base-$2$ bridge.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Binary with fraction to Octal and Hex',
        method: 'Start at the radix point: group integer bits right-to-left (pad leading `0`s) and fractional bits left-to-right (pad trailing `0`s) in $3$s for octal or $4$s for hex.',
      },
      {
        pattern: 'Hexadecimal to Octal (or Octal to Hexadecimal)',
        method: 'Expand each source digit into fixed-width binary ($4$ bits/hex or $3$ bits/octal), keep the radix point fixed, then re-group in the target block size.',
      },
    ],
    workedExample: {
      title: 'Binary, Octal, and Hexadecimal Fractional Conversions',
      given: [
        'Part A: Convert $(1110101101.10111)_2$ to Octal and Hexadecimal',
        'Part B: Convert $(5B7.A)_{16}$ to Binary and Octal',
      ],
      steps: [
        'Part A to Octal (3-bit groups outward from `.`): integer `001 110 101 101` = `1 6 5 5`; fraction `.101 110` = `.5 6` $\\implies (1655.56)_8$.',
        'Part A to Hex (4-bit groups outward from `.`): integer `0011 1010 1101` = `3 A D`; fraction `.1011 1000` = `.B 8` $\\implies (3AD.B8)_{16}$.',
        'Part B to Binary (4 bits/hex digit): `5`=`0101`, `B`($11$)=`1011`, `7`=`0111`, `.A`($10$)=`.1010` $\\implies (10110110111.101)_2$.',
        'Part B Binary to Octal (3-bit groups): integer `010 110 110 111` = `2 6 6 7`; fraction `.101` = `.5` $\\implies (2667.5)_8$.',
      ],
      answer: '$(1110101101.10111)_2 = (1655.56)_8 = (3AD.B8)_{16}$; and $(5B7.A)_{16} = (10110110111.101)_2 = (2667.5)_8$.',
    },
    commonMistakes: [
      {
        slip: 'Padding fractional bits on the left instead of the right (writing `.11` as `.011 = 3` instead of `.110 = 6` in octal).',
        correction: 'Trailing zeros after a fraction never change value ($0.11_2 = 0.110_2 = 0.75_{10}$), whereas inserting leading zeros shifts every bit down by $2^{-1}$!',
      },
      {
        slip: 'Grouping integer bits from the left edge instead of outward from the radix point.',
        correction: 'Always anchor your grouping at the radix point so the rightmost integer group aligns with $2^0$.',
      },
    ],
    examAnswerSkeleton: [
      'State the mathematical identity: $8 = 2^3$ ($1$ octal digit $= 3$ bits) and $16 = 2^4$ ($1$ hex digit $= 4$ bits).',
      'Give the outward padding rule from the radix point (pad left for integer, pad right for fraction).',
      'Present the $0$–$15$ ($0$–$F$) hexadecimal nibble lookup table cleanly.',
      'Show the two-step bridge rule: Octal $\\leftrightarrow$ Binary $\\leftrightarrow$ Hexadecimal.',
    ],
    checkYourself: [
      {
        q: 'Why can `.10111_2` not simply be read as `.B7` in hexadecimal?',
        a: 'The second nibble `.1...` is missing three trailing bits; padding right yields `.1011 1000_2`, which equals `.B8`, not `.B7`.',
      },
      {
        q: 'Convert $(74)_8$ directly to hexadecimal via binary.',
        a: '$(74)_8 = 111\\,100_2 = 0011\\,1100_2 = (3C)_{16}$.',
      },
    ],
    beyondSyllabus: {
      label: 'IEEE 754 Single-Precision (32-bit) Floating-Point Anatomy',
      summary:
        'Real numbers spanning tiny fractions to astronomical magnitudes are encoded in hardware using **IEEE 754 single precision** ($32\\text{ bits} = 8$ hex digits): **$1$ Sign bit $S$** ($0$ positive, $1$ negative), **$8$ Biased Exponent bits $E$** (excess-$127$, so normal exponent is $e = E - 127$ for $1 \\le E \\le 254$), and **$23$ explicit Fraction bits $F$** representing normalized significand $1.F_2$ via an implicit hidden leading `1`. The value is $(-1)^S \\times (1 + F) \\times 2^{E - 127}$. For example, $-13.25_{10} = -1101.01_2 = -1.10101_2 \\times 2^3$ gives $S = 1$, $E = 127 + 3 = 130 = 10000010_2$, and $F = 1010100\\dots0_2$, packing cleanly into the $8$-digit hex word `0xC1540000`. Special codes $E=0$ denote zero/subnormals, and $E=255$ denote $\\pm\\infty$ or `NaN`.',
    },
  },

  'cfet:1:3': {
    intuition:
      'Binary addition and subtraction follow the exact schoolbook column rules you already know for base $10$, except carrying or borrowing happens at $2$ instead of $10$. Whenever two bits sum to $2$, write `0` and carry `1` left; whenever you subtract `1` from `0`, borrow `1` worth $2$ ($10_2$) from the next higher non-zero column. Mastering raw binary carry and borrow lays the mechanical foundation for half adders, full adders, and complement ALU circuits.',
    definition:
      'Unsigned binary addition and subtraction operate bitwise from LSB to MSB using four addition identities ($0+0=0$, $0+1=1$, $1+0=1$, $1+1=10_2$) and four subtraction identities ($0-0=0$, $1-0=1$, $1-1=0$, $0-1=1$ with borrow $1$ from the next higher bit).',
    keyResults: [
      {
        formula: '$A + B + C_{\\text{in}} \\implies S = A \\oplus B \\oplus C_{\\text{in}}, \\quad C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B)$',
        condition: 'Full-adder truth equations per bit column ($1+1+1 = 11_2$ gives $S=1, C_{\\text{out}}=1$)',
        units: 'binary bits',
      },
      {
        formula: '$A - B - B_{\\text{in}} \\implies D = A \\oplus B \\oplus B_{\\text{in}}, \\quad B_{\\text{out}} = \\overline{A}B + B_{\\text{in}}(\\overline{A \\oplus B})$',
        condition: 'Unsigned direct subtraction assumes $A \\ge B$; if $A < B$, final borrow $B_{\\text{out}}=1$ signals negative difference $-(B - A)$',
        units: 'binary bits',
      },
      {
        formula: 'Unsigned Addition Overflow ($n$-bit register): $C_{\\text{out}}(\\text{MSB}) = 1$',
        condition: 'For fixed $n$-bit unsigned arithmetic, a carry out of bit $n-1$ means true sum $\\ge 2^n$',
        units: 'carry flag $C$',
      },
    ],
    derivation: [
      'In column $i$, each bit carries weight $2^i$. Adding $1 + 1$ produces value $2 \\cdot 2^i = 1 \\cdot 2^{i+1} + 0 \\cdot 2^i$, i.e., sum bit $0$ and carry $1$ into column $i+1$.',
      'Adding three $1$s ($1 + 1 + C_{\\text{in}}$) yields $3 \\cdot 2^i = 1 \\cdot 2^{i+1} + 1 \\cdot 2^i$, giving sum bit $1$ and carry $1$.',
      'In subtraction, $0 - 1$ borrows $1$ unit from column $i+1$, injecting value $2 \\cdot 2^i = (10)_2$ into column $i$ so $(10)_2 - 1 = 1$; if column $i+1$ is `0`, the borrow cascades left until reaching a `1` (turning that `1` to `0` and all intermediate `0`s to `1`s).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Multi-bit binary addition with three carries',
        method: 'Align bits at LSB, evaluate column sums ($0, 1, 10_2, 11_2$), keep track of carries carefully, and cross-check by converting operands and sum to decimal.',
      },
      {
        pattern: 'Direct borrow subtraction (including cascading borrows across zeros)',
        method: 'Verify $A \\ge B$ first (if $A < B$, compute $-(B - A)$), borrow across consecutive zeros carefully turning intermediate `0`s into `1`s, and verify in decimal.',
      },
    ],
    workedExample: {
      title: 'Binary Addition & Cascading-Borrow Subtraction',
      given: [
        'Part A (Addition): $101101_2 + 011011_2$',
        'Part B (Subtraction): $110010_2 - 010111_2$',
      ],
      steps: [
        'Part A column trace (LSB bit 0 to MSB bit 5): bit 0: $1+1=0$ (carry $1$); bit 1: $0+1+1=0$ (carry $1$); bit 2: $1+0+1=0$ (carry $1$).',
        'Continue Part A: bit 3: $1+1+1=1$ (carry $1$); bit 4: $0+1+1=0$ (carry $1$); bit 5: $1+0+1=0$ (carry $1$) $\\implies 1001000_2$.',
        'Verify Part A: $45 + 27 = 72 = 64 + 8 = 1001000_2$.',
        'Part B subtraction ($50_{10} - 23_{10}$): bit 0: $0 - 1$ borrows from bit 1 ($1 \\to 0$), giving $10_2 - 1 = 1$.',
        'Bit 1 now has $0 - 1$: bits 2 and 3 are `0`, so borrow from bit 4 ($1 \\to 0$), flipping bits 3 and 2 to `1` and bit 1 to $10_2$: $10_2 - 1 = 1$.',
        'Continue Part B: bit 2: $1 - 1 = 0$; bit 3: $1 - 0 = 1$; bit 4: $0 - 1$ borrows from bit 5 ($1 \\to 0$), $10_2 - 1 = 1$; bit 5: $0 - 0 = 0 \\implies 011011_2$.',
        'Verify Part B: $16 + 8 + 2 + 1 = 27 = 50 - 23$.',
      ],
      answer: '$101101_2 + 011011_2 = 1001000_2$ ($72_{10}$), and $110010_2 - 010111_2 = 011011_2$ ($27_{10}$).',
    },
    commonMistakes: [
      {
        slip: 'Borrowing across a zero and leaving that intermediate `0` unchanged instead of turning it into `1`.',
        correction: 'In base $2$, borrowing from `100` leaves `011` behind plus `10` at the borrowing column—just as borrowing from `100` in decimal leaves `099` plus `10`.',
      },
      {
        slip: 'Writing $1 + 1 + 1 = 0$ carry $1$ instead of $1$ carry $1$.',
        correction: 'Three $1$s sum to $3_{10} = 11_2$: sum bit $= 1$ and carry-out $= 1$.',
      },
    ],
    examAnswerSkeleton: [
      'List the four binary addition rules ($0+0, 0+1, 1+0, 1+1=10_2$) and the 3-bit case ($1+1+1=11_2$).',
      'List the four binary subtraction rules ($0-0, 1-0, 1-1, 0-1=1$ with borrow $1$).',
      'Demonstrate cascading borrow cleanly across consecutive `0` bits.',
      'Explain why hardware prefers complement addition over dedicated borrow circuits (reusing one adder for both operations).',
    ],
    checkYourself: [
      {
        q: 'In an 8-bit unsigned addition $200 + 100$, what happens to the binary result and the Carry flag?',
        a: '$200 + 100 = 300 = 1\\,00101100_2$, so the 8-bit register holds $00101100_2 = 44$ while the Carry flag $C = 1$ signals unsigned overflow.',
      },
      {
        q: 'Compute $10000_2 - 00001_2$ using binary borrowing.',
        a: 'Borrowing from bit 4 turns `10000` into `0111` + `10` at LSB, giving $01111_2 = 15_{10}$ ($16 - 1$).',
      },
    ],
  },

  'cfet:1:4': {
    intuition:
      'Think of 1’s complement as turning a light-switch panel completely upside down to negate a number: every `0` flips to `1` and every `1` flips to `0`. Because the complement of $N$ in $n$ bits equals $(2^n - 1) - N$, adding it behaves almost like subtracting $N$, falling just $1$ short of $2^n$. Whenever addition spills an extra bit out the left end, wrapping that carry bit around and adding $+1$ to the right end (end-around carry) corrects that missing $1$ automatically.',
    definition:
      'In $n$-bit 1’s complement representation, positive integers $[0, +(2^{n-1}-1)]$ begin with MSB `0`, while $-N$ is formed by bitwise inversion $\\overline{N} = (2^n - 1) - N$ with MSB `1`. The symmetric range $[-(2^{n-1}-1), +(2^{n-1}-1)]$ contains two distinct zeros: $+0 = 00\\dots0_2$ and $-0 = 11\\dots1_2$.',
    keyResults: [
      {
        formula: '$\\text{1’s Comp}(N) = (2^n - 1) - N = \\overline{N} \\;\\text{(bitwise NOT)}, \\qquad \\text{Range: } [-(2^{n-1}-1),\\; +(2^{n-1}-1)]$',
        condition: 'Dual zero representation: $+0 = 00\\dots 0_2$, $-0 = 11\\dots 1_2$',
        units: '$n$-bit signed integer',
      },
      {
        formula: 'Unsigned $A - B$: compute $A + \\overline{B}$; if $C_{\\text{out}}=1$ ($A > B$), add end-around carry $+1$; if $C_{\\text{out}}=0$ ($A \\le B$), take 1’s comp and negate',
        condition: 'Unsigned magnitude subtraction condition: strictly separates $A > B$ from $A \\le B$ ($A=B$ produces $11\\dots 1_2 = -0$)',
        units: '$n$-bit unsigned',
      },
      {
        formula: 'Signed $n$-bit 1’s Comp Overflow: $V = C_{\\text{in}}(\\text{MSB}) \\oplus C_{\\text{out}}(\\text{MSB})$',
        condition: 'End-around carry (EAC) is ALWAYS added back into LSB in signed 1’s complement; overflow occurs iff $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$',
        units: 'overflow flag $V$',
      },
    ],
    derivation: [
      'Notice $2^n - 1 = \\underbrace{11\\dots 1_2}_{n\\text{ bits}}$, so subtracting any $n$-bit number $N$ from $2^n - 1$ needs zero borrows: $1 - 0 = 1$ and $1 - 1 = 0$, proving $(2^n - 1) - N = \\overline{N}$.',
      'Now compute $A + \\overline{B} = A + (2^n - 1 - B) = 2^n + (A - B - 1)$.',
      'Case 1 (Unsigned $A > B$): $A - B - 1 \\ge 0$, so the sum equals $2^n + (A - B - 1) \\ge 2^n$, emitting $C_{\\text{out}} = 1$ (weight $2^n$). Dropping $2^n$ and wrapping $+1$ as end-around carry gives $(A - B - 1) + 1 = A - B$.',
      'Case 2 (Unsigned $A \\le B$): sum equals $(2^n - 1) - (B - A) < 2^n$, so $C_{\\text{out}} = 0$; complementing this result recovers $(2^n - 1) - [(2^n - 1) - (B - A)] = B - A$, yielding $-(B - A)$ (and for $A = B$, sum $= 11\\dots 1_2 = -0$).',
      'For signed $n$-bit addition, adding two operands of identical sign can push the sum outside $[-(2^{n-1}-1), +(2^{n-1}-1)]$, detected before/with EAC whenever carry into MSB differs from carry out of MSB ($C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Signed 1’s complement addition & subtraction with EAC',
        method: 'Fix bit-width $n$, represent negatives by inverting all bits of magnitude, add with end-around carry if $C_{\\text{out}}(\\text{MSB})=1$, and check signed overflow via $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$.',
      },
      {
        pattern: 'Unsigned subtraction $A - B$ via 1’s complement',
        method: 'Compute $A + \\overline{B}$; if $C_{\\text{out}}=1$ add $+1$ EAC for positive difference; if $C_{\\text{out}}=0$ invert result and attach a minus sign (watching for $11\\dots1_2 = 0$).',
      },
    ],
    workedExample: {
      title: 'Signed 8-Bit 1’s Complement Addition & Overflow Detection',
      given: [
        'Bit width $n = 8$ (valid signed 1’s complement range $[-127, +127]$)',
        'Evaluate (a) $(+54) + (-29)$ and (b) $(+75) + (+68)$',
      ],
      steps: [
        'Part (a): $+54 = 00110110_2$; $+29 = 00011101_2 \\implies -29 = \\overline{00011101_2} = 11100010_2$.',
        'Add $00110110_2 + 11100010_2$: sum $= 00011000_2$ with $C_{\\text{in}}(\\text{MSB}) = 1$ and $C_{\\text{out}}(\\text{MSB}) = 1$.',
        'Since $C_{\\text{in}}(\\text{MSB}) = C_{\\text{out}}(\\text{MSB})$, there is NO signed overflow.',
        'Wrap $C_{\\text{out}} = 1$ as end-around carry: $00011000_2 + 1 = 00011001_2 = +25_{10}$ (Verified: $54 - 29 = 25$).',
        'Part (b): $+75 = 01001011_2$; $+68 = 01000100_2$. Add: $01001011_2 + 01000100_2 = 10001111_2$.',
        'Check MSB carries in Part (b): $C_{\\text{in}}(\\text{MSB}) = 1$ while $C_{\\text{out}}(\\text{MSB}) = 0$. Since $C_{\\text{in}} \\neq C_{\\text{out}}$, **signed overflow** occurs ($+143 > +127$).',
      ],
      answer: 'Part (a) gives $+25_{10}$ ($00011001_2$) with no overflow; Part (b) triggers signed overflow ($C_{\\text{in}}=1 \\neq C_{\\text{out}}=0$) because $+143$ exceeds the 8-bit limit $+127$.',
    },
    commonMistakes: [
      {
        slip: 'Discarding the end-around carry in 1’s complement like you do in 2’s complement.',
        correction: 'In 1’s complement, a carry out of the MSB MUST be added back into the LSB (EAC), otherwise the answer is off by $1$.',
      },
      {
        slip: 'Forgetting to test signed overflow when two negative or two positive numbers are added.',
        correction: 'Even when an end-carry occurs or does not occur, verify $C_{\\text{in}}(\\text{MSB}) = C_{\\text{out}}(\\text{MSB})$ in signed arithmetic.',
      },
    ],
    examAnswerSkeleton: [
      'Define 1’s complement of an $n$-bit number as $(2^n - 1) - N$ (obtained by flipping every bit).',
      'State the $n$-bit signed range $[-(2^{n-1}-1), +(2^{n-1}-1)]$ and highlight the dual-zero defect ($+0 = 00\\dots0$, $-0 = 11\\dots1$).',
      'Clearly separate unsigned subtraction ($A > B$ uses EAC $+1$; $A \\le B$ has $C_{\\text{out}}=0$ requiring complement and negation) from signed addition (EAC always added + check $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$ overflow).',
      'Explain why modern ALUs favor 2’s complement over 1’s complement (unique zero and single-pass addition without EAC delay).',
    ],
    checkYourself: [
      {
        q: 'What 8-bit pattern represents $-0$ in 1’s complement, and why is dual zero problematic in software?',
        a: '$-0 = 11111111_2$; hardware or compilers must check two distinct bit patterns whenever testing equality `x == 0`.',
      },
      {
        q: 'Compute $(-20) + (+20)$ in 8-bit 1’s complement.',
        a: '$11101011_2 + 00010100_2 = 11111111_2$ ($-0$), with $C_{\\text{out}}=0$.',
      },
    ],
  },

  'cfet:1:5': {
    intuition:
      'Imagine a circular clock dial numbered $0, 1, \\dots, 7$ forward and $-1, -2, \\dots, -8$ backward around the same 16 tick marks. Moving $+5$ steps backward is identical to stepping $16 - 5 = 11$ steps forward around the circle! That clock-modulo symmetry is 2’s complement: flipping every bit and adding $1$ shifts $-0$ out of existence, unifies zero at `0000...0`, extends the negative limit to $-2^{n-1}$, and lets one plain adder handle both signs in a single pass.',
    definition:
      'In $n$-bit 2’s complement representation, the MSB carries negative weight $-2^{n-1}$ while bits $0 \\dots n-2$ carry positive weights $+2^i$, yielding a unique zero ($00\\dots0_2$) and asymmetric range $[-2^{n-1}, +(2^{n-1}-1)]$. Negation equals $2^n - N = \\overline{N} + 1$.',
    keyResults: [
      {
        formula: '$\\text{2’s Comp}(N) = 2^n - N = \\text{1’s Comp}(N) + 1, \\qquad \\text{Value} = -b_{n-1} 2^{n-1} + \\sum_{i=0}^{n-2} b_i 2^i$',
        condition: 'Exact asymmetric $n$-bit signed range $[-2^{n-1},\\; +2^{n-1}-1]$ with unique zero $00\\dots0_2$',
        units: '$n$-bit signed integer',
      },
      {
        formula: 'Unsigned $n$-bit $A - B = A + (2^n - B)$: if $C_{\\text{out}} = 1$ ($A \\ge B$), discard carry; if $C_{\\text{out}} = 0$ ($A < B$), take 2’s comp and negate',
        condition: 'Unsigned magnitude subtraction: discarding end-carry is valid ONLY when $A \\ge B$ in unsigned subtraction',
        units: '$n$-bit unsigned',
      },
      {
        formula: 'Signed $n$-bit 2’s Comp Addition: always discard $C_{\\text{out}}(\\text{MSB})$; Overflow $V = C_{\\text{in}}(\\text{MSB}) \\oplus C_{\\text{out}}(\\text{MSB})$',
        condition: 'Signed overflow occurs iff $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$ (equivalently two same-sign inputs produce opposite-sign MSB)',
        units: 'overflow flag $V$',
      },
    ],
    derivation: [
      'Define the value function of an $n$-bit 2’s complement word as $X = -b_{n-1}2^{n-1} + \\sum_{i=0}^{n-2} b_i 2^i$.',
      'Setting $b_{n-1}=0$ and all remaining bits to $1$ gives maximum positive $2^{n-1}-1$; setting $b_{n-1}=1$ and all others to $0$ gives minimum negative $-2^{n-1}$; only $00\\dots0_2$ yields $0$.',
      'Note $\\overline{N} + N = 2^n - 1$, so $(\\overline{N} + 1) + N = 2^n$, proving $\\overline{N} + 1 = 2^n - N \\equiv -N \\pmod{2^n}$.',
      'In unsigned subtraction $A + (2^n - B) = 2^n + (A - B)$: when $A \\ge B$, the $2^n$ bit exits as $C_{\\text{out}}=1$ leaving $A - B$ after discard; when $A < B$, the sum is $2^n - (B - A) < 2^n$ ($C_{\\text{out}}=0$), whose 2’s complement gives $B - A$.',
      'In signed $n$-bit addition, $C_{\\text{out}}(\\text{MSB})$ represents modulus $2^n$ wraparound and is always discarded; a true result outside $[-2^{n-1}, 2^{n-1}-1]$ happens if and only if the carry entering the sign column differs from the carry leaving it ($C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Signed subtraction producing negative result ($A < B$ in signed 2’s complement)',
        method: 'Encode both operands in $n$-bit 2’s complement, add, discard any $C_{\\text{out}}(\\text{MSB})$, check $C_{\\text{in}}(\\text{MSB}) = C_{\\text{out}}(\\text{MSB})$, and if MSB $= 1$, interpret by taking 2’s complement to read magnitude.',
      },
      {
        pattern: 'Signed overflow detection on same-sign operands',
        method: 'Trace carries at bit $n-1$: check whether $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$, and verify whether the arithmetic sum falls outside $[-2^{n-1}, 2^{n-1}-1]$.',
      },
      {
        pattern: 'Fast right-to-left 2’s complement shortcut',
        method: 'Copy bits from LSB left up to and including the first `1`, then invert every remaining bit to its left.',
      },
    ],
    workedExample: {
      title: 'Signed 8-Bit 2’s Complement Subtraction & Overflow Check',
      given: [
        'Bit width $n = 8$ (signed range $[-128, +127]$)',
        'Evaluate (a) $(+37) - (+62)$ and (b) $(+85) + (+60)$',
      ],
      steps: [
        'Part (a): $+37 = 00100101_2$; $+62 = 00111110_2$.',
        'Take 2’s complement of $62$: invert $\\to 11000001_2$, add $1 \\to -62 = 11000010_2$.',
        'Add $00100101_2 + 11000010_2$: result $= 11100111_2$ with $C_{\\text{in}}(\\text{MSB}) = 0$ and $C_{\\text{out}}(\\text{MSB}) = 0$.',
        'Overflow check: $C_{\\text{in}}(\\text{MSB}) = C_{\\text{out}}(\\text{MSB}) = 0 \\implies$ NO overflow! Since MSB $= 1$, result is negative.',
        'Decode $11100111_2$: invert $\\to 00011000_2$, add $1 \\to 00011001_2 = 25 \\implies -25_{10}$ (Verified: $37 - 62 = -25$).',
        'Part (b): $+85 = 01010101_2$; $+60 = 00111100_2$. Sum $= 10010001_2$ with $C_{\\text{in}}(\\text{MSB}) = 1$ (from bit 6) and $C_{\\text{out}}(\\text{MSB}) = 0$.',
        'Overflow check: $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB}) \\implies$ **signed overflow** ($+145 > +127$; bit pattern wraps to $145 - 256 = -111$).',
      ],
      answer: '$(+37) - (+62) = 11100111_2 = -25_{10}$ (valid, no overflow), while $(+85) + (+60)$ triggers signed overflow ($V = 1$).',
    },
    commonMistakes: [
      {
        slip: 'Claiming you only discard $C_{\\text{out}}$ when the answer is positive, or assuming $C_{\\text{out}}=1$ always means overflow in signed arithmetic.',
        correction: 'In **unsigned** subtraction ($A - B$), $C_{\\text{out}}=1$ indicates $A \\ge B$ and is discarded. In **signed** 2’s complement addition, $C_{\\text{out}}(\\text{MSB})$ is *always* discarded (e.g., $(-5) + (+8) = +3$ emits $C_{\\text{out}}=1$ cleanly!) while **signed overflow** is signaled strictly by $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$.',
      },
      {
        slip: 'Forgetting to zero-pad operands to full bit-width $n$ before inverting bits.',
        correction: 'In 8-bit width, $62$ is `00111110`, not `111110`—missing leading zeros flip to `0` instead of `1` and ruin the sign.',
      },
    ],
    examAnswerSkeleton: [
      'Define 2’s complement as $\\overline{N} + 1 = 2^n - N$ and state the weighted sum $-b_{n-1}2^{n-1} + \\sum_{i=0}^{n-2} b_i 2^i$.',
      'Quote the asymmetric range $[-2^{n-1}, +(2^{n-1}-1)]$ and highlight the unique zero ($00\\dots0_2$).',
      'Clearly separate **unsigned** subtraction ($C_{\\text{out}}=1$ discard for $A \\ge B$, complement+negate when $C_{\\text{out}}=0$) from **signed** addition (always discard $C_{\\text{out}}$; detect signed overflow via $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$).',
      'State why $-2^{n-1}$ has no positive counterpart in $n$-bit 2’s complement (negating $10000000_2$ reproduces $10000000_2$ with overflow).',
    ],
    checkYourself: [
      {
        q: 'In 8-bit signed 2’s complement, what is $(-1) + (+1)$, and is $C_{\\text{out}}(\\text{MSB}) = 1$ an overflow?',
        a: '$11111111_2 + 00000001_2 = 1\\,00000000_2$. Both $C_{\\text{in}}(\\text{MSB}) = 1$ and $C_{\\text{out}}(\\text{MSB}) = 1$, so $V = 1 \\oplus 1 = 0$ (no overflow; carry out is discarded to give $0$).',
      },
      {
        q: 'How do you sign-extend the 4-bit 2’s complement number $1011_2$ ($-5$) to 8 bits?',
        a: 'Replicate the MSB (`1`) across all new left bits: $11111011_2$ ($-128 + 123 = -5$).',
      },
    ],
  },

  'cfet:1:6': {
    intuition:
      'Think of ASCII as an English-only typewriter keyboard with 128 keys, whereas Unicode is a global printing press carrying over a million symbols—every script from Devanagari and Tamil to Arabic, Hanzi, math operators, and emojis. UTF-8 cleverly bridges both worlds: ordinary English letters still cost just $1\\text{ byte}$ identical to classic ASCII, while non-English characters expand seamlessly into $2, 3,$ or $4\\text{ bytes}$ without breaking legacy software.',
    definition:
      'Fixed-width 7-bit ASCII covers $2^7 = 128$ English printable and control symbols (`0x00`–`0x7F`, typically padded into $8$-bit bytes). Unicode assigns every global script character an abstract code point (`U+0000` to `U+10FFFF`, $1{,}114{,}112$ slots), which UTF-8 maps compactly into $1$–$4$ bytes while keeping 7-bit ASCII identical.',
    keyResults: [
      {
        formula: '$\\text{ASCII Capacity} = 2^7 = 128 \\text{ code points } (0\\text{–}127), \\qquad \\text{Extended ASCII} = 2^8 = 256$',
        condition: 'Key landmarks: `NUL`=0, `\'0\'`=48 (`0x30`), `\'A\'`=65 (`0x41`), `\'a\'`=97 (`0x61`)',
        units: 'characters / $7$ bits ($1\\text{ byte}$ padded)',
      },
      {
        formula: '$\\text{UTF-8 Bit Budget: } 1\\text{B (}7\\text{b: }0\\dots\\text{7F)} \\mid 2\\text{B (}11\\text{b: }\\le\\text{7FF)} \\mid 3\\text{B (}16\\text{b: }\\le\\text{FFFF)} \\mid 4\\text{B (}21\\text{b: }\\le\\text{10FFFF)}$',
        condition: 'Variable-width prefix markers (`0xxxxxxx`, `110xxxxx`, `1110xxxx`, `11110xxx`, continuation `10xxxxxx`)',
        units: 'bytes per code point',
      },
    ],
    derivation: [
      'ASCII allocates $7$ data bits, yielding $2^7 = 128$ characters: $0$–$31$ and $127$ are non-printable controls, while $32$–$126$ cover space, punctuation, digits (`48`–`57`), uppercase (`65`–`90`), and lowercase (`97`–`122`, offset by $+32 = 2^5$, so flipping bit $5$ toggles case!).',
      'Unicode separates abstract numbering (Code Point `U+XXXXXX`) from byte serialization (UTF-8, UTF-16, UTF-32).',
      'UTF-8 uses self-synchronizing leading bits: $1$-byte words carry prefix `0` leaving $7$ payload bits ($2^7 = 128$ ASCII-identical codes); $2$-byte words use `110xxxxx 10xxxxxx` leaving $5 + 6 = 11$ payload bits ($2^{11} = 2{,}048$); $3$-byte words carry $4 + 6 + 6 = 16$ bits ($65{,}536$); $4$-byte words carry $3 + 6 + 6 + 6 = 21$ bits (covering up to `U+10FFFF`).',
    ],
    standardProblemTypes: [
      {
        pattern: 'ASCII character/case arithmetic',
        method: 'Use landmarks `\'0\'=48`, `\'A\'=65`, `\'a\'=97`, and toggle upper/lowercase by adding/subtracting $32$ (flipping bit $5$).',
      },
      {
        pattern: 'UTF-8 byte length and bit packing',
        method: 'Check code point range: $\\le \\text{0x7F}$ (1B), $\\le \\text{0x7FF}$ (2B), $\\le \\text{0xFFFF}$ (3B), $\\le \\text{0x10FFFF}$ (4B), then pack binary bits right-to-left into `10xxxxxx` continuation slots.',
      },
    ],
    workedExample: {
      title: 'ASCII vs UTF-8 Byte Length & Hex Encoding Trace',
      given: [
        '4-character string `"B5 ₹"` with Unicode code points: `B` = `U+0042`, `5` = `U+0035`, space = `U+0020`, `₹` = `U+20B9`',
      ],
      steps: [
        'Encode ASCII-range characters ($\le \\text{0x7F}$): `B` $= 66_{10} =$ `0x42` (1B), `5` $= 53_{10} =$ `0x35` (1B), space $= 32_{10} =$ `0x20` (1B).',
        'Check `₹` (`U+20B9`): falls in `[0x0800, 0xFFFF]`, so UTF-8 allocates $3$ bytes (`1110xxxx 10xxxxxx 10xxxxxx`).',
        'Convert `0x20B9` to 16-bit binary: `0010 0000 1011 1001`, split from right in $4|6|6$ bits: `0010 | 000010 | 111001`.',
        'Fill UTF-8 template: `11100010` (`0xE2`), `10000010` (`0x82`), `10111001` (`0xB9`).',
        'Total size: $1 + 1 + 1 + 3 = 6\\text{ bytes}$ ($48\\text{ bits}$) in UTF-8 vs $4 \\times 4 = 16\\text{ bytes}$ in fixed UTF-32.',
      ],
      answer: '`"B5 ₹"` occupies $6\\text{ bytes}$ in UTF-8 (`42 35 20 E2 82 B9`), preserving 1-byte ASCII compatibility for the first three characters.',
    },
    commonMistakes: [
      {
        slip: 'Stating that ASCII uses 8 bits ($256$ characters) or that Unicode and UTF-8 are identical terms.',
        correction: 'Standard ASCII is strictly 7-bit ($128$ codes); Unicode is the universal character set (`U+0000`–`U+10FFFF`), whereas UTF-8, UTF-16, and UTF-32 are distinct byte-encoding formats for it.',
      },
      {
        slip: 'Assuming UTF-8 always takes $2$ or $4$ bytes per character.',
        correction: 'UTF-8 is variable-width ($1$ to $4$ bytes): ASCII text stays $1$ byte/char, European/Arabic scripts typically use $2$ bytes, Indic/CJK scripts use $3$ bytes, and supplementary emojis use $4$ bytes.',
      },
    ],
    examAnswerSkeleton: [
      'Define ASCII: 7-bit fixed-width encoding ($128$ codes) covering control codes, digits (`48`–`57`), uppercase (`65`–`90`), and lowercase (`97`–`122`).',
      'Explain ASCII’s limitation: inability to represent accented scripts, Devanagari, CJK, or scientific/emoji symbols.',
      'Define Unicode as a universal character numbering standard ($> 1.1 \\times 10^6$ code points) independent of byte layout.',
      'Compare UTF-8 ($1$–$4$ bytes variable, ASCII-compatible, byte-order free) against fixed-width UTF-32 ($4$ bytes/char) and UTF-16 ($2$ or $4$ bytes).',
    ],
    checkYourself: [
      {
        q: 'If `' + 'K' + '` is ASCII $75$ (`0x4B`), what are the decimal and binary ASCII codes of lowercase `' + 'k' + '`?',
        a: 'Adding $32$ (setting bit $5$) gives $75 + 32 = 107$ (`0x6B` $= 1101011_2$).',
      },
      {
        q: 'Why can UTF-8 never suffer from endianness ambiguity unlike UTF-16 or UTF-32?',
        a: 'UTF-8 encodes data as an ordered byte stream with explicit prefix markers in every byte, so byte order never shifts across Big-Endian and Little-Endian CPUs.',
      },
    ],
  },

  'cfet:1:7': {
    intuition:
      'Main RAM is one long hallway of identical 1-byte lockers numbered $0, 1, 2, \\dots$, yet integers and floats span 2, 4, or 8 lockers in a row. When storing a 4-byte number like `0x4A7F19C2`, Big-Endian writes the biggest (most significant) byte `4A` into the first locker—just how humans read left to right—whereas Little-Endian puts the tiniest byte `C2` into the first locker so a CPU can read the low byte immediately without knowing total integer width.',
    definition:
      'Computer memory is organized into addressable $8$-bit bytes ($1\\text{ word} = 2, 4,$ or $8\\text{ bytes}$). Big-Endian byte ordering places the Most Significant Byte (MSB) at the lowest memory address $A_0$, while Little-Endian places the Least Significant Byte (LSB) at $A_0$; memory alignment constrains $k$-byte primitives to start at addresses divisible by $k$.',
    keyResults: [
      {
        formula: '$1\\text{ Nibble} = 4\\text{ bits}, \\quad 1\\text{ Byte} = 8\\text{ bits}, \\quad 1\\text{ KiB} = 2^{10}\\text{ B} = 1{,}024\\text{ B}$',
        condition: 'Binary IEC prefixes ($2^{10n}$: KiB, MiB, GiB) vs SI decimal prefixes ($10^{3n}$: KB, MB, GB)',
        units: 'bits and bytes',
      },
      {
        formula: '$\\text{Big-Endian: } \\text{Mem}[A_0] = \\text{MSB} \\qquad \\text{vs} \\qquad \\text{Little-Endian: } \\text{Mem}[A_0] = \\text{LSB}$',
        condition: 'Endianness reverses byte sequence across consecutive addresses, NEVER bit order inside a single byte',
        units: 'byte address order',
      },
      {
        formula: '$\\text{Aligned Address: } A_0 \\bmod k = 0$',
        condition: 'Natural alignment for $k$-byte data ($k \\in \\{2, 4, 8\\}$) prevents split multi-cycle bus reads',
        units: 'bytes',
      },
    ],
    derivation: [
      'A $32$-bit word consists of four $8$-bit bytes $B_3 B_2 B_1 B_0$, where $B_3$ carries weight $2^{24}$ (MSB) and $B_0$ carries weight $2^0$ (LSB).',
      'Storing this word across byte slots $A_0, A_0+1, A_0+2, A_0+3$ leaves two symmetric conventions: descending significance $[B_3, B_2, B_1, B_0]$ (Big-Endian, matching network byte order) or ascending significance $[B_0, B_1, B_2, B_3]$ (Little-Endian, used by x86/ARM defaults).',
      'Reading a Little-Endian 32-bit value directly via an 8-bit or 16-bit pointer at $A_0$ recovers $B_0$ or $B_1 B_0$ with zero address offset adjustment.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping a 32-bit/64-bit hex word into Big-Endian vs Little-Endian RAM',
        method: 'Group hex digits into pairs (2 hex digits = 1 byte) and assign either MSB-first (Big-Endian) or LSB-first (Little-Endian) to ascending addresses $A_0, A_0+1, \\dots$.',
      },
      {
        pattern: 'IEC ($2^{10}$) vs SI ($10^3$) storage discrepancy',
        method: 'Convert advertised drive size in $10^{12}\\text{ B}$ (TB) by dividing by $2^{40}$ (TiB) to explain why OS capacity reads lower.',
      },
    ],
    workedExample: {
      title: 'Byte-by-Byte Endian Memory Layout & Storage Unit Conversion',
      given: [
        '32-bit word `0x4A7F19C2` stored starting at aligned address `0x2000`',
        'A commercial SSD advertised as $1\\text{ TB}$ ($10^{12}\\text{ bytes}$)',
      ],
      steps: [
        'Split `0x4A7F19C2` into 4 bytes from MSB to LSB: $B_3=$`4A`, $B_2=$`7F`, $B_1=$`19`, $B_0=$`C2`.',
        'Big-Endian layout: `0x2000: 4A`, `0x2001: 7F`, `0x2002: 19`, `0x2003: C2`.',
        'Little-Endian layout: `0x2000: C2`, `0x2001: 19`, `0x2002: 7F`, `0x2003: 4A`.',
        'Convert $10^{12}\\text{ bytes}$ into GiB ($2^{30} = 1{,}073{,}741{,}824\\text{ B}$): $\\frac{10^{12}}{2^{30}} \\approx 931.32\\text{ GiB}$.',
      ],
      answer: 'Big-Endian stores `[4A, 7F, 19, C2]` while Little-Endian stores `[C2, 19, 7F, 4A]` at `0x2000..0x2003`; a $1\\text{ TB}$ drive reports $931.32\\text{ GiB}$.',
    },
    commonMistakes: [
      {
        slip: 'Reversing individual nibbles or bits inside each byte in Little-Endian (writing `2C` instead of `C2`).',
        correction: 'Endianness only reorders whole **bytes**; bits and nibbles inside each byte (`C2`) stay intact.',
      },
      {
        slip: 'Confusing network bit rates (`Mbps` = $10^6\\text{ bits/s}$) with memory capacity (`MiB` = $2^{20}\\text{ bytes}$).',
        correction: 'Storage sizes typically use binary $2^{10}$ steps (or $8\\times$ byte units), while communication rates use decimal $10^3$ steps in bits/s.',
      },
    ],
    examAnswerSkeleton: [
      'Define the hierarchy of memory units: bit, nibble ($4\\text{ b}$), byte ($8\\text{ b}$), word ($16/32/64\\text{ b}$), and distinguish IEC ($2^{10}$) vs SI ($10^3$) prefixes.',
      'Explain byte-addressable RAM where each unique address points to $1\\text{ byte}$ and multi-byte objects span contiguous cells.',
      'Contrast Big-Endian (MSB at lowest address, network byte order) vs Little-Endian (LSB at lowest address, x86/ARM default) using a 4-byte trace.',
      'Note memory alignment ($A_0 \\bmod k = 0$) and how unaligned accesses cause extra bus cycles or faults.',
    ],
    checkYourself: [
      {
        q: 'Why must network applications call `htonl()` / `ntohl()` when transmitting 32-bit integers over TCP/IP?',
        a: 'Internet headers standardize on Big-Endian (network byte order), so Little-Endian hosts must swap byte order on transmission and reception.',
      },
      {
        q: 'Does a single ASCII `char` array (`"ABC"`) differ between Big-Endian and Little-Endian memory?',
        a: 'No: each character is a $1$-byte item, so `' + 'A' + '` stays at $A_0$, `' + 'B' + '` at $A_0+1$, and `' + 'C' + '` at $A_0+2$ in both schemes.',
      },
    ],
  },
  ...CFET_UNIT2_DEPTH,
  ...CFET_UNIT3_DEPTH,
  ...CFET_UNIT4_DEPTH,
};
