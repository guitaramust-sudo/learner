import { DBc, DB } from "../docBuilder.js";
import { TestItem } from "../tester.js";
import { TestItemSelfCheck } from "../testerItems.js";

export const data: TestItem[] = [
  // 1
  new TestItemSelfCheck(
    1,
    "What types of wired internet connections do you know? Talk about each of them.",
    DBc()
      .text(
        "• DSL: Uses telephone lines, faster upload than download (asymmetric)",
      )
      .text(
        "• Cable Internet: Uses TV coaxial cables, shared bandwidth (slower during peak hours)",
      )
      .text(
        "• Fiber-optic: Uses light signals through glass/plastic cables, incredibly fast",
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
    DBc()
      .text("• Wi-Fi: Uses radio waves for local area networking (LAN)")
      .text(
        "• Cellular: Network distributed over land areas called 'cells' with base stations",
      )
      .text(
        "• Satellite: Uses geostationary satellites; good where cable/DSL is unavailable",
      ),
  ),

  // 4
  new TestItemSelfCheck(
    4,
    "What are the three types of DSL connections?",
    DBc()
      .text("• ADSL (Asymmetric): Download speed is faster than upload")
      .text("• SDSL (Symmetric): Upload and download speeds are equal")
      .text("• Other variations (VDSL, etc.)"),
  ),

  // 5
  new TestItemSelfCheck(
    5,
    "What is the difference between packet switching and circuit switching?",
    DBc()
      .text(
        "Circuit switching: Dedicated connection channel established before communication; data not divided",
      )
      .text(
        "Packet switching: Data divided into packets sent independently; efficient use of bandwidth",
      ),
  ),

  // 6
  new TestItemSelfCheck(
    6,
    "What are the two subtypes of packet switching?",
    DBc()
      .text(
        "• Datagram packet switching: No dedicated channel; packets routed individually",
      )
      .text(
        "• Virtual circuit packet switching: Connection established before packets are sent",
      ),
  ),

  // 7
  new TestItemSelfCheck(
    7,
    "Talk about the TCP/IP model (layers, protocols).",
    DBc()
      .text(
        "1. Application layer: HTTP (web), FTP (file transfer), SMTP (email)",
      )
      .text("2. Transport layer: TCP (reliable), UDP (real-time)")
      .text("3. Internet layer: IP (addressing and routing)")
      .text(
        "4. Network Interface layer: Ethernet (delivery over physical medium)",
      ),
  ),

  // 8
  new TestItemSelfCheck(
    8,
    "What is the difference between TCP and UDP?",
    DBc()
      .text(
        "TCP: Guarantees delivery via acknowledgements; retransmits lost packets; slower but reliable",
      )
      .text(
        "UDP: No connection verification; no guarantee of delivery; faster; used for real-time communication",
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
    DBc()
      .text(
        "1. Crawler-based: Use automated 'spiders' to crawl, index, and rank pages (Google)",
      )
      .text(
        "2. Human-powered directories: Rely on human editors who manually review websites (Yahoo! Directory)",
      )
      .text(
        "3. Meta-search engines: No own database; send queries to multiple engines (Dogpile)",
      ),
  ),

  // 11
  new TestItemSelfCheck(
    11,
    "What are the three steps of a crawler-based search engine?",
    DBc()
      .text("1. Crawling: A 'spider' finds new/updated content via links")
      .text(
        "2. Indexing: The search engine processes and stores discovered URLs in a database",
      )
      .text(
        "3. Ranking: Orders results from most relevant to least relevant using algorithms",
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
    DBc()
      .text("• Bing: Microsoft, rewards scheme")
      .text("• Baidu: Dominant in China (70%+), heavily censored")
      .text("• Yandex: Dominant in Russia (~60%), user-friendly layout")
      .text("• Ecosia: CO2 neutral, uses renewable energy, profits plant trees")
      .text(
        "• Search Encrypt: Privacy-based, auto-erases history after 15 min",
      ),
  ),

  // 17
  new TestItemSelfCheck(
    17,
    "How can programming languages be classified?",
    DBc()
      .text(
        "• Low-level languages: Machine code and Assembly; close to hardware; machine-specific",
      )
      .text(
        "• High-level languages: Close to English (Python, Java, C++); easier to write, portable",
      ),
  ),

  // 18
  new TestItemSelfCheck(
    18,
    "What is OOP? What are the three key features?",
    DBc()
      .text(
        "OOP (Object-Oriented Programming) bundles data and instructions into modules called 'objects'.",
      )
      .text("1. Encapsulation: Bundling data and methods into one object")
      .text("2. Inheritance: One class inherits properties of another class")
      .text(
        "3. Polymorphism: Different objects receive the same instruction but deal with it differently",
      ),
  ),

  // 19
  new TestItemSelfCheck(
    19,
    "Difference between compiler, interpreter, and assembler?",
    DBc()
      .text("• Assembler: Converts Assembly language into machine code")
      .text(
        "• Compiler: Converts entire high-level program into machine code in one go",
      )
      .text(
        "• Interpreter: Translates high-level code line by line as the program runs (slower)",
      ),
  ),

  // 20
  new TestItemSelfCheck(
    20,
    "What are the three main tools in web design?",
    DBc()
      .text("• HTML: Describes the structure using tags")
      .text("• CSS: Controls appearance (colors, fonts, layout)")
      .text(
        "• JavaScript: Controls behavior (interactive elements, animations)",
      ),
  ),

  // 21
  new TestItemSelfCheck(
    21,
    "Difference between frontend and backend?",
    DBc()
      .text(
        "Frontend: Visible part of the website. Uses HTML, CSS, JavaScript.",
      )
      .text(
        "Backend: Server-side part. Handles databases, servers. Uses Java, PHP, Python, Ruby.",
      ),
  ),

  // 22
  new TestItemSelfCheck(
    22,
    "Advantages and disadvantages of website builders?",
    DBc()
      .text(
        "Advantages: No need to learn HTML, affordable, fast, drag-and-drop",
      )
      .text(
        "Disadvantages: Less customization, templates may look generic, limited advanced functionality",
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
    DBc()
      .text("On-page SEO: Optimizing content (keywords, tags) on your site")
      .text("Off-page SEO: External factors like backlinks from other sites"),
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
    DBc()
      .text("Malware - malicious software")
      .text("• Virus: Infects host programs, replicates")
      .text("• Worm: Standalone, spreads via email attachments")
      .text("• Trojan: Looks legitimate, opens backdoor")
      .text("• Ransomware: Encrypts data, demands payment")
      .text("• Spyware: Collects user data secretly")
      .text("• Keylogger: Records keystrokes")
      .text("• Adware: Displays unwanted ads")
      .text("• Miner: Hijacks CPU/GPU to mine cryptocurrency"),
  ),

  // 27
  new TestItemSelfCheck(
    27,
    "What are the four routines of a virus?",
    DBc()
      .text("1. Misdirection: Hides the virus's presence")
      .text("2. Reproduction: Copies the virus to other programs")
      .text("3. Trigger: Activates the payload at a specific time/event")
      .text("4. Payload: Does the damage"),
  ),

  // 28
  new TestItemSelfCheck(
    28,
    "Types of cybercrime?",
    DBc()
      .text("• Phishing: Fake emails to steal sensitive info")
      .text("• Defacement: Changing visual appearance of a website")
      .text("• Salami shaving: Stealing small amounts from many accounts")
      .text("• Piggybacking: Unauthorized wireless network access")
      .text("• Software piracy: Unauthorized copying of software"),
  ),

  // 29
  new TestItemSelfCheck(
    29,
    "Difference between virus and worm?",
    DBc()
      .text("Virus: Needs host file activation; attaches to other programs")
      .text(
        "Worm: Standalone, doesn't need host activation; self-replicates independently via network",
      ),
  ),

  // 30
  new TestItemSelfCheck(
    30,
    "Difference between virus and Trojan?",
    DBc()
      .text("Virus: Replicates itself; attaches to other programs")
      .text(
        "Trojan: Does NOT replicate; disguises as useful file but has destructive payload",
      ),
  ),

  // 31
  new TestItemSelfCheck(
    31,
    "Difference between DoS and DDoS attack?",
    DBc()
      .text("DoS: One source floods a server")
      .text("DDoS: Multiple compromised computers (botnet) flood a server"),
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
    DBc()
      .text(
        "Signature-based: Matches file signatures against a database of known malware",
      )
      .text(
        "Heuristic scanning: Uses rules/algorithms to find suspicious commands (catches new malware)",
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
    DBc()
      .text("Symmetric: Same key to encrypt and decrypt")
      .text(
        "Asymmetric (Public key): Two keys - public key (encrypt) and private key (decrypt)",
      ),
  ),

  // 36
  new TestItemSelfCheck(
    36,
    "Two methods of breaking a cipher?",
    DBc()
      .text("1. Brute force: Trying random keys until the right one is found")
      .text(
        "2. Cryptanalysis: Finding and exploiting a weakness in the cipher itself",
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
    DBc()
      .text("Classification: Classifying data into predefined classes")
      .text("Clustering: Classifying data into different undefined categories"),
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
    DBc()
      .text(
        "It simulates the biological brain using interconnected artificial neurons.",
      )
      .text(
        "Tasks: face recognition, autonomous driving, fraud detection, machine translation, classification, clustering, prediction.",
      ),
  ),

  // 42
  new TestItemSelfCheck(
    42,
    "How is it similar to biological brain? Structure?",
    DBc()
      .text(
        "Similar because units trigger each other across connections (like synapses).",
      )
      .text(
        "Structure: Input units (receive data), Hidden units (processing), Output units (response)",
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
    DBc()
      .text(
        "IoT (Internet of Things): System of physical objects that transfer data without human interaction.",
      )
      .text(
        "Major problems: Security risks, managing massive amounts of devices, no international standard, bugs corrupting devices.",
      ),
  ),

  // 45
  new TestItemSelfCheck(
    45,
    "What is HLAI? Risks?",
    DBc()
      .text(
        "HLAI (Human-like Artificial Intelligence) - AI that matches human intelligence.",
      )
      .text(
        "Risks: Workers lose bargaining power; dependence on technology controllers; excessive focus on mimicking humans rather than augmenting them.",
      ),
  ),
];
