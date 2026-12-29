import { TopicDepth } from '@/types/syllabus';

export const CFET_UNIT2_DEPTH: Record<string, TopicDepth> = {
  'cfet:2:0': {
    intuition:
      'Hardware alone is just silent silicon and spinning aluminum until **Software** breathes operational instructions into it! Engineers view software not merely as compiled `.exe` binaries, but as three inseparable pillars: executable **Programs**, structured in-memory **Data Structures**, and engineering **Documentation**. Broadly, software splits into behind-the-scenes **System Software** coordinating hardware resources and user-facing **Application Software** solving real tasks.',
    definition:
      'Software encompasses executable machine instructions, organized configuration/data structures, and technical documentation, partitioning broadly into hardware-managing **System Software** and task-solving **Application Software**.',
    keyResults: [
      {
        formula: '$$\\text{Software} = \\text{Programs (Code)} + \\text{Data Structures} + \\text{Documentation}$$',
        condition: 'Contrast **Firmware** (persistent bootstrap/embedded ROM code inside routers/BIOS) and **Middleware** (gluing distributed web apps to databases).',
        units: 'Logical abstraction stack',
      },
    ],
    derivation: [
      'A physical CPU knows zero file folders, network sockets, or spreadsheets—it reads raw bytes at memory addresses.',
      'Software abstracts hardware iteratively upward: **Hardware** $\\to$ **Firmware (BIOS/UEFI)** $\\to$ **OS & System Software** $\\to$ **Middleware/Libraries** $\\to$ **Application Software** $\\to$ **End User**.',
      'Distribution models also contrast **Open-Source** (`GPL/MIT/Apache` editable source code) against **Proprietary** (compiled closed binaries licensed commercially) and **Freeware / Shareware**.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Classifying software layers, licenses, and Firmware vs System vs Application',
        method: 'OS/compilers/drivers manage the machine (**System**); Excel/VLC/CAD solve user goals (**Application**); SSD controller / router UEFI chips execute persistent **Firmware**.',
      },
    ],
    workedExample: {
      title: 'Tracing layered software dependencies from click to disk write',
      given: [
        'Engineering student clicks `Save Report.pdf` inside a GUI Word Processor on a laptop',
        'Layers involved: Word Processor (`App`), Font/PDF renderer (`Middleware/Library`), OS Kernel + EXT4 Driver (`System`), NVMe Controller ROM (`Firmware`)',
      ],
      steps: [
        'Application captures button event and invokes runtime library (`saveFile()` syscall wrapper) rather than writing disk blocks directly.',
        'User-space syscall switches into **OS System Software**, validating file permissions and translating pathname to logical blocks.',
        'Storage Device Driver forwards DMA write command across PCIe bus to SSD onboard microcontroller **Firmware**, committing flash pages physically.',
      ],
      answer: 'A single Save action cascades cleanly across Application $\\to$ Middleware $\\to$ System Software $\\to$ Embedded Firmware.',
    },
    commonMistakes: [
      {
        slip: 'Saying "Software equals simply compiled code files" while omitting data structures and user/maintenance manuals.',
        correction: 'Pressman/IEEE definitions explicitly mandate **Programs + Data + Documentation** because undocumented unmaintainable code quickly fails in teams!',
      },
      {
        slip: 'Claiming **Freeware** (`zero price binary`) means **Open Source** (`free access to modify & redistribute source code`).',
        correction: 'Free-of-cost closed apps can still restrict inspection or redistribution completely, unlike MIT/GPL Open Source.',
      },
    ],
    examAnswerSkeleton: [
      'Define Software triad and compare Physical Hardware vs Logical Software wear characteristics (no friction wear-out, instead requirement/environment bit-rot).',
      'Draw $4$-ring concentric diagram (Hardware $\\to$ System SW $\\to$ Application SW $\\to$ Users).',
      'Contrast System, Application, Middleware, Firmware, and Open-Source vs Proprietary licensing.',
    ],
    checkYourself: [
      {
        q: 'Why can’t modern Windows or Linux applications talk straight to pixels or NVMe sectors without OS mediation?',
        a: 'Unregulated simultaneous access by dozens of competing apps would scramble screen memory and corrupt disk file structures immediately.',
      },
      {
        q: 'Give one concrete engineering example each of Open-Source vs Proprietary software.',
        a: 'Open-Source: Linux Kernel / GCC / Python / LibreOffice; Proprietary: MATLAB / AutoCAD / Microsoft Word.',
      },
    ],
  },

  'cfet:2:1': {
    intuition:
      'Think of **System Software** as the invisible backstage stage crew inside a theater: actors (**Applications**) grab spotlights while backstage crews rig lights, swap headsets, tune sound (**Device Drivers**), translate scripts into cues (**Compilers & Assemblers**), wire scenes together (**Linkers & Loaders**), and sweep dust (**Utilities**) so every performance runs seamlessly without crashing into another.',
    definition:
      'System software comprises low-level machine-facing programs—Operating Systems, Device Drivers, Language Translators, Linkers/Loaders, and Diagnostic Utilities—that run and service hardware infrastructure.',
    keyResults: [
      {
        formula: '$$\\text{Build Pipeline: Source} \\xrightarrow{\\text{Compiler}} \\text{Object (.o)} \\xrightarrow{\\text{Linker (+Libs)}} \\text{Executable} \\xrightarrow{\\text{Loader}} \\text{RAM Process}$$',
        condition: 'Distinguish **Linker** (resolves external symbols like `printf` into one executable image) from **Loader** (maps executable sections into RAM and jumps to entry PC!).',
        units: 'Low-level toolchain stages',
      },
    ],
    derivation: [
      'Every peripheral (`NVIDIA GPU, USB printer, Wi-Fi chip`) speaks proprietary register protocols; **Device Drivers** isolate kernel internals behind standardized `open/read/write` interfaces.',
      'During build: **Compiler** translates `C` into machine object `.o` leaving unresolved external references; **Linker** stitches `libc` static/shared library targets into cohesive `.exe`/ELF binary; **Loader** allocates virtual pages in RAM at launch.',
      '**System Utilities** handle disk health checks (`fsck`, SMART), archives (`tar/zip`), antivirus scanning, and registry cleanup.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Tracing roles across BIOS/UEFI, Driver, Compiler, Linker, Loader, and Utility',
        method: 'Verify time of action: Compile/Assemble/Link happen *before execution* on disk; Loader runs *at launch into RAM*; OS/Drivers act *continuously at runtime*.',
      },
    ],
    workedExample: {
      title: 'Pinpointing Linker vs Loader vs Compiler vs Driver roles during program launch',
      given: [
        'Developer writes `hello.c` calling `printf()`, compiles with `gcc`, and launches `./hello` printing text on a USB serial monitor',
      ],
      steps: [
        '**Compiler (`cc1`) + Assembler (`as`):** turns `hello.c` into relocatable `hello.o` noting `printf` as an external undefined symbol.',
        '**Linker (`ld`):** links `hello.o` against standard C library routines resolving `printf` address offsets into ELF executable `hello`.',
        '**OS Loader:** double-clicking/running `./hello` maps `Text/Data` segments into RAM frames, zeroes BSS, builds stack args, and transfers control to `main()`.',
        '**Serial USB Device Driver:** handles kernel `write()` calls translating ASCII bytes cleanly into USB packet frames over hardware!',
      ],
      answer: 'Compiler/Assembler $\\to$ object; Linker $\\to$ executable; Loader $\\to$ RAM process; Driver $\\to$ physical I/O hardware.',
    },
    commonMistakes: [
      {
        slip: 'Conflating **Linker** (stitches compiled `.o` modules and libraries together) with **Loader** (copies final executable bytes into RAM to begin execution).',
        correction: 'Linking builds executables on disk (compile/build phase); Loading places runnable code into RAM addresses at runtime!',
      },
      {
        slip: 'Installing wrong-OS or corrupted Device Drivers expecting hardware to work natively via magic.',
        correction: 'Even identical hardware needs OS-specific kernel driver binaries matching exact kernel ABI hooks.',
      },
    ],
    examAnswerSkeleton: [
      'List all $5$ pillars of System Software clearly (OS, Drivers, Translators, Linker/Loader, Utilities).',
      'Draw the complete **Source $\\to$ Compiler $\\to$ Linker $\\to$ Loader $\\to$ RAM** flow chart.',
      'Explain Device Driver plug-and-play abstraction cleanly.',
    ],
    checkYourself: [
      {
        q: 'Which firmware runs *before* the Operating System loads to verify RAM, keyboard, and boot sector?',
        a: 'BIOS / UEFI POST (Power-On Self-Test) stored in motherboard SPI flash executes first and chains control to the OS bootloader.',
      },
      {
        q: 'Contrast Static Linking vs Dynamic Linking (`.dll` / `.so`).',
        a: 'Static linking bakes library copies permanently inside every executable (larger files, portable); Dynamic linking shares one library copy in RAM across all running programs!',
      },
    ],
  },

  'cfet:2:2': {
    intuition:
      'While System Software sweats quietly keeping the engine humming, **Application Software** sits cleanly in the driver’s seat letting humans draft essays, crunch lab spreadsheets, draw 3D CAD brackets, edit circuit boards, or stream courses. Engineers separate **General-Purpose Packaged Suites** (built broadly for millions—Word, Excel, Browsers) from **Bespoke/Custom Vertical Software** tailored exclusively to one bank, metro rail signaling hub, or hospital EMR.',
    definition:
      'Application software comprises user-oriented programs built atop OS interfaces to solve productivity, engineering, multimedia, or domain-specific organizational workflows, split into General-Purpose and Custom/Specialized categories.',
    keyResults: [
      {
        formula: '$$\\text{Application Software} = \\text{Horizontal General-Purpose (Word, Excel, Chrome)} + \\text{Vertical Specialized (ERP, AutoCAD, Banking Core)}$$',
        condition: 'Deployment models evolved from local desktop installations $\\to$ web **SaaS (Software as a Service)** running cross-platform directly inside browsers.',
        units: 'User-space productivity suites',
      },
    ],
    derivation: [
      'General-purpose productivity suites (`Office, Spreadsheets, DBMS, Presentation, Browsers`) maximize economy of scale across generic universal workflows.',
      'Custom / Specialized enterprise software (`Hospital LIS, Railway Reservation PRS, Core Banking CBS, MATLAB/SPICE CAE`) embeds strict proprietary regulations, hardware sensors, or domain mathematics worth custom maintenance cost.',
      'Cloud **SaaS** (`Google Docs, Figma, Overleaf`) offloads storage, updates, and collaboration cleanly onto remote server clusters accessed via browser thin clients.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Evaluating Make (Custom) vs Buy (Off-the-Shelf) vs SaaS decisions',
        method: 'Compare upfront cost, time-to-deploy, IP specificity, security residency, and ongoing maintenance.',
      },
    ],
    workedExample: {
      title: 'Evaluating General COTS suite vs Custom Software vs SaaS for college exam portal',
      given: [
        'Engineering college needs to manage $2{,}500$ students’ attendance, specific BEU CGPA credit weighting rules, and fee receipts',
        'Options: (A) Plain Excel spreadsheets, (B) Custom in-house ERP, (C) Cloud SaaS LMS',
      ],
      steps: [
        'Option A (General-Purpose Spreadsheets): zero licensing delay yet breaks under concurrent faculty writes, lacks strict access audit logs, and fails proprietary multi-branch credit edge rules cleanly.',
        'Option B (Custom Software): handles unique university ordinance CGPA formulas identically, though demands dedicated developer upkeep.',
        'Option C (Cloud SaaS): instant scaling and mobile alerts via browser (`0` local server setup), provided strict student data privacy compliance and vendor export hooks exist!',
      ],
      answer: 'Use **Custom ERP / Configurable SaaS** over raw spreadsheets whenever multi-user concurrency, auditability, and university-specific rules govern workflows.',
    },
    commonMistakes: [
      {
        slip: 'Labeling a C compiler or File Defragmenter as "Application Software" simply because an engineer clicks it.',
        correction: 'Compilers, assemblers, and disk formatters build and maintain computer infrastructure itself—placing them cleanly inside **System Software**!',
      },
      {
        slip: 'Assuming all mobile apps work completely offline without cloud APIs.',
        correction: 'Modern mobile apps typically behave as thin client front-ends synced to remote cloud application backends.',
      },
    ],
    examAnswerSkeleton: [
      'Define Application Software and contrast cleanly with System Software across $5$ traits (purpose, trigger, hardware closeness, dependencies, examples).',
      'Compare General-Purpose (`Word Processors, Spreadsheets, DBMS, Graphics`) vs Custom/Vertical (`ERP, CAD, Banking`).',
      'Explain modern Desktop vs Web-App / **SaaS** shift.',
    ],
    checkYourself: [
      {
        q: 'Name three differences between a desktop executable application and a cloud **SaaS** web application.',
        a: 'Desktop runs natively on local OS files with offline guarantees; SaaS delivers auto-updated multi-user access anywhere via browser over internet.',
      },
      {
        q: 'Can Application Software execute completely without any OS or underlying system runtime?',
        a: 'Not ordinary user apps—they rely completely on OS system calls (`memory allocation, threads, file I/O, GUI`) unless rewritten as bare-metal embedded firmware!',
      },
    ],
  },

  'cfet:2:3': {
    intuition:
      'Think of an **Operating System (OS)** as a busy municipal traffic & resource mayor sitting squarely between raw silicon hardware below and impatient human apps above! Without the OS arbitrating every millisecond: two programs writing onto RAM would overwrite each other’s data, two print jobs would interleave gibberish lines onto paper, and the fast CPU would idle uselessly waiting on sluggish disks—so the OS enforces three golden mandates: **User Convenience**, **System Efficiency**, and **Graceful Evolution**.',
    definition:
      'An Operating System is core system software managing CPU, memory, storage, and I/O devices cleanly while giving applications a safe, convenient virtual machine interface via protected kernel syscalls.',
    keyResults: [
      {
        formula: '$$\\text{OS Dual-Mode Protection: User Mode (Apps)} \\xrightarrow{\\text{System Call / Trap}} \\text{Kernel Mode (Ring 0 Hardware Access)}$$',
        condition: 'CPU hardware Mode Bit (`0` Kernel / `1` User) prevents malicious or buggy user programs from executing privileged I/O or halting instructions directly!',
        units: 'Protection ring boundary',
      },
    ],
    derivation: [
      'At power-on boot, hardware bootloader loads OS **Kernel** cleanly into protected memory.',
      'By multiplexing CPU execution slices across runnable processes and interleaving I/O DMA interrupts, CPU utilization climbs cleanly even on heavily I/O-waiting workloads ($U = 1 - p^n$ where $p$ = I/O wait fraction across $n$ jobs!).',
      'Providing unified **System Call APIs** (`fork/exec, open/read/write, socket`) shields applications completely from SSD sector geometry and vendor registers.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Estimating OS multiprogramming CPU utilization boost ($1 - p^n$)',
        method: 'If each loaded process spends fraction $p$ blocked waiting on I/O, probability *all* $n$ processes sit idle together is $p^n$, yielding active CPU busy time $1 - p^n$!',
      },
    ],
    workedExample: {
      title: 'Quantifying multiprogramming CPU efficiency boost across 4 I/O-heavy processes',
      given: [
        'Each scientific data logger spends $p = 80\\%$ ($0.80$) of its lifecycle waiting on slow disk/network I/O',
        'OS loads $n = 4$ concurrent jobs simultaneously into RAM via multiprogramming',
      ],
      steps: [
        'Single job ($n = 1$) leaves CPU busy only $1 - 0.80 = 20.0\\%$ of the time ($80\\%$ wasted idle!).',
        'With $n = 4$ independent jobs resident in RAM, probability ALL $4$ simultaneously block on I/O drops to $p^4 = (0.80)^4 = 0.4096$ ($40.96\\%$).',
        'Resulting CPU busy utilization leaps nearly $3\\times$: $U_{\\text{CPU}} = 1 - 0.4096 = 0.5904$ (**$59.04\\%$**)!',
      ],
      answer: 'OS multiprogramming ($n=4$) raises CPU utilization cleanly from $20.0\\%$ up to $59.04\\%$.',
    },
    commonMistakes: [
      {
        slip: 'Saying an Operating System speeds up raw gigahertz clock hardware itself.',
        correction: 'An OS adds slight context-switch overhead rather than boosting clock frequency—it unlocks throughput efficiency by eliminating idle CPU/I/O wait bottlenecks cleanly!',
      },
      {
        slip: 'Allowing user programs direct unconstrained hardware pointer access.',
        correction: 'Modern protected-mode OSes separate User Mode from Kernel Mode via hardware traps/syscalls so one app crash never hangs the entire machine.',
      },
    ],
    examAnswerSkeleton: [
      'Define OS conceptually (Resource Manager + Extended Abstract Machine) and draw layered Onion diagram.',
      'Explain all $3$ OS Objectives (**Convenience, Efficiency, Ability to Evolve**) with concrete examples.',
      'Explain **Dual-Mode (Kernel vs User)** protection and **System Calls**.',
    ],
    checkYourself: [
      {
        q: 'What happens if a user program tries executing a privileged instruction (`HLT` or raw disk port I/O) directly?',
        a: 'CPU hardware detects User Mode violation immediately and raises a protection **Trap**, letting the OS kernel terminate the offending process safely!',
      },
      {
        q: 'Why must OS design separate mechanism (how to schedule) from policy (who gets priority)?',
        a: 'Separating them allows tuning scheduling policies dynamically without rewriting low-level context-switch kernel assembly (**Ability to Evolve**).',
      },
    ],
  },

  'cfet:2:4': {
    intuition:
      'One size fits nobody across diverse workloads! A bank printing $100{,}000$ nightly statements bundles them non-interactively (**Batch OS**); a university server slices milliseconds round-robin across $50$ interactive keyboards so everyone feels solo control (**Time-Sharing OS**); a clustered data center pools distant servers into one seamless canvas (**Distributed OS**); and a car airbag controller guarantees detonation within exact millisecond bounds (**Real-Time OS**) where late answers equal total failure!',
    definition:
      'Operating systems adapt architecture to workload latency and concurrency constraints across **Batch**, **Multiprogrammed**, **Time-Sharing (Interactive)**, **Distributed**, **Network**, and **Hard/Soft Real-Time (RTOS)** systems.',
    keyResults: [
      {
        formula: '$$\\text{RTOS Correctness} = \\text{Logical Precision} + \\text{Strict Deadline Compliance}; \\qquad \\text{Hard RTOS} \\neq \\text{Fast Raw Throughput!}$$',
        condition: 'Compare **Hard RTOS** (airbag, pacemaker, nuclear control—any missed deadline = catastrophic fault) vs **Soft RTOS** (live video streaming—rare dropped frame degrades quality gracefully).',
        units: 'Bounded interrupt latency & jitter ($\\mu\\text{s}/\\text{ms}$)',
      },
    ],
    derivation: [
      '**Batch OS** maximizes throughput on offline punched/queued jobs with zero interactive keyboard latency expectations.',
      '**Time-Sharing OS** enforces tiny fixed timer quantums ($q \\sim 10–100\\text{ ms}$) across user sessions prioritizing instant response time.',
      '**Distributed OS** runs one tightly unified global OS across loosely coupled networked nodes (**Single System Image** transparency), distinct from **Network OS** where users log manually onto named file/print servers (`SMB/SSH`).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Matching concrete applications cleanly to OS type + Hard vs Soft RTOS',
        method: 'Nightly payroll = Batch; Multi-user terminal/laptop = Time-Sharing; Cloud Hadoop/Cluster = Distributed; ABS brake / missile guidance = Hard RTOS; Video call = Soft RTOS.',
      },
    ],
    workedExample: {
      title: 'Checking deterministic Hard RTOS feasibility via Rate-Monotonic Utilization bound',
      given: [
        'Car ECU Hard-RTOS executes two periodic control tasks:',
        'Task 1 (Airbag accelerometer check): worst-case runtime $C_1 = 10\\text{ ms}$ every period $T_1 = 40\\text{ ms}$; Task 2 (ABS wheel valve): $C_2 = 15\\text{ ms}$ every $T_2 = 50\\text{ ms}$',
      ],
      steps: [
        'Compute individual CPU utilization shares: $U_1 = 10/40 = 0.25$ ($25\\%$); $U_2 = 15/50 = 0.30$ ($30\\%$).',
        'Total CPU demand: $U_{\\text{total}} = 0.25 + 0.30 = 0.55$ ($55\\%$).',
        'Compare against Liu–Layland $n=2$ Rate-Monotonic guarantee ceiling: $U_{\\text{bound}} = 2(2^{1/2} - 1) \\approx 0.8284$ ($82.8\\%$).',
        'Since $55\\% \\le 82.8\\%$, prioritizing shorter-period Task 1 mathematically guarantees BOTH deadlines met $100\\%$ of the time!',
      ],
      answer: 'Total CPU utilization $55\\% \\le 82.8\\%$ guarantee bound—both Hard-RTOS deadlines hold deterministically.',
    },
    commonMistakes: [
      {
        slip: 'Explaining **Real-Time OS** simply as "the fastest supercomputer OS".',
        correction: 'An RTOS prioritizes **Deterministic Bounded Timing** (guaranteed worst-case deadline never missed!), even if average throughput sits lower than a server Time-Sharing OS!',
      },
      {
        slip: 'Equating **Distributed OS** (unified single-system-image transparent OS across machines) with **Network OS** (independent OS installations sharing folders over LAN).',
        correction: 'In a true Distributed OS, process migration and remote memory look native transparently; Network OS explicitly addresses separate servers.',
      },
    ],
    examAnswerSkeleton: [
      'Tabulate **Batch, Multiprogramming, Time-Sharing, Distributed, Network, Real-Time** across Goal, Scheduling, User Interaction, and Example.',
      'Explain **Hard vs Soft RTOS** sharply.',
      'Contrast Spooling vs Buffering cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why does interactive Time-Sharing switch tasks far more often than pure Batch Multiprogramming?',
        a: 'Time-sharing uses preemptive short time slices so every user terminal gets prompt keystroke feedback instead of waiting minutes behind long batch math jobs.',
      },
      {
        q: 'Why could a sluggish desktop Windows/macOS install still cause an ABS brake failure even on a super-fast 5 GHz CPU?',
        a: 'Background disk indexing, garbage collection, or driver stalls introduce unpredictable millisecond latency spikes violating Hard-RTOS determinism!',
      },
    ],
  },

  'cfet:2:5': {
    intuition:
      'Think of an **Executable Program** on SSD like a passive cookbook sitting quietly on a shelf, whereas a **Process** is a live cook actively following that recipe with a bookmark (**Program Counter**), spice bowls (**Registers**), and scratchpad (**Stack & Heap**)! To run dozens of processes safely together without overwriting each other, the OS performs **Process Management** (5-state transitions via PCBs) and **Memory Management** (isolating private virtual **Pages** onto physical RAM **Frames** via Page Tables).',
    definition:
      'Core OS kernel subsystems govern **Process Management** (PCB lifecycle across New, Ready, Running, Waiting, Terminated plus CPU scheduling) and **Memory Management** (logical-to-physical MMU translation via Paging/Segmentation and Virtual Memory).',
    keyResults: [
      {
        formula: '$$\\text{Logical Address} = \\langle \\text{Page } p,\\ \\text{Offset } d \\rangle \\xrightarrow{\\text{Page Table } f = PT[p]} \\text{Physical Address} = (f \\times \\text{PageSize}) + d$$',
        condition: 'Paging chops processes into fixed-size **Pages** mapped cleanly onto matching RAM **Frames**—eliminating **External Fragmentation** completely while keeping offset bits untouched!',
        units: 'Sizes strictly powers of $2$ (typically $4\\text{ KiB} = 2^{12}\\text{ B}$)',
      },
    ],
    derivation: [
      'A **Process Control Block (PCB)** stores PID, CPU state (`New/Ready/Running/Waiting/Terminated`), saved Registers, PC, Page Table base, and open file descriptors.',
      'Context switching saves old PCB registers cleanly and restores the next Ready process PCB during preemptive timer ticks or I/O Wait traps.',
      'In **Paging**, dividing logical address bits into upper $p$ bits (Page index) and lower $d$ bits ($2^d = \\text{Page Size}$) lets the hardware **MMU + TLB** swap $p$ into physical Frame $f$ cleanly while appending offset $d$ untouched—backing unused pages onto SSD (**Virtual Memory Demand Paging**)!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Logical-to-Physical Paging address translation & Page Table bit layout',
        method: 'Split bit count of Page Size ($4\\text{ KB} = 2^{12} \\implies 12$ offset bits) from right side first; use upper bits cleanly as Page Index $p$ into Page Table frame $f$, then recombine $(f, \\text{offset})$!',
      },
      {
        pattern: 'Tracing 5-state Process Lifecycle (`Running -> Waiting -> Ready`)',
        method: 'Notice a process requesting slow disk/network I/O goes `Running -> Waiting` (`Blocked`)—when disk completes, it returns strictly to **`Ready` queue** (`NOT` straight onto CPU `Running` unless preempting!).',
      },
    ],
    workedExample: {
      title: '16-bit virtual Paging address translation with 4 KiB pages',
      given: [
        '16-bit virtual address space ($64\\text{ KiB}$) with fixed Page Size $= 4\\text{ KiB}$ ($4096\\text{ bytes} = 2^{12}\\text{ B}$)',
        'Page Table entries: `VP#0 -> Frame 5`, `VP#1 -> Frame 2`, `VP#2 -> Frame 9`, `VP#3 -> Frame 7`',
        'CPU generates Hex logical address `0x32A4`',
      ],
      steps: [
        'Determine offset bits: $\\log_2(4096) = 12$ bits = exactly **$3$ Hex nibbles** (`2A4`)!',
        'Remaining upper $16 - 12 = 4$ bits ($1$ Hex digit) form Virtual Page Index $p = \\texttt{0x3} = 3$.',
        'Look up `VP#3` inside Page Table $\\implies$ mapped physical `Frame 7` (`0x7`).',
        'Concatenate physical Frame `7` with untouched offset `2A4` $\\implies$ Physical RAM address **`0x72A4`** (byte offset $0\\text{x}7 \\times 4096 + 0\\text{x}2\\text{A}4 = 29{,}348$)!',
      ],
      answer: 'Virtual `0x32A4` splits into Virtual Page `#3` + Offset `0x2A4`, mapping via Frame `7` to Physical **`0x72A4`**.',
    },
    commonMistakes: [
      {
        slip: 'Saying a process exiting `Waiting/Blocked` after disk read jumps immediately into `Running` state.',
        correction: 'It lands in **`Ready`** queue to wait cleanly for the CPU scheduler—only a timer interrupt sends `Running -> Ready`, whereas `Waiting -> Ready` waits its turn!',
      },
      {
        slip: 'Claiming **External Fragmentation** happens in Paging.',
        correction: 'Equal-sized frames fit ANY free frame cleanly—Paging eliminates External Fragmentation (suffering solely tiny partial-last-page **Internal Fragmentation**!).',
      },
    ],
    examAnswerSkeleton: [
      'Contrast Program (passive file) vs Process (active instance + PCB) and draw complete **5-State Lifecycle Diagram**.',
      'Explain FCFS, SJF, Priority, Round-Robin CPU schedulers cleanly.',
      'Contrast Contiguous Allocation (Internal vs External Fragmentation) against **Paging + Virtual Memory + Thrashing**.',
    ],
    checkYourself: [
      {
        q: 'What is **Thrashing** inside Virtual Memory systems?',
        a: 'When active processes demand more RAM frames than physically installed, the OS spends almost all its time swapping missing pages in and out of disk so real CPU work collapses!',
      },
      {
        q: 'How does a **Thread** differ from a full **Process**?',
        a: 'Threads inside one parent process share identical Code, Data, Heap, and open files (lightweight switching!), keeping only their own tiny Program Counter and private Stack.',
      },
    ],
  },

  'cfet:2:6': {
    intuition:
      'Commanding a computer breaks down into two competing ergonomic worlds: typing crisp shorthand orders straight to a waiting text shell (**CLI: Command-Line Interface**) vs dragging pointing icons across overlapping framed panes (**GUI: Graphical User Interface — WIMP**). Novices navigate intuitive GUIs effortlessly with zero memorization, whereas engineers automate thousand-file builds in 1 line of composable CLI shell pipelines (`cat | grep | sort`) consuming kilobytes instead of gigabytes of RAM!',
    definition:
      'The **CLI** interprets text commands typed into a command-line shell (`bash, zsh, PowerShell`), whereas the **GUI** enables visual direct manipulation via the **WIMP** paradigm (Windows, Icons, Menus, Pointer).',
    keyResults: [
      {
        formula: '$$\\text{GUI} = \\text{WIMP (Windows + Icons + Menus + Pointer)}; \\qquad \\text{CLI Power: Pipes } (A \\mid B) + \\text{Automatable Shell Scripts}$$',
        condition: 'Trade-off: **GUI** optimizes *discoverability* and low learning curve; **CLI** optimizes *speed, low memory overhead, SSH remote access, and repeatable automation*.',
        units: 'UI interaction efficiency & RAM footprint',
      },
    ],
    derivation: [
      'CLI read–eval–print shell reads strings, parses flags (`ls -la`), forks child binaries connected via byte streams (`stdin / stdout / stderr`), and executes cleanly with zero GPU display-buffer cost.',
      'GUI relies on event-driven window compositors (`X11 / Wayland / DWM`) polling cursor/touch events into overlapping visual widgets—essential for visual CAD, video editing, and zero-training consumer computing.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparing CLI vs GUI across $6$ technical engineering criteria',
        method: 'Tabulate Learning Curve, Execution Speed (expert batch vs novice), RAM/GPU Footprint, Remote Bandwidth (`SSH` vs `RDP/VNC`), Script Automation, and Visual Feedback.',
      },
    ],
    workedExample: {
      title: 'Evaluating CLI scripting vs manual GUI clicks on a 500-file remote cloud task',
      given: [
        'DevOps engineer needs to rename $500$ `.jpeg` camera captures across a headless cloud Linux VM to lowercase `.jpg` over a slow $256\\text{ kbps}$ mobile hotspot',
      ],
      steps: [
        'GUI approach over VNC/Remote Desktop: sluggish frame updates over $256\\text{ kbps}$, zero safe undo across $500$ manual right-click renames, massive RAM spent on idle window manager.',
        'CLI approach over `SSH`: transfers pure text keystrokes ($< 1\\text{ KB}$) and runs one deterministic composable loop: `for f in *.jpeg; do mv "$f" "${f%.jpeg}.jpg"; done` in $< 0.2\\text{ s}$ cleanly!',
        'Verify with `--dry-run` / `echo` preview first to preserve script safety.',
      ],
      answer: 'CLI over SSH wins massively in automation, speed ($<0.2\\text{ s}$), low bandwidth, and zero desktop RAM cost.',
    },
    commonMistakes: [
      {
        slip: 'Declaring CLI completely obsolete after modern touchscreens and GUIs arrived.',
        correction: 'Virtually 100% of cloud servers, CI/CD build pipelines, Docker containers, and embedded Linux routers omit GUIs completely and rely strictly on lightweight CLI shells!',
      },
      {
        slip: 'Claiming CLI executes binary math instructions inherently *faster* than identical underlying compiled programs launched from a GUI.',
        correction: 'Both run identical compiled machine binaries—CLI feels faster for experts solely due to zero window animations, piped batching, and zero mouse travel!',
      },
    ],
    examAnswerSkeleton: [
      'Define CLI (Shell interpreter `sh/bash/cmd/ps`) vs GUI (**WIMP** Components).',
      'Draw $6$-row comparison table covering Learning Curve, Memory/CPU overhead, Scripting/Piping, Multi-tasking display, Bandwidth, and Error Tolerance.',
      'Conclude how engineers unite both (IDE + integrated terminal).',
    ],
    checkYourself: [
      {
        q: 'What do the four letters in the GUI acronym **WIMP** stand for?',
        a: '**W**indows, **I**cons, **M**enus, and **P**ointer.',
      },
      {
        q: 'How does the Unix pipe symbol `|` empower CLI users compared to isolated GUI dialogs?',
        a: 'Pipes route raw text `stdout` of one small focused tool directly into `stdin` of the next (`grep error app.log | wc -l`), composing thousands of workflows dynamically.',
      },
    ],
  },

  'cfet:2:7': {
    intuition:
      'Think of raw SSD/HDD sectors like unnumbered warehouse boxes: an OS **File System** paints clean aisles, shelf labels (directories), and index manifests (`FAT / MFT / inodes`) tracking ownership, permissions, and scattered block pointers! Watch the family divide cleanly: **Windows** splits drives into alphabetical letters (`C:\\`, `D:\\`) separated by **backslashes**, whereas **Linux & macOS** unify ALL disks cleanly under one inverted root tree **`/`** using **forward slashes**!',
    definition:
      'A file system structures raw storage blocks into named hierarchical directories, metadata descriptors (**inodes / MFT**), permissions, and mounted paths—differing across **Windows (NTFS, drive letters)**, **Linux (ext4, single `/`, case-sensitive)**, and **macOS (APFS, Unix root + bundle GUI)**.',
    keyResults: [
      {
        formula: '$$\\text{Windows: } \\texttt{C:\\\\Users\\\\docs\\\\f.txt}\\ (\\text{NTFS}) \\quad \\text{vs} \\quad \\text{Linux: } \\texttt{/home/u/docs/f.txt}\\ (\\text{ext4}) \\quad \\text{vs} \\quad \\text{macOS APFS}$$',
        condition: '**Path Separators**: Windows uses `\\`, POSIX (Linux/macOS) uses `/`; **Case Sensitivity**: Linux (`Foo` $\\neq$ `foo`) is strictly case-sensitive whereas Windows/default macOS are case-preserving yet *case-insensitive*!',
        units: 'POSIX permissions (`r=4, w=2, x=1`, e.g. `chmod 755`)',
      },
    ],
    derivation: [
      'Journaling file systems (**NTFS, ext4, APFS**) write impending metadata edits to an intent log (*Journal*) before modifying main tables, preventing catastrophic directory corruption on sudden power cuts (unlike legacy **FAT32**, which also caps single file sizes strictly at $4\\text{ GiB}$!).',
      'In **Linux**, separate partitions or USB sticks mount seamlessly onto sub-folders like `/mnt/usb` or `/home` beneath single root `/`, decoupling directory paths completely from physical drive order.',
      'POSIX permissions grant independent `rwx` triplets across **User (Owner), Group, and Others** (e.g., `755` = `rwxr-xr-x`).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Decoding POSIX `chmod` octal masks & comparing NTFS vs ext4 vs APFS vs FAT32',
        method: 'Convert each octal digit ($0–7$) cleanly to binary `(r=4, w=2, x=1)`: Owner | Group | Others (e.g. `640` = `110 100 000` = `rw- r-- ---`)!',
      },
    ],
    workedExample: {
      title: 'Converting POSIX permissions and diagnosing FAT32 vs NTFS/ext4 cross-platform traps',
      given: [
        'Linux script `/home/ananya/build.sh` needs Owner read+write+execute, Group read+execute, Others no access',
        'Student copies a $5.2\\text{ GiB}$ Linux ISO file onto a `FAT32` USB pen drive and receives an immediate error despite $20\\text{ GiB}$ free space',
      ],
      steps: [
        'Encode permissions octally: Owner `rwx` $= 4+2+1 = 7$; Group `r-x` $= 4+0+1 = 5$; Others `---` $= 0 \\implies$ run `chmod 755`? Wait Others "no access" $= 0$ $\\implies$ **`chmod 750 build.sh`**!',
        'Diagnose USB rejection: `FAT32` tracks file length using unsigned $32$-bit integers, hard-capping any single file strictly at $2^{32} - 1 \\approx 4.0\\text{ GiB}$ regardless of total drive free space!',
        'Fix: reformat flash drive to **exFAT** (clean Windows + macOS + Linux compatibility supporting multi-terabyte files) or **NTFS/ext4**.',
      ],
      answer: 'Apply **`chmod 750 build.sh`** (`rwxr-x---`); `FAT32` rejects files $> 4\\text{ GiB}$—switch to **exFAT** cleanly.',
    },
    commonMistakes: [
      {
        slip: 'Saving `Report.txt` and `report.txt` inside the same Windows folder expecting two distinct files like Linux.',
        correction: 'Linux `ext4` keeps `Report.txt` and `report.txt` separate (case-sensitive!), whereas Windows `NTFS` treats them as identical filenames and overwrites the file!',
      },
      {
        slip: 'Unplugging USB drives mid-write assuming file writes hit NAND flash instantly without buffering.',
        correction: 'OS page caches delay physical disk flushes for speed—always click **Eject / `umount` / `sync`** before pulling USB drives!',
      },
    ],
    examAnswerSkeleton: [
      'Compare **Windows (NTFS, C:\\, ACL)** vs **Linux (ext4, /, inodes, rwx, case-sensitive)** vs **macOS (APFS, /Users, CoW snapshots)** in a clean comparison table.',
      'Explain Absolute vs Relative paths and `FAT32` ($4\\text{ GiB}$ cap) vs Journaling systems.',
      'Show quick `chmod` octal `r=4,w=2,x=1` conversion.',
    ],
    checkYourself: [
      {
        q: 'What does `Copy-on-Write` (CoW) in macOS APFS allow when duplicating a $10\\text{ GB}$ file locally?',
        a: 'Duplication finishes instantaneously consuming near-zero extra SSD bytes initially, copying changed data blocks cleanly ONLY when modified!',
      },
      {
        q: 'Why can deleting a Windows shortcut keep the underlying data intact while `rm` removes an unlinked inode in Linux?',
        a: 'Shortcuts/symlinks store purely path pointers; Linux actually removes data blocks only when ALL hard link references drop to `0` and no process holds the file open.',
      },
    ],
  },
};
