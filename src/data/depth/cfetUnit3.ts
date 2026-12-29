import { TopicDepth } from '@/types/syllabus';

export const CFET_UNIT3_DEPTH: Record<string, TopicDepth> = {
  'cfet:3:0': {
    intuition:
      'Think of isolated standalone computers like typewriters sitting inside locked offices—transferring one drawing requires copying it onto a USB stick and walking down the hall ("Sneakernet"). Wiring two or more devices via **Computer Networking** transforms disconnected islands into a shared nervous system delivering instant file/printer sharing, fault-tolerant cloud databases, voice/video calls, and centralized security backups.',
    definition:
      'A computer network is an interconnected collection of autonomous host nodes communicating over wired or wireless transmission media via switching hardware and layered communication protocols.',
    keyResults: [
      {
        formula: '$$\\text{Network} = \\text{End Hosts (Nodes)} + \\text{Transmission Media} + \\text{Interconnect Devices} + \\text{Protocols}$$',
        condition: 'Fundamental evaluation metrics: **Performance** (throughput, latency/RTT, jitter), **Reliability** (uptime, fault recovery), and **Security** (confidentiality/integrity).',
        units: 'Latency in $\\text{ms}$; Throughput in $\\text{Mbps}/\\text{Gbps}$',
      },
    ],
    derivation: [
      'A communication link decomposes into $5$ components: **Message**, **Sender**, **Receiver**, **Transmission Medium**, and **Protocol rules**.',
      'Moving from isolated standalones to networked **Resource Sharing** lets 50 lab workstations share one industrial laser printer, central database server, and mirrored RAID backup seamlessly.',
      'Transmission mode sets traffic flow symmetry: **Simplex** (one-way: FM broadcast), **Half-Duplex** (alternating turns: Walkie-Talkie), and **Full-Duplex** (simultaneous bidirectional: Ethernet / modern voice).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Simplex vs Half-Duplex vs Full-Duplex & RTT propagation delay',
        method: 'Evaluate one-way propagation delay $d/v$ (note fiber glass signal speed $v \\approx 2 \\times 10^8\\text{ m/s}$) plus packet serialization time $L/R$ cleanly.',
      },
    ],
    workedExample: {
      title: 'Computing total packet transmission plus propagation delay over optical link',
      given: [
        'Fiber optic link spanning $d = 200\\text{ km} = 2.0 \\times 10^5\\text{ m}$ (light speed in silica fiber $v = 2.0 \\times 10^8\\text{ m/s}$)',
        'Transmitting $1{,}250\\text{ Byte}$ packet ($L = 10{,}000\\text{ bits}$) at link bit rate $R = 10\\text{ Mbps} = 10^7\\text{ bps}$',
      ],
      steps: [
        'Serialization / Transmission delay (time to push bits onto fiber): $T_{\\text{tx}} = L / R = 10{,}000 / 10^7 = 1.0\\text{ ms}$.',
        'Physical Propagation delay (flight time across $200\\text{ km}$): $T_{\\text{prop}} = d / v = (2.0 \\times 10^5) / (2.0 \\times 10^8) = 1.0\\text{ ms}$.',
        'Total one-way arrival latency: $T_{\\text{total}} = T_{\\text{tx}} + T_{\\text{prop}} = 1.0 + 1.0 = 2.0\\text{ ms}$ (Round-Trip Time $\\ge 2 T_{\\text{prop}} = 2.0\\text{ ms}$).',
      ],
      answer: 'Transmission delay $1.0\\text{ ms}$ + propagation delay $1.0\\text{ ms} = 2.0\\text{ ms}$ one-way delivery latency.',
    },
    commonMistakes: [
      {
        slip: 'Saying **Bandwidth/Bitrate** (`1 Gbps`) determines how fast a single small ping signal travels cross-country.',
        correction: 'Bandwidth governs *lane width* (bits pushed per second), whereas end-to-end ping time depends heavily on *Propagation Latency* fixed by speed of light ($d/v$)!',
      },
      {
        slip: 'Treating Half-Duplex and Full-Duplex identical because traffic goes both directions eventually.',
        correction: 'Half-Duplex uses one shared lane alternately (collisions occur if both speak together); Full-Duplex gives dedicated simultaneous transmit + receive paths.',
      },
    ],
    examAnswerSkeleton: [
      'Define Computer Network + $5$ communication components (Message, Sender, Receiver, Medium, Protocol).',
      'Compare **Simplex, Half-Duplex, Full-Duplex** with real hardware examples.',
      'Summarize Performance, Reliability, Resource Sharing, Scalability benefits and Latency components.',
    ],
    checkYourself: [
      {
        q: 'Contrast **Bandwidth**, **Throughput**, and **Latency** cleanly.',
        a: 'Bandwidth = theoretical link capacity; Throughput = actual measured successful data rate under traffic; Latency = delay between send and arrival.',
      },
      {
        q: 'Classify commercial FM radio, a Walkie-Talkie, and a phone voice call by transmission duplex mode.',
        a: 'FM radio = Simplex; Walkie-Talkie = Half-Duplex; Phone call = Full-Duplex.',
      },
    ],
  },

  'cfet:3:1': {
    intuition:
      'Signals cross space down two contrasting highways: **Guided Media** confine electrical pulses or laser flashes tightly inside physical cables—**Twisted Pair** cancels noise cheaply via twisted copper helices (`Cat6` LAN), **Coaxial** wraps solid copper armor against RF hum, and **Optical Fiber** glides interference-proof laser pulses down hair-thin glass strands; **Unguided Media** radiate radio, microwave, and infrared waves freely through air/vacuum!',
    definition:
      'Transmission media carry physical electromagnetic signals across **Guided (Wired)** channels (UTP/STP Twisted Pair, Coaxial, Optical Fiber) and **Unguided (Wireless)** free-space bands (Radio, Line-of-Sight Microwave, Infrared).',
    keyResults: [
      {
        formula: '$$\\text{Guided: Twisted Pair } (\\le 100\\text{ m}) < \\text{Coax } (\\sim 500\\text{ m}) < \\text{Optical Fiber } (> 40\\text{ km, EMI-immune)}$$',
        condition: 'Ethernet Cat5e/Cat6 limits straight copper runs cleanly to $100\\text{ m}$ due to ohmic attenuation and near-end crosstalk; SMF fiber runs dozens of kilometers repeaterless!',
        units: 'Attenuation in $\\text{dB/km}$; frequencies in $\\text{MHz}/\\text{GHz}$',
      },
    ],
    derivation: [
      'Why *twist* UTP copper wire pairs? Adjacent external motor/AC interference induces equal opposite noise voltages on alternating twists, canceling cleanly at differential receivers!',
      'Coaxial shields one thick inner wire inside concentric foil+braid mesh for wider VHF TV/cable broadband stability.',
      'Optical fiber ditches copper completely—total internal reflection traps $1310/1550\\text{ nm}$ photons inside glass core ($n_1 > n_2$), delivering complete immunity to lightning, EMI, and wiretapping alongside multi-terabit capacity.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Selecting Guided vs Unguided medium under cost, distance, EMI, and speed constraints',
        method: 'Office desks ($< 90\\text{ m}$) = Cat6 UTP; Noisy factory floor / Campus backbone ($> 500\\text{ m}$) = Optical Fiber; Remote mountains/oceans = Satellite Microwave; TV remote = Infrared (wall-blocked!).',
      },
    ],
    workedExample: {
      title: 'Choosing and justifying transmission media across a noisy campus backbone vs office desks',
      given: [
        'Engineering institute linking Admin block to Workshop block across $450\\text{ m}$ beside a noisy $11\\text{ kV}$ transformer corridor, plus $40$ PCs inside one lab',
      ],
      steps: [
        'Between buildings ($450\\text{ m}$ past high-voltage $11\\text{ kV}$ switching equipment): reject Cat6 copper completely—exceeds $100\\text{ m}$ limit and picks up dangerous ground-loop surges + electromagnetic crosstalk!',
        'Select **Single-Mode Optical Fiber (SMF)** for the $450\\text{ m}$ trunk: glass insulator gives $100\\%$ EMI immunity, zero ground potential difference, and $10+\\text{ Gbps}$ headroom.',
        'Inside the clean office room ($< 30\\text{ m}$ drops): terminate switches onto affordable flexible **Cat6 UTP** RJ-45 copper drops cleanly ($1\\text{ Gbps}$ up to $100\\text{ m}$).',
      ],
      answer: 'Use **Optical Fiber** for the $450\\text{ m}$ EMI-exposed campus backbone and **Cat6 UTP Twisted Pair** for short $< 100\\text{ m}$ indoor lab drops.',
    },
    commonMistakes: [
      {
        slip: 'Explaining copper twisting solely as mechanical strengthening against snapping.',
        correction: 'Pairs twist tightly at staggered pitch rates *specifically to cancel external electromagnetic noise and cross-pair crosstalk* via common-mode rejection!',
      },
      {
        slip: 'Running Infrared links cleanly through brick office walls like Wi-Fi radio.',
        correction: 'Short-wavelength infrared ($850–950\\text{ nm}$) stops dead at opaque walls (preventing neighbor interference yet forcing strict line-of-sight).',
      },
    ],
    examAnswerSkeleton: [
      'Classify Guided vs Unguided tree cleanly.',
      'Compare **UTP/STP Twisted Pair, Coaxial, Optical Fiber** across construction, cost, range, EMI immunity, and bandwidth.',
      'Compare **Radio (omnidirectional), Microwave (parabolic dish LOS / Geostationary vs LEO satellite), and Infrared**.',
    ],
    checkYourself: [
      {
        q: 'Contrast UTP (Unshielded) vs STP (Shielded Twisted Pair).',
        a: 'STP wraps individual pairs or full bundles inside grounded metallic foil braid blocking heavy industrial EMI at higher stiffness/cost vs flexible cheap office UTP.',
      },
      {
        q: 'Why does Geostationary ($36{,}000\\text{ km}$) satellite internet add noticeable $\\sim 500–600\\text{ ms}$ lag compared to Starlink LEO ($550\\text{ km}$)?',
        a: 'Up-and-down microwave trips covering $72{,}000+\\text{ km}$ twice at speed $c$ add inescapable half-second physical propagation delay!',
      },
    ],
  },

  'cfet:3:2': {
    intuition:
      'Think of shipping data bytes like squeezing traffic onto a highway: **Baseband Digital** uses voltage pulses directly on short local cables (`Ethernet`), **Broadband Analog Modulation (`ASK/FSK/PSK/QAM`)** packages bits neatly onto radio carriers (`Wi-Fi/5G`), **Switching** picks whether to reserve a dedicated empty phone tunnel upfront (**Circuit Switching**) or chop messages into independent addressed envelopes hopping shared roads (**Packet Switching**), while **Nyquist & Shannon** set strict physics ceilings on bit rate!',
    definition:
      'Network data transmission converts bits into baseband or carrier-modulated signals via **Circuit** vs **Packet Switching** and **TDM/FDM/WDM Multiplexing**, upper-bounded noiselessly by Nyquist and with thermal noise by **Shannon–Hartley**: $C = B\\log_2(1 + \\text{SNR})$.',
    keyResults: [
      {
        formula: '$$C_{\\text{Nyquist}} = 2 B\\log_2 M\\ (\\text{noiseless}), \\qquad C_{\\text{Shannon}} = B\\log_2(1 + \\text{SNR})\\ [\\text{bps}]$$',
        condition: 'Must convert **dB** Signal-to-Noise Ratio strictly to linear power ratio FIRST ($\\text{SNR}_{\\text{linear}} = 10^{\\text{SNR}_{\\text{dB}}/10}$) before adding $1$ inside Shannon’s $\\log_2$!',
        units: 'Bandwidth $B$ in $\\text{Hz}$; Capacity $C$ in $\\text{bps}$',
      },
    ],
    derivation: [
      'A noiseless channel of analog passband $B$ carries at most $2B$ independent symbols/s (**Nyquist limit**); encoding $M$ voltage levels per symbol carries $\\log_2 M$ bits/symbol.',
      'Real thermal noise bounds distinguishable voltage tiers: Shannon proved maximum error-free bit rate saturates cleanly at $C = B\\log_2(1 + S/N)$.',
      '**Circuit Switching** locks exclusive bandwidth for duration (zero jitter, wastes idle silence), whereas **Packet Switching** statistically shares links per packet (high utilization, variable queuing delay) and **Multiplexing** shares cables across **FDM** (frequencies), **TDM** (time slots), or optical **WDM** colors!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Shannon capacity $C = B\\log_2(1 + \\text{SNR})$ (watching linear vs dB trap!)',
        method: 'Check whether $\\text{SNR}$ is unitless power ratio or $\\text{dB}$! Convert $\\text{dB} \\to 10^{\\text{dB}/10}$ BEFORE computing $\\log_2(1 + \\text{SNR})$!',
      },
    ],
    workedExample: {
      title: 'Evaluating Shannon upper channel capacity on a 20 MHz noisy wireless band',
      given: [
        'Wireless Wi-Fi sub-channel of bandwidth $B = 20\\text{ MHz} = 2.0 \\times 10^7\\text{ Hz}$',
        'Measured linear Signal-to-Noise Power Ratio $\\text{SNR} = 15$ (approximately $11.76\\text{ dB}$)',
      ],
      steps: [
        'Notice $\\text{SNR} = 15$ is already linear power ratio ($S/N = 15$), so $(1 + \\text{SNR}) = 16$.',
        'Evaluate spectral efficiency factor: $\\log_2(16) = 4\\text{ bits/s/Hz}$.',
        'Multiply by analog bandwidth: $C = 20\\text{ MHz} \\times 4 = 80.0\\text{ Mbps}$ theoretical error-free limit!',
      ],
      answer: 'Shannon maximum achievable bitrate over $20\\text{ MHz}$ at $\\text{SNR} = 15$ is exact $80.0\\text{ Mbps}$.',
    },
    commonMistakes: [
      {
        slip: 'Plugging raw decibels directly into Shannon: `B * log2(1 + 30 dB)` instead of converting $30\\text{ dB} = 10^{30/10} = 1000$!',
        correction: 'Plugging `30` gives $\\sim 5\\times$ capacity error—always invert $\\text{dB}$ via $10^{\\text{dB}/10}$ first!',
      },
      {
        slip: 'Saying Circuit Switching maximizes Internet efficiency for bursty web browsing.',
        correction: 'Reserving dedicated circuits leaves lines silent $90\\%$ of the time while humans read web pages—Internet uses **Packet Switching** precisely to multiplex bursts efficiently!',
      },
    ],
    examAnswerSkeleton: [
      'Contrast **Serial vs Parallel** transmission and **Asynchronous** (start/stop framing) vs **Synchronous** (clocked block frames).',
      'Compare **Circuit Switching** vs **Packet Switching** and **FDM / TDM / WDM** multiplexing.',
      'Quote **Nyquist** ($2B\\log_2 M$) and **Shannon–Hartley** ($B\\log_2(1+\\text{SNR})$) laws cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why did modern high-speed links (`PCIe, SATA, USB, Ethernet`) abandon wide multi-wire **Parallel** buses for fast **Serial** lanes?',
        a: 'Tiny micron differences in PCB trace length cause multi-wire **clock skew** and crosstalk at gigahertz rates—differential serial lanes embed clocks cleanly without skew!',
      },
      {
        q: 'What does **WDM (Wavelength Division Multiplexing)** let one hair-thin fiber strand do?',
        a: 'Transmits dozens of distinct infrared laser colors simultaneously down the same core glass—expanding link bandwidth cleanly without digging fresh trenches!',
      },
    ],
  },

  'cfet:3:3': {
    intuition:
      'Think of zooming out continuously on Google Maps across geographical network scale: a personal wearable Bluetooth watch around your desk is a **PAN** ($10\\text{ m}$); wiring classrooms and labs inside one campus forms a high-speed privately owned **LAN** ($10\\text{ m}–2\\text{ km}$); stitching city campuses together via fiber rings builds a **MAN** ($5–50\\text{ km}$); and spanning continents through leased submarine telecom carriers constructs the global **WAN** ($>100\\text{ km}$).',
    definition:
      'Computer networks classify by spatial footprint, ownership, and switching tech into **PAN** ($<10\\text{ m}$), **LAN** (single building/campus, Ethernet/Wi-Fi), **MAN** (city/metro ring), and **WAN** (regional/global carrier backbone).',
    keyResults: [
      {
        formula: '$$\\text{PAN } (\\sim 10\\text{ m}) \\subset \\text{LAN } (\\le 2\\text{ km}) \\subset \\text{MAN } (5–50\\text{ km}) \\subset \\text{WAN } (\\text{Global})$$',
        condition: 'Trade-off: moving outward from LAN $\\to$ WAN decreases privately owned infrastructure control and increases round-trip latency while switching from Layer-2 frames to Layer-3 routed WAN hops.',
        units: 'Geographic span & latency scale',
      },
    ],
    derivation: [
      'A **LAN** operates privately under single IT control using low-cost switches & Wi-Fi access points delivering $1–10\\text{ Gbps}$ at sub-millisecond ping.',
      'A **MAN** interconnects multiple city branches (`Metro Fiber Ring`, city-wide Cable TV broadband) typically via leased fiber.',
      'A **WAN** interconnects distant LANs across nations/oceans through ISP telecom routers (`MPLS, fiber trunks, submarine cables, satellites`) forming the global Internet backbone (`WAN of interconnected LANs`).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Contrasting PAN, LAN, MAN, and WAN across $6$ key properties',
        method: 'Tabulate Range, Speed, Delay, Cost/Ownership (private vs leased telecom ISP), Error Rate, and Real Example cleanly.',
      },
    ],
    workedExample: {
      title: 'Designing a multi-campus university network hierarchy across PAN/LAN/MAN/WAN',
      given: [
        'Engineering university spans: smart wearable lab watch $\\to$ Electronics lab PCs $\\to$ twin city branches $18\\text{ km}$ apart $\\to$ cloud repository across oceans',
      ],
      steps: [
        'Lab smartwatch syncing telemetry $1.5\\text{ m}$ to student laptop $\\implies$ **PAN** (`Bluetooth IEEE 802.15.1`).',
        '60 PCs wired to Gigabit floor switch inside CS Department $\\implies$ **LAN** (`IEEE 802.3 Ethernet / 802.11 Wi-Fi`, $< 1\\text{ ms}$ RTT).',
        'Connecting North City Campus to South City Exam Office $18\\text{ km}$ apart over city fiber $\\implies$ **MAN** (`Metro Ethernet / leased fiber ring`).',
        'Syncing student portals cleanly to central cloud servers nationwide $\\implies$ **WAN** (`ISP BGP routed Internet`).',
      ],
      answer: 'Wearable = PAN; Building lab = LAN; $18\\text{ km}$ city link = MAN; nationwide cloud connectivity = WAN.',
    },
    commonMistakes: [
      {
        slip: 'Explaining **Internet** vs **WAN** as unrelated concepts.',
        correction: 'A corporate bank connecting Delhi and Mumbai branches via private leased fiber forms a private **WAN**, whereas **the Internet** is the world’s largest public interconnected WAN-of-WANs.',
      },
      {
        slip: 'Assuming higher speed always correlates with wider geographic range.',
        correction: 'LAN links easily reach $10–100\\text{ Gbps}$ locally for pennies, whereas wide-area links cost vastly more per bit and suffer noticeable cross-country propagation latency.',
      },
    ],
    examAnswerSkeleton: [
      'Tabulate **PAN, LAN, MAN, WAN** across Geographical Span, Speed, Delay, Ownership, Cost, and Standard Protocols.',
      'Mention specialized terms: **WLAN** (Wireless LAN), **CAN** (Campus Area Network), **SAN** (Storage Area Network), and **VPN** (secure virtual tunnel across public WAN).',
    ],
    checkYourself: [
      {
        q: 'Which network type carries highest propagation latency and highest bit-error susceptibility?',
        a: '**WAN**, because multi-hop public carrier paths span thousands of kilometers across heterogeneous routers and satellite/RF spans.',
      },
      {
        q: 'What does a **VPN (Virtual Private Network)** accomplish over an untrusted WAN?',
        a: 'Wraps private corporate LAN traffic inside encrypted IPSec/WireGuard tunnels riding safely over the public Internet.',
      },
    ],
  },

  'cfet:3:4': {
    intuition:
      'Topology maps the physical or logical layout wiring nodes together: **Bus** taps everyone onto one shared coaxial spine (cheap, one cut breaks all!); **Ring** loops uni-directionally neighbor-to-neighbor; **Star** spokes every machine cleanly into a central smart switch (modern LAN king—one cut cable drops strictly ONE PC!); **Mesh** links nodes peer-to-peer with redundant fallback paths ($n(n-1)/2$ cables!), while **Tree/Hybrid** scales campus backbones hierarchically.',
    definition:
      'Network topology specifies geometric link connectivity across **Star**, **Bus**, **Ring**, **Mesh (Full/Partial)**, **Tree**, and **Hybrid** arrangements trading cabling cost ($L$) against single-point failure resilience.',
    keyResults: [
      {
        formula: '$$L_{\\text{Full Mesh}} = \\frac{n(n - 1)}{2}\\ \\text{links}, \\quad \\text{Ports/Node} = n - 1; \\qquad L_{\\text{Star}} = n\\ \\text{links}; \\qquad L_{\\text{Bus}} = 1\\text{ backbone} + n\\text{ taps}$$',
        condition: 'Notice Full Mesh cables scale quadratically $\\mathcal{O}(n^2)$—untenable for $100$ desktop PCs ($4950$ wires!) yet ideal for small critical $5–10$ node core ISP router triangles!',
        units: 'Dedicated physical point-to-point cable links',
      },
    ],
    derivation: [
      'Connecting every node $n$ directly to all remaining $(n-1)$ nodes gives $n(n-1)$ directed links; halving for bidirectional full-duplex wires gives $n(n-1)/2$.',
      'Evaluating **Bus**: simplest initial wiring yet requires $50\\ \\Omega$ terminators on both spine ends—any terminator fracture floods reflections crashing the entire bus!',
      'Evaluating **Star**: adds central Switch hardware cost and single-point central hub risk, yet isolates EVERY individual cable break and eliminates contention collisions cleanly.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing cable counts, NIC ports, and single-fault impact across topologies',
        method: 'Apply $n(n-1)/2$ for Full Mesh vs $n$ for Star vs $n$ links for closed Ring; identify what dies if ONE wire vs ONE central hub fails!',
      },
    ],
    workedExample: {
      title: 'Quantifying link explosion and NIC ports between Full Mesh and Star for 12 nodes',
      given: [
        'Department lab interconnecting $n = 12$ engineering servers inside one rack',
        'Compare **Full Mesh** topology against **Star** topology',
      ],
      steps: [
        'In **Full Mesh**: required I/O NIC ports per server $= n - 1 = 11$ dedicated ports each.',
        'Total duplex cables in Full Mesh: $L_{\\text{mesh}} = 12 \\times 11 / 2 = 66$ direct point-to-point links ($\\implies$ survives multiple simultaneous link cuts!).',
        'In **Star**: each server needs only **$1$ NIC port**, and total cables drops $5.5\\times$ to $L_{\\text{star}} = 12$ drops meeting at one $12+$-port central Switch.',
      ],
      answer: 'Full Mesh needs $66$ cables ($11$ ports/node, zero central single point of failure); Star needs only $12$ cables ($1$ port/node, switch failure affects all).',
    },
    commonMistakes: [
      {
        slip: 'Computing Full Mesh cables as $n(n-1)$ instead of dividing by $2$.',
        correction: 'Cable between A and B serves BOTH directions—always halve $n(n-1)/2$ for bidirectional links!',
      },
      {
        slip: 'Forgetting that physical Star Ethernet wiring with an old dumb Hub actually acts *logically* as a Bus!',
        correction: 'Distinguish **Physical Topology** (wire shape) from **Logical Topology** (signal flow)—an old broadcast Hub Star passes signals logically like a single Bus collision domain!',
      },
    ],
    examAnswerSkeleton: [
      'Draw crisp diagrams for **Star, Bus (with Terminators!), Ring, Full Mesh, and Tree/Hybrid**.',
      'Tabulate cables needed ($n, 1\\text{ spine}, n, n(n-1)/2$), I/O ports/node, Single-Link Fault behavior, and Cost.',
      'Recommend Star (modern office LAN) vs Partial Mesh (ISP/core fault-tolerant routers).',
    ],
    checkYourself: [
      {
        q: 'Why do modern offices wire Ethernet desks in **Star** rather than **Bus** despite extra cable length?',
        a: 'In a coax Bus, one loose student plug or cut cable brings down the entire building and takes hours to locate; Star isolates every fault cleanly to one desk port!',
      },
      {
        q: 'Why are **Terminators** mandatory at both dead ends of a coaxial Bus spine?',
        a: 'Open cable ends bounce arriving electrical waveforms straight back down the line, colliding endlessly with incoming packets (**signal reflection**).',
      },
    ],
  },

  'cfet:3:5': {
    intuition:
      'Think of mailing an international business contract cleanly without worrying how jets, trucks, and sorting clerks operate: you focus solely on writing the letter (`Application Layer`), your assistant encrypts/formats it (`Presentation`) and tracks reply conversations (`Session`), logistics guarantees no torn pages (`Transport`), postal centers route ZIP codes (`Network`), regional trucks verify next-hop handoffs (`Data Link`), and roads move physical weight (`Physical`). **OSI 7-Layer** and **TCP/IP 4-Layer** modularize networks cleanly so Wi-Fi swaps don’t break Chrome!',
    definition:
      'Communication protocols govern packet syntax, semantics, and timing across the **7-layer OSI reference model** (Physical, Data Link, Network, Transport, Session, Presentation, Application) and the practical **4/5-layer TCP/IP Internet stack**.',
    keyResults: [
      {
        formula: '$$\\text{Encapsulation: Data} \\to \\text{Segment (L4)} \\to \\text{Packet (L3)} \\to \\text{Frame (L2 + FCS)} \\to \\text{Bits (L1)}$$',
        condition: 'Exact layer PDU names: L4 **Segment/Datagram** (Port numbers), L3 **Packet** (IP address), L2 **Frame** (MAC address + trailer!), L1 **Bits/Signals**.',
        units: 'Protocol Data Units (PDUs) across OSI layers 1–7',
      },
    ],
    derivation: [
      'Remember OSI Bottom-to-Top (`1–7`): **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way (**Physical, Data Link, Network, Transport, Session, Presentation, Application**).',
      'Encapsulation adds headers downwards on send (and L2 adds a **Trailer** FCS CRC!), while **Decapsulation** strips matching headers upward on arrival (**Peer-to-Peer Virtual Communication**).',
      'The pragmatic **TCP/IP suite** merges OSI layers $5–7$ cleanly into one unified **Application Layer** and layers $1–2$ into **Network Access (Link)**.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Mapping devices, addresses, protocols, and PDUs directly onto exact OSI Layers',
        method: 'L1 = Bits / Hub / Fiber; L2 = Frames / MAC / Switch; L3 = Packets / IP / Router; L4 = Segments / Ports / TCP & UDP; L5–7 = HTTPS / DNS / TLS / App.',
      },
    ],
    workedExample: {
      title: 'Tracing full OSI encapsulation & header overhead from browser HTTPS to Ethernet wire',
      given: [
        'Web browser sends a $1{,}000\\text{ Byte}$ HTTPS payload over IPv4 Ethernet',
        'Headers added downward: TCP ($20\\text{ B}$), IPv4 ($20\\text{ B}$), Ethernet MAC Header + FCS Trailer ($14 + 4 = 18\\text{ B}$)',
      ],
      steps: [
        'Application + Presentation (TLS encrypted) outputs $1{,}000\\text{ B}$ payload down to L4.',
        'L4 (**TCP**) prepends $20\\text{ B}$ header (Source/Dest Port `443`) $\\implies$ **$1{,}020\\text{ B}$ Segment**.',
        'L3 (**IPv4**) prepends $20\\text{ B}$ header (Source/Dest IP) $\\implies$ **$1{,}040\\text{ B}$ Packet**.',
        'L2 (**Ethernet**) wraps $14\\text{ B}$ MAC header + $4\\text{ B}$ CRC FCS trailer $\\implies$ **$1{,}058\\text{ B}$ Frame** serialized by L1 PHY as raw voltage/light pulses (`5.5%` header framing overhead!).',
      ],
      answer: 'PDUs grow Step-by-Step: $1000\\text{ B Data} \\to 1020\\text{ B Segment} \\to 1040\\text{ B Packet} \\to 1058\\text{ B Ethernet Frame}$.',
    },
    commonMistakes: [
      {
        slip: 'Saying **SSL/TLS encryption and JPEG compression** occur inside the Network or Transport layer.',
        correction: 'Data encryption, character encoding (UTF-8), and compression sit conceptually inside **Layer 6 (Presentation)** of the OSI stack!',
      },
      {
        slip: 'Omitting the **L2 Trailer** (Frame Check Sequence) by claiming every OSI layer adds strictly a front *header*.',
        correction: 'Layer 2 (Data Link) uniquely appends BOTH a header AND a rear **Trailer (CRC FCS)** so hardware checks bit corruption immediately upon reception!',
      },
    ],
    examAnswerSkeleton: [
      'Draw side-by-side **7-Layer OSI** and **4-Layer TCP/IP** diagrams listing PDU names, hardware devices, and example protocols.',
      'Illustrate **Encapsulation** downwards vs **Decapsulation** upwards cleanly.',
      'Explain benefits of layered abstraction (modularity, vendor interoperability).',
    ],
    checkYourself: [
      {
        q: 'Which layer guarantees end-to-end reliable, ordered delivery across intermediate routers (`TCP ports`)?',
        a: '**Layer 4 (Transport Layer)** breaks streams into segments with sequence numbers, flow control, and acknowledgments.',
      },
      {
        q: 'Contrast the role of **MAC Addresses (L2)** vs **IP Addresses (L3)** across a multi-hop Internet journey.',
        a: 'Destination IP address stays fixed end-to-end (`logical global host ID`), whereas L2 MAC frames rewrite cleanly per hop across each adjacent router link!',
      },
    ],
  },

  'cfet:3:6': {
    intuition:
      'Think of ascending network intelligence across three floors of postal sorting: a dumb **Hub (L1)** yells every incoming postcard down EVERY plugged wire simultaneously (giant traffic jam / half-duplex collision!); a smart **Switch (L2)** memorizes exact room-number **MAC tables** to deliver frames strictly to the target wire alone; and a **Router (L3)** reads **IP addresses** to hop packets across completely separate networks (`LAN -> Internet ISP`), paired with **Modems** (analog line translator) and **Gateways** (protocol translators)!',
    definition:
      'Network hardware spans **Repeaters/Hubs (L1 signal broadcast)**, **Bridges/Switches (L2 MAC learning & collision separation)**, **Routers (L3 IP internetworking & broadcast isolation)**, **Modems (analog/digital modulation)**, and **Gateways (L4–L7 protocol conversion)**.',
    keyResults: [
      {
        formula: '$$\\text{Hub (L1: 1 Collision + 1 Broadcast Domain)} \\to \\text{Switch (L2: Per-Port Collision)} \\to \\text{Router (L3: Isolates Broadcasts + Paths)}$$',
        condition: 'An $N$-port Switch divides traffic into **$N$ distinct Collision Domains** while sharing $1$ Broadcast Domain; each **Router** interface terminates broadcast storms cleanly!',
        units: 'OSI Layer alignment & Domain boundaries',
      },
    ],
    derivation: [
      '**Repeater/Hub** operates solely on electrical bits: regenerates attenuation (Repeater) or repeats identically out all remaining ports (Hub), causing collisions whenever two PCs talk simultaneously.',
      '**Switch** builds an internal **CAM MAC Table** inspecting source MACs on incoming ports, forwarding unicast frames *exclusively* out the destination port at full wire speed (eliminating collisions via full-duplex buffers!).',
      '**Router** inspects destination **IP** against longest-prefix Routing Tables, drops Layer-2 LAN broadcast noise cleanly, and connects incompatible link technologies (Ethernet LAN $\\to$ Fiber/DSL WAN).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Counting Collision Domains and Broadcast Domains on mixed Hub/Switch/Router topologies',
        method: 'Step 1: Every active Router port splits **Broadcast Domains** cleanly; Step 2: Every active Switch port splits **Collision Domains**, whereas EVERY Hub port lumps together into **1 single Collision Domain**!',
      },
    ],
    workedExample: {
      title: 'Counting Collision vs Broadcast Domains across Router, Switch, and Hub segments',
      given: [
        'One Router (`R1`) with 2 active LAN ports: Port-A connects to an `8-port Switch` (holding $6$ PCs); Port-B connects directly to a legacy `4-port Hub` (holding $3$ PCs)',
      ],
      steps: [
        '**Broadcast Domains:** Routers isolate LAN broadcasts completely $\\implies$ Port-A segment forms Broadcast Domain 1, Port-B segment forms Broadcast Domain 2 = **$2$ Broadcast Domains**.',
        '**Collision Domains on Switch (Port-A):** Every connected Switch link creates its own dedicated full-duplex Collision Domain ($6$ PC links + $1$ Switch-to-Router uplink = **$7$** Collision Domains).',
        '**Collision Domain on Hub (Port-B):** Hub shares one electrical wire across all ports (`Hub + 3 PCs + Router uplink` = **$1$ single Collision Domain**!).',
        'Total Collision Domains = $7 + 1 = 8$!',
      ],
      answer: 'Network has **$2$ Broadcast Domains** and **$8$ Collision Domains** ($7$ Switch links + $1$ shared Hub).',
    },
    commonMistakes: [
      {
        slip: 'Saying a Layer-2 Ethernet **Switch** divides **Broadcast Domains** identically to a Router.',
        correction: 'Unless configured into separate **VLANs**, an ordinary Switch floods broadcast ARP frames (all-1s `0xFF` six-octet destination MAC) out ALL active ports ($1$ shared Broadcast Domain)—only a **Router (L3)** blocks broadcast storms!',
      },
      {
        slip: 'Calling the home Wi-Fi box simply "the Modem" when it actually packs Modem + Router + 4-port Switch + Wi-Fi AP inside one plastic shell.',
        correction: 'Exam questions separate pure functions cleanly: **Modem** modulates/demodulates phone/coax/ISP signals; **Router** assigns private NAT IPs and routes between LAN and ISP WAN!',
      },
    ],
    examAnswerSkeleton: [
      'Tabulate **Hub, Switch, Router, Modem, Gateway, Repeater** across OSI Layer, Addressing Used (`None/MAC/IP/App`), Collision Domain behavior, and Speed.',
      'Explain Switch MAC table learning + Unknown-Unicast Flooding cleanly.',
      'Contrast **Router** (links distinct IP subnets at L3) vs **Gateway** (bridges mismatched upper-layer protocols, e.g., email SMTP $\\leftrightarrow$ proprietary API).',
    ],
    checkYourself: [
      {
        q: 'What does a Switch do the *very first instant* a newly plugged-in PC sends a frame to an unknown destination MAC not yet in its CAM table?',
        a: 'It records the sender’s Source MAC on that incoming port and momentarily **floods** the unknown frame out all *other* ports until the target replies and teaches the table!',
      },
      {
        q: 'Why can’t a pure Repeater fix a noisy distorted Ethernet cable indefinitely?',
        a: 'Unlike regenerative switches decoding full digital frames cleanly, dumb physical repeaters amplify analog noise alongside weak pulses beyond $4$-repeater timing bounds.',
      },
    ],
  },

  'cfet:3:7': {
    intuition:
      'Think of untethering laptops and wearables from wall patch cords by surfing three tailored wireless standards cleanly: **Wi-Fi (`IEEE 802.11`)** blasts dozens to thousands of megabits across $2.4/5/6\\text{ GHz}$ home/campus rooms using **CSMA/CA** ("listen politely + RTS/CTS before speaking because you can’t detect collisions while broadcasting!"); **Bluetooth (`IEEE 802.15.1`)** pairs low-power peripherals across $10\\text{ m}$ Piconets; and **Cellular (`4G LTE / 5G NR`)** hands roaming high-speed devices seamlessly across hexagonal tower cells!',
    definition:
      'Wireless networking uses unguided RF standards—**Wi-Fi (IEEE 802.11)** WLANs with **CSMA/CA** contention, **Bluetooth (IEEE 802.15.1)** short-range PANs, and cellular **4G/5G** handoff grids secured via WPA2/WPA3.',
    keyResults: [
      {
        formula: '$$\\text{Wi-Fi: IEEE 802.11 } (2.4 / 5 / 6\\text{ GHz, } \\sim 50–100\\text{ m}); \\qquad \\text{Bluetooth: IEEE 802.15.1 } (2.4\\text{ GHz, } \\sim 10\\text{ m, FHSS})$$',
        condition: 'Trade-off: **$2.4\\text{ GHz}$** punches cleanly through concrete brick walls farther (only $3$ non-overlapping channels `1, 6, 11`!), whereas **$5\\text{ GHz}$ / $6\\text{ GHz}$** offers blinding speed and zero neighbor congestion over shorter wall range.',
        units: 'Spectrum frequency ($\\text{GHz}$), Range ($\\text{m}$), WPA3 encryption',
      },
    ],
    derivation: [
      'Wired Ethernet (`CSMA/CD`) senses cable voltage during send to abort instant collisions; wireless transmitters drown out incoming echoes with their own loud antenna (**Hidden Terminal Problem**)—forcing Wi-Fi into **CSMA/CA (Collision Avoidance)** with random backoff timers + ACK frames + optional RTS/CTS handshakes!',
      'Bluetooth splits $2.4\\text{ GHz}$ into $79$ narrow hops flipping $1600\\text{ times/sec}$ (**Frequency-Hopping Spread Spectrum, FHSS**) avoiding noisy Wi-Fi overlap smoothly inside a 1-Primary + $\\le 7$-Secondary **Piconet**.',
      'Cellular networks reuse scarce tower frequencies smoothly across distant hexagonal cells while handling mobile **Handoff** smoothly at highway speed.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Comparing $2.4\\text{ GHz}$ vs $5\\text{ GHz}$ Wi-Fi & CSMA/CD vs CSMA/CA',
        method: 'Remember wired Ethernet = CSMA/**CD** (Detect after impact), Wi-Fi = CSMA/**CA** (Avoid via virtual carrier sense + ACK because radio cannot hear while talking + Hidden Node)!',
      },
    ],
    workedExample: {
      title: 'Resolving Hidden Terminal interference via 802.11 CSMA/CA RTS/CTS handshake',
      given: [
        'Router Access Point `AP` sits in the hallway; Laptop `A` sits in West bedroom and Laptop `C` sits in East bedroom too far apart to hear each other directly',
      ],
      steps: [
        '**Problem (Hidden Node):** Both `A` and `C` sense quiet air locally and transmit simultaneously onto `AP`, scrambling both frames invisibly!',
        '**RTS/CTS Solution:** `A` sends tiny **RTS (Request to Send)** asking for $3.0\\text{ ms}$; central `AP` replies with broadcast **CTS (Clear to Send)** reaching BOTH bedrooms.',
        '`C` reads `AP`’s CTS duration (`NAV` Network Allocation Vector) and silently holds off cleanly for $3.0\\text{ ms}$ while `A` finishes uninterrupted and receives its `ACK`!',
      ],
      answer: 'CTS broadcasts reserve channel quiet-time (`NAV`) around `AP`, solving the Hidden Terminal collision cleanly.',
    },
    commonMistakes: [
      {
        slip: 'Saying Wi-Fi uses **CSMA/CD (Collision Detection)** just like old copper Ethernet.',
        correction: 'Radios are typically half-duplex on a shared frequency—local transmit power saturates the receiver antenna, forcing Wi-Fi to use **CSMA/CA (Collision Avoidance)**!',
      },
      {
        slip: 'Putting three crowded campus routers on overlapping $2.4\\text{ GHz}$ channels (`1, 2, 3`).',
        correction: 'Because $2.4\\text{ GHz}$ channels span $22\\text{ MHz}$ wide on $5\\text{ MHz}$ centers, ONLY channels **`1, 6, and 11`** sit cleanly non-overlapping!',
      },
    ],
    examAnswerSkeleton: [
      'Contrast **Wi-Fi (802.11a/b/g/n/ac/ax: $2.4/5/6\\text{ GHz}$)** vs **Bluetooth (Classic vs BLE 802.15.1)** vs **4G/5G Cellular**.',
      'Explain **CSMA/CA**, **Hidden Terminal Problem**, and **RTS/CTS**.',
      'Contrast security evolution cleanly: broken **WEP** $\\to$ **WPA2 (AES-CCMP)** $\\to$ **WPA3 (SAE forward secrecy)**.',
    ],
    checkYourself: [
      {
        q: 'Why does **Bluetooth Low Energy (BLE)** run smartwatches for months on a tiny coin cell unlike Wi-Fi?',
        a: 'BLE transmits brief micro-burst sensor beacons staying in microamp deep-sleep $> 99\\%$ of the time rather than keeping high-power wide-band Wi-Fi links continuously awake.',
      },
      {
        q: 'Why should Wi-Fi routers NEVER be left on legacy **WEP** or **WPA-TKIP** security?',
        a: 'WEP RC4 initialization vectors crack within seconds using free passive capture tools—always enforce **WPA2-AES** or **WPA3**!',
      },
    ],
  },

  'cfet:3:8': {
    intuition:
      'Think of the **Internet** as a vast decentralized federation of connected autonomous networks exchanging packets globally via standardized **TCP/IP**. Every connected interface needs a unique mailing address (**IP Address**): aging **IPv4** uses $32$ bits written as four dotted `0–255` octets (`~4.3 billion` total—already exhausted, stretched via **NAT**!), while modern **IPv6** uses $128$ bits written as eight hex quartets yielding $3.4 \\times 10^{38}$ addresses—plenty for every grain of sand on Earth!',
    definition:
      'IP addresses identify network interfaces across Layer 3 globally, splitting into **Network Prefix + Host ID** via **Subnet Masks / CIDR (`/n`)** across **32-bit IPv4** and **128-bit IPv6**.',
    keyResults: [
      {
        formula: '$$\\text{Usable Hosts} = 2^{32 - n} - 2 \\ (\\text{IPv4 CIDR } /n); \\qquad \\text{IPv4: } 32\\text{ bits (4 octets)} \\quad \\text{vs} \\quad \\text{IPv6: } 128\\text{ bits (8 hex groups)}$$',
        condition: 'Must subtract **2** reserved addresses per IPv4 subnet (all-0s **Network ID** + all-1s **Broadcast Address**); Private RFC-1918 ranges: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`!',
        units: 'Bits / Octets; Host count integers',
      },
    ],
    derivation: [
      'IPv4 bit-masking bitwise-ANDs `(IP & SubnetMask)` to extract common **Network ID**: hosts sharing Network ID communicate via local switch directly; mismatched networks route through **Default Gateway**!',
      'Historically split into rigid Classes A (`/8`), B (`/16`), C (`/24`), D (Multicast `224–239`), E (Experimental); modern **CIDR (Classless Inter-Domain Routing)** moves mask `/n` seamlessly to any bit boundary.',
      'IPv6 simplifies headers cleanly (zero router fragmentation, built-in IPsec/SLAAC auto-config, omits broadcast for multicast, compresses zero blocks once via `::`).',
    ],
    standardProblemTypes: [
      {
        pattern: 'Computing CIDR Network ID, Broadcast, First/Last Usable Host, and Private-vs-Public ID',
        method: 'Borrow `b` subnet bits from host side (`new prefix = old + b`), compute block step $256 - \\text{last mask octet}$, and drop first (Network) + last (Broadcast) IP per block!',
      },
    ],
    workedExample: {
      title: 'CIDR /27 subnet splitting for 30-host engineering classrooms',
      given: [
        'Department assigned private block `172.16.50.0/24` to carve into $8$ equal student lab subnets',
      ],
      steps: [
        'Borrow $b = 3$ bits ($2^3 = 8$ subnets) $\\implies$ new prefix `/24 + 3 = /27` (Mask `255.255.255.224` since `128+64+32 = 224`).',
        'Host bits remaining: $32 - 27 = 5$ bits $\\implies$ block size $= 2^5 = 32$ addresses per subnet, giving **$32 - 2 = 30$ usable hosts** per lab!',
        'List Subnet 0: Network `172.16.50.0`, Usable `.1 – .30`, Broadcast `172.16.50.31`.',
        'List Subnet 1: Network `172.16.50.32`, Usable `.33 – .62`, Broadcast `172.16.50.63` (stepping by $+32$ cleanly through `.224–.255`!).',
      ],
      answer: '`/27` (`255.255.255.224`) yields $8$ blocks of $30$ usable IPs each (e.g. Lab 1 `.1–.30`, Lab 2 `.33–.62`).',
    },
    commonMistakes: [
      {
        slip: 'Assigning `192.168.1.0` or `.255` to a real laptop interface on a `/24` LAN.',
        correction: 'The very first address (`host=0s`) identifies the Network itself and the last (`host=1s`) is the Broadcast address—both stay reserved off usable hosts!',
      },
      {
        slip: 'Using `::` double-colon shorthand *twice* inside a single IPv6 string (`2001::db8::1`).',
        correction: 'RFC 4291 allows `::` **AT MOST ONCE** per IPv6 address—appearing twice makes missing zero-group counts ambiguous!',
      },
    ],
    examAnswerSkeleton: [
      'Contrast **Public vs Private (`10.x, 172.16-31.x, 192.168.x`) + NAT** and Loopback (`127.0.0.1` / `::1`).',
      'Compare **IPv4 ($32$-bit dotted decimal)** vs **IPv6 ($128$-bit colon hex)** cleanly in a 6-row table.',
      'Explain Classful A–E + **CIDR Subnet Mask** bitwise AND extraction.',
    ],
    checkYourself: [
      {
        q: 'How do billions of home phones share just ONE public IP address from an ISP?',
        a: '**NAT (Network Address Translation)** rewrites private LAN `192.168.x.y:port` sessions dynamically onto the home router’s single public WAN IP+port table!',
      },
      {
        q: 'What does `ping 127.0.0.1` test cleanly without touching external cables?',
        a: 'Internal OS **Loopback** tests whether the local machine’s own TCP/IP software stack functions smoothly!',
      },
    ],
  },

  'cfet:3:9': {
    intuition:
      'Step onto Layer 4 & Layer 7 Internet protocols powering every browser click: **TCP** acts like registered certified courier mail (3-way handshake `SYN -> SYN-ACK -> ACK`, retries dropped chunks, guarantees order!), whereas **UDP** acts like throwing rapid postcards cleanly without waiting for receipts (fast minimal lag for live VoIP/DNS/gaming!); atop them run **HTTP/HTTPS** (web page requests, Port `80/443`), **FTP** (file transfers, `20/21`), **DNS** (phonebook turning domain text cleanly to IPs, Port `53`), and structured **URLs**!',
    definition:
      'Core Internet transport and application protocols divide between reliable connection-oriented **TCP** and fast connectionless **UDP**, serving **HTTP/HTTPS**, **FTP**, **SMTP**, and **DNS** resource location via canonical **URLs**.',
    keyResults: [
      {
        formula: '$$\\text{URL} = \\text{Scheme } (\\texttt{https}) + \\text{Host } (\\texttt{site.in}) + \\text{Port } (:443) + \\text{Path } (/\\dots) + \\text{?Query} + \\text{\\#Fragment}$$',
        condition: 'Memorize standard well-known ports: `HTTP = 80`, `HTTPS = 443`, `FTP = 20/21`, `SSH = 22`, `SMTP = 25`, `DNS = 53` (UDP mostly / TCP zone transfer).',
        units: 'Ports $0–65535$; 3-way TCP handshake',
      },
    ],
    derivation: [
      '**TCP 3-Way Handshake** (`Client SYN -> Server SYN-ACK -> Client ACK`) synchronizes sequence counters and receive buffers cleanly before transferring user payloads (`HTTP/FTP/SSH`).',
      '**UDP** drops handshake, retransmissions, and congestion throttling completely—shrinking header size from $20\\text{ B}$ down to $8\\text{ B}$ so delayed video frames simply drop smoothly rather than stalling live audio!',
      '**DNS Resolution** resolves human `example.edu` recursively via Local Cache $\\to$ Root `.` $\\to$ TLD `.edu` $\\to$ Authoritative nameserver to return exact IPv4 (`A`) / IPv6 (`AAAA`) records before TCP opens!',
    ],
    standardProblemTypes: [
      {
        pattern: 'Dissecting URL segments & matching applications to TCP vs UDP + exact port numbers',
        method: 'Web browsing/Banking/Email/Files = **TCP** (cannot afford lost bytes); Live Zoom audio/DNS quick lookups/DHCP/Multiplayer FPS state = **UDP** (prefers fresh speed over stalled retransmits)!',
      },
    ],
    workedExample: {
      title: 'Tracing full DNS + TCP + TLS + HTTPS request waterfall for a parsed URL',
      given: [
        'User visits `https://exam.lnjpit.ac.in:8443/results/sem1?roll=42#math` in browser',
      ],
      steps: [
        'Parse URL cleanly: Scheme = `https`, Host = `exam.lnjpit.ac.in`, Explicit Port = `8443` (default `443` overridden!), Path = `/results/sem1`, Query string = `roll=42`, Client-only Anchor Fragment = `#math` (never transmitted to server!).',
        '**DNS (UDP Port 53):** resolves `exam.lnjpit.ac.in` to its server IP.',
        '**TCP 3-Way Handshake:** Client sends `SYN` $\\to$ Server `SYN-ACK` $\\to$ Client `ACK` onto Port `8443`.',
        '**TLS + HTTP GET:** negotiate encryption certificates cleanly, then send encrypted `GET /results/sem1?roll=42 HTTP/1.1` receiving HTML `200 OK` response before scrolling to `#math`!',
      ],
      answer: 'URL splits into 6 parts; browser resolves **DNS (UDP/53)** $\\to$ opens **TCP (3-way)** $\\to$ negotiates **TLS** $\\to$ executes **HTTP GET**.',
    },
    commonMistakes: [
      {
        slip: 'Saying **DNS** uses strictly TCP or runs silently *after* HTTP fetches the page.',
        correction: 'DNS lookup happens **FIRST** (mainly over lightweight **UDP Port 53**) because Chrome cannot open a TCP socket without the server’s destination IP address!',
      },
      {
        slip: 'Assuming **FTP** encrypts login passwords automatically like modern web HTTPS.',
        correction: 'Classic **FTP (Ports 20/21)** transmits passwords and files completely in readable plaintext—modern secure transfers use **SFTP (over SSH Port 22)** or **FTPS**!',
      },
    ],
    examAnswerSkeleton: [
      'Compare **TCP vs UDP** across Connection Setup, Reliability, Ordering, Header Size (`20 B` vs `8 B`), Speed, and Use Cases.',
      'Draw the **TCP 3-Way Handshake** (`SYN, SYN-ACK, ACK`) diagram clearly.',
      'Explain **HTTP vs HTTPS**, **FTP (Control 21 + Data 20)**, **DNS Hierarchy**, and **URL Syntax** parts.',
    ],
    checkYourself: [
      {
        q: 'Why does FTP assign **two** ports (`21` and `20`) whereas HTTP uses **one** (`80/443`)?',
        a: 'FTP separates an out-of-band persistent Command/Control stream (`Port 21`) cleanly from temporary bulk File Data streams (`Port 20`).',
      },
      {
        q: 'What security hazard does switching `http://` to `https://` protect against cleanly?',
        a: 'Encrypting traffic via **TLS** prevents public Wi-Fi eavesdroppers (**Confidentiality**), verifies genuine server identity via Certificates, and stops mid-route page injection (**Integrity**)!',
      },
    ],
  },

  'cfet:3:10': {
    intuition:
      'Think of a crowded restaurant split clearly into hungry **Clients** (diners placing menu requests via API waiters) and always-listening **Servers** (central kitchen validating ingredients, querying pantry databases, and plating responses!). Scaling past simple single-computer scripts moves apps smoothly across **2-Tier** (`App -> DB`) and modern **3-Tier Web Architectures** (`Browser UI <-> App API Logic <-> Database Engine`), distinct cleanly from neighbor-equal **Peer-to-Peer (P2P)** swarms!',
    definition:
      'Client–server architecture partitions distributed computing asymmetrically between transient request-initiating **Clients** and passive always-listening resource-managing **Servers**, scaling across 2-Tier and 3-Tier systems.',
    keyResults: [
      {
        formula: '$$\\text{Client (Request via Socket)} \\xrightarrow{\\text{Stateless HTTP / API}} \\text{App Server (Business Logic)} \\xrightarrow{\\text{SQL}} \\text{Database Tier}$$',
        condition: 'Compare **Client–Server** (centralized auth/backups, bottlenecked unless load-balanced behind Reverse Proxies) against **Peer-to-Peer (`P2P`)** (zero central point of failure, BitTorrent scales upload bandwidth *up* as users join!).',
        units: 'Logical 2-Tier / 3-Tier topology',
      },
    ],
    derivation: [
      'A **Server** binds an OS port (`443`), calls `listen()`, and spawns worker threads/event loops as **Client** TCP connections arrive on demand.',
      '**2-Tier** lets client apps talk directly to SQL servers (risking heavy database schema coupling + leaked credentials on client devices!); **3-Tier** inserts a dedicated **Application Server** validating inputs, enforcing permissions, and caching hot reads via REST/JSON APIs.',
      'To handle millions of users, **Horizontal Scaling (Load Balancer + Replicated Stateless Servers + CDN)** prevents single-server collapse.',
    ],
    standardProblemTypes: [
      {
        pattern: 'Contrasting Client–Server vs P2P and 2-Tier vs 3-Tier architectures',
        method: 'Pinpoint exact advantages: Client–Server wins **central control, data consistency, ACID security**; P2P wins **resilience, zero server hosting cost, aggregate upload scaling**.',
      },
    ],
    workedExample: {
      title: 'Tracing a 3-Tier university result lookup and Load Balancer horizontal scaling',
      given: [
        '$5{,}000$ students simultaneously click `View Sem 1 Result` at 10:00 AM',
        'Architecture: Browser Client $\\to$ NGINX Load Balancer $\\to$ 4 Stateless API Servers $\\to$ Primary/Replica PostgreSQL DB + Redis Cache',
      ],
      steps: [
        'Client sends HTTPS `GET /api/result?roll=105` to Load Balancer (`Port 443`).',
        'Load Balancer picks least-busy App Server (`Tier 2`) using round-robin/health checks without students knowing internal server IPs.',
        'App Server checks Redis RAM Cache first (`hit` returns JSON in $< 2\\text{ ms}$ without overloading SQL DB!); misses query PostgreSQL (`Tier 3`), enforce roll ownership JWT token (`zero SQL exposed to browser!`), and return JSON for browser rendering (`Tier 1`).',
      ],
      answer: '3-Tier architecture keeps SQL secrets locked behind App Tier validation while Load Balancer + Cache serve $5{,}000$ concurrent requests smoothly.',
    },
    commonMistakes: [
      {
        slip: 'Saying a computer hardware chassis (`Xeon Tower`) is permanently either "only a Server" or "only a Client".',
        correction: 'Client and Server are **software roles**, NOT hardware! Your laptop acts as a HTTP Client reading Chrome while simultaneously acting as an SSH/Node Server locally!',
      },
      {
        slip: 'Exposing direct SQL Database ports (`5432/3306`) straight to mobile/web **Clients** (`2-Tier`) across the public Internet.',
        correction: 'Public direct DB connections invite instant credential theft and arbitrary SQL tampering—always place validation logic in a protective middle **Application Tier**!',
      },
    ],
    examAnswerSkeleton: [
      'Draw crisp diagrams of **Client–Server Cycle**, **2-Tier vs 3-Tier Web Stack**, and **Peer-to-Peer (P2P)**.',
      'Tabulate **Client vs Server** roles and **Client–Server vs P2P** across Administration, Cost, Fault Tolerance, Scalability, and Security.',
      'Highlight HTTP statelessness + Load Balancers cleanly.',
    ],
    checkYourself: [
      {
        q: 'Why does downloading a giant Linux ISO over **BitTorrent (P2P)** often *speed up* when thousands of peers join simultaneously, whereas a single HTTP download server slows to a crawl?',
        a: 'Every BitTorrent peer simultaneously uploads chunks it already owns to neighbors—expanding total aggregate upload capacity proportionally with swarm size!',
      },
      {
        q: 'Why are modern cloud APIs designed **Stateless** across middle App Servers?',
        a: 'When App Servers store zero local session state (using tokens/Redis instead), a Load Balancer can route consecutive user clicks seamlessly across ANY healthy server or auto-scale copies instantly!',
      },
    ],
  },
};
