import { DBc } from "../docBuilder.js";
import { TestItem } from "../tester.js";
import { TestItemSelfCheck } from "../testerItems.js";

export const data: TestItem[] = [
  // 1
  new TestItemSelfCheck(
    1,
    "What types of wired internet connections do you know? Talk about each of them.",
    DBc(
      "• DSL: Uses telephone lines, faster upload than download (asymmetric)\n• Cable Internet: Uses TV coaxial cables, shared bandwidth (slower during peak hours)\n• Fiber-optic: Uses light signals through glass/plastic cables, incredibly fast",
    ),
  ),

  // 2
  new TestItemSelfCheck(
    2,
    "What is the difference between DSL and dial-up connection?",
    "DSL is always on, allows simultaneous voice and data, and is faster. Dial-up requires dialing a phone number, cannot use phone and internet at the same time, and is much slower.",
  ),

  // 3
  new TestItemSelfCheck(
    3,
    "Talk about the three wireless internet access technologies.",
    DBc(
      "• Wi-Fi: Uses radio waves for local area networking (LAN)\n• Cellular: Network distributed over land areas called 'cells' with base stations\n• Satellite: Uses geostationary satellites; good where cable/DSL is unavailable",
    ),
  ),

  // 4
  new TestItemSelfCheck(
    4,
    "What are the three types of DSL connections?",
    DBc(
      "• ADSL (Asymmetric): Download speed is faster than upload\n• SDSL (Symmetric): Upload and download speeds are equal\n• Other variations (VDSL, etc.)",
    ),
  ),

  // 5
  new TestItemSelfCheck(
    5,
    "What is the difference between packet switching and circuit switching?",
    DBc(
      "Circuit switching: Dedicated connection channel established before communication; data not divided\nPacket switching: Data divided into packets sent independently; efficient use of bandwidth",
    ),
  ),

  // 6
  new TestItemSelfCheck(
    6,
    "What are the two subtypes of packet switching?",
    DBc(
      "• Datagram packet switching: No dedicated channel; packets routed individually\n• Virtual circuit packet switching: Connection established before packets are sent",
    ),
  ),

  // 7
  new TestItemSelfCheck(
    7,
    "Talk about the TCP/IP model (layers, protocols).",
    DBc(
      "1. Application layer: HTTP (web), FTP (file transfer), SMTP (email)\n2. Transport layer: TCP (reliable), UDP (real-time)\n3. Internet layer: IP (addressing and routing)\n4. Network Interface layer: Ethernet (delivery over physical medium)",
    ),
  ),

  // 8
  new TestItemSelfCheck(
    8,
    "What is the difference between TCP and UDP?",
    DBc(
      "TCP: Guarantees delivery via acknowledgements; retransmits lost packets; slower but reliable\nUDP: No connection verification; no guarantee of delivery; faster; used for real-time communication",
    ),
  ),

  // 9
  new TestItemSelfCheck(
    9,
    "What is the difference between the Internet and the WWW?",
    "The Internet is a global network of interconnected computers. The World Wide Web (WWW) is an information system on top of the Internet that uses web pages, URLs, and hyperlinks.",
  ),

  // 10
  new TestItemSelfCheck(
    10,
    "Talk about the three types of search engines.",
    DBc(
      "1. Crawler-based: Use automated 'spiders' to crawl, index, and rank pages (Google)\n2. Human-powered directories: Rely on human editors who manually review websites (Yahoo! Directory)\n3. Meta-search engines: No own database; send queries to multiple engines (Dogpile)",
    ),
  ),

  // 11
  new TestItemSelfCheck(
    11,
    "What are the three steps of a crawler-based search engine?",
    DBc(
      "1. Crawling: A 'spider' finds new/updated content via links\n2. Indexing: The search engine processes and stores discovered URLs in a database\n3. Ranking: Orders results from most relevant to least relevant using algorithms",
    ),
  ),

  // 12
  new TestItemSelfCheck(
    12,
    "What makes meta-search engines different?",
    "They don't have their own index. They send the user's query to several other search engines, remove duplicate links, and compile the top results into one list.",
  ),

  // 13
  new TestItemSelfCheck(
    13,
    "Difference between crawler-based and human-powered directories?",
    "Crawler-based are automatic (spiders find everything). Human-powered are manual (people review and approve submissions).",
  ),

  // 14
  new TestItemSelfCheck(
    14,
    "What factors determine higher ranking?",
    "Ranking algorithms check if search terms show up in the page title/body, if all words appear close together, and how many other web pages link to a page (Google's PageRank algorithm).",
  ),

  // 15
  new TestItemSelfCheck(
    15,
    "Difference between a search engine and a web browser?",
    "A search engine finds information across many websites (e.g., Google). A web browser displays individual websites (e.g., Chrome, Firefox).",
  ),

  // 16
  new TestItemSelfCheck(
    16,
    "Talk about any four alternatives to Google.",
    DBc(
      "• Bing: Microsoft, rewards scheme\n• Baidu: Dominant in China (70%+), heavily censored\n• Yandex: Dominant in Russia (~60%), user-friendly layout\n• Ecosia: CO2 neutral, uses renewable energy, profits plant trees\n• Search Encrypt: Privacy-based, auto-erases history after 15 min",
    ),
  ),

  // 17
  new TestItemSelfCheck(
    17,
    "How can programming languages be classified?",
    DBc(
      "• Low-level languages: Machine code and Assembly; close to hardware; machine-specific\n• High-level languages: Close to English (Python, Java, C++); easier to write, portable",
    ),
  ),

  // 18
  new TestItemSelfCheck(
    18,
    "What is OOP? What are the three key features?",
    DBc(
      "OOP (Object-Oriented Programming) bundles data and instructions into modules called 'objects'.\n1. Encapsulation: Bundling data and methods into one object\n2. Inheritance: One class inherits properties of another class\n3. Polymorphism: Different objects receive the same instruction but deal with it differently",
    ),
  ),

  // 19
  new TestItemSelfCheck(
    19,
    "Difference between compiler, interpreter, and assembler?",
    DBc(
      "• Assembler: Converts Assembly language into machine code\n• Compiler: Converts entire high-level program into machine code in one go\n• Interpreter: Translates high-level code line by line as the program runs (slower)",
    ),
  ),

  // 20
  new TestItemSelfCheck(
    20,
    "What are the three main tools in web design?",
    DBc(
      "• HTML: Describes the structure using tags\n• CSS: Controls appearance (colors, fonts, layout)\n• JavaScript: Controls behavior (interactive elements, animations)",
    ),
  ),

  // 21
  new TestItemSelfCheck(
    21,
    "Difference between frontend and backend?",
    DBc(
      "Frontend: Visible part of the website. Uses HTML, CSS, JavaScript.\nBackend: Server-side part. Handles databases, servers. Uses Java, PHP, Python, Ruby.",
    ),
  ),

  // 22
  new TestItemSelfCheck(
    22,
    "Advantages and disadvantages of website builders?",
    DBc(
      "Advantages: No need to learn HTML, affordable, fast, drag-and-drop\nDisadvantages: Less customization, templates may look generic, limited advanced functionality",
    ),
  ),

  // 23
  new TestItemSelfCheck(
    23,
    "What is SEO? Its main purpose?",
    "SEO (Search Engine Optimization) is a set of improvements to help a website rank higher in Search Engine Results Pages. Main purpose: get more users to visit your site without paying for ads.",
  ),

  // 24
  new TestItemSelfCheck(
    24,
    "Difference between on-page and off-page SEO?",
    DBc(
      "On-page SEO: Optimizing content (keywords, tags) on your site\nOff-page SEO: External factors like backlinks from other sites",
    ),
  ),

  // 25
  new TestItemSelfCheck(
    25,
    "What is meant by 'organic results'?",
    "Organic results are search results that come from the search engine's algorithm based on relevance, not from paid advertisements.",
  ),

  // 26
  new TestItemSelfCheck(
    26,
    "What is malware? Types?",
    DBc(
      "Malware - malicious software\n• Virus: Infects host programs, replicates\n• Worm: Standalone, spreads via email attachments\n• Trojan: Looks legitimate, opens backdoor\n• Ransomware: Encrypts data, demands payment\n• Spyware: Collects user data secretly\n• Keylogger: Records keystrokes\n• Adware: Displays unwanted ads\n• Miner: Hijacks CPU/GPU to mine cryptocurrency",
    ),
  ),

  // 27
  new TestItemSelfCheck(
    27,
    "What are the four routines of a virus?",
    DBc(
      "1. Misdirection: Hides the virus's presence\n2. Reproduction: Copies the virus to other programs\n3. Trigger: Activates the payload at a specific time/event\n4. Payload: Does the damage",
    ),
  ),

  // 28
  new TestItemSelfCheck(
    28,
    "Types of cybercrime?",
    DBc(
      "• Phishing: Fake emails to steal sensitive info\n• Defacement: Changing visual appearance of a website\n• Salami shaving: Stealing small amounts from many accounts\n• Piggybacking: Unauthorized wireless network access\n• Software piracy: Unauthorized copying of software",
    ),
  ),

  // 29
  new TestItemSelfCheck(
    29,
    "Difference between virus and worm?",
    DBc(
      "Virus: Needs host file activation; attaches to other programs\nWorm: Standalone, doesn't need host activation; self-replicates independently via network",
    ),
  ),

  // 30
  new TestItemSelfCheck(
    30,
    "Difference between virus and Trojan?",
    DBc(
      "Virus: Replicates itself; attaches to other programs\nTrojan: Does NOT replicate; disguises as useful file but has destructive payload",
    ),
  ),

  // 31
  new TestItemSelfCheck(
    31,
    "Difference between DoS and DDoS attack?",
    DBc(
      "DoS: One source floods a server\nDDoS: Multiple compromised computers (botnet) flood a server",
    ),
  ),

  // 32
  new TestItemSelfCheck(
    32,
    "What is a firewall? What can filters be based on?",
    "A firewall protects private networks by filtering incoming/outgoing traffic. Filters can be based on: IP addresses, domain names, port numbers, specific words/phrases.",
  ),

  // 33
  new TestItemSelfCheck(
    33,
    "Difference between signature-based and heuristic scanning?",
    DBc(
      "Signature-based: Matches file signatures against a database of known malware\nHeuristic scanning: Uses rules/algorithms to find suspicious commands (catches new malware)",
    ),
  ),

  // 34
  new TestItemSelfCheck(
    34,
    "What is a signature?",
    "A signature is a virus's unique fingerprint - a distinguishing feature that sets it apart from other programs and makes it recognizable.",
  ),

  // 35
  new TestItemSelfCheck(
    35,
    "Two main types of encryption? Difference?",
    DBc(
      "Symmetric: Same key to encrypt and decrypt\nAsymmetric (Public key): Two keys - public key (encrypt) and private key (decrypt)",
    ),
  ),

  // 36
  new TestItemSelfCheck(
    36,
    "Two methods of breaking a cipher?",
    DBc(
      "1. Brute force: Trying random keys until the right one is found\n2. Cryptanalysis: Finding and exploiting a weakness in the cipher itself",
    ),
  ),

  // 37
  new TestItemSelfCheck(
    37,
    "What is CAPTCHA?",
    "Completely Automated Public Turing test to tell Computers and Humans Apart. Prevents bots from accessing forms, creating fake accounts, etc.",
  ),

  // 38
  new TestItemSelfCheck(
    38,
    "What is the Turing test?",
    "Test proposed by Alan Turing in 1950. A judge asks questions to one human and one computer (both hidden). If the judge cannot reliably tell which is human, the computer passes as intelligent.",
  ),

  // 39
  new TestItemSelfCheck(
    39,
    "Difference between classification and clustering?",
    DBc(
      "Classification: Classifying data into predefined classes\nClustering: Classifying data into different undefined categories",
    ),
  ),

  // 40
  new TestItemSelfCheck(
    40,
    "What is backpropagation?",
    "A feedback process where the network compares its actual output with the intended output, then modifies the connection weights working backwards from output to input to reduce errors.",
  ),

  // 41
  new TestItemSelfCheck(
    41,
    "What is an artificial neural network? What tasks?",
    DBc(
      "It simulates the biological brain using interconnected artificial neurons.\nTasks: face recognition, autonomous driving, fraud detection, machine translation, classification, clustering, prediction.",
    ),
  ),

  // 42
  new TestItemSelfCheck(
    42,
    "How is it similar to biological brain? Structure?",
    DBc(
      "Similar because units trigger each other across connections (like synapses).\nStructure: Input units (receive data), Hidden units (processing), Output units (response)",
    ),
  ),

  // 43
  new TestItemSelfCheck(
    43,
    "Why compared to 'black boxes'?",
    "Because users feed in data and receive answers, but they cannot see the exact decision-making process inside the network.",
  ),

  // 44
  new TestItemSelfCheck(
    44,
    "What is IoT? Major problems?",
    DBc(
      "IoT (Internet of Things): System of physical objects that transfer data without human interaction.\nMajor problems: Security risks, managing massive amounts of devices, no international standard, bugs corrupting devices.",
    ),
  ),

  // 45
  new TestItemSelfCheck(
    45,
    "What is HLAI? Risks?",
    DBc(
      "HLAI (Human-like Artificial Intelligence) - AI that matches human intelligence.\nRisks: Workers lose bargaining power; dependence on technology controllers; excessive focus on mimicking humans rather than augmenting them.",
    ),
  ),
];
