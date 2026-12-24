import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "selo",
    status: "completed",
    statusLabel: "Completed",
    name: "Selo",
    tagline: "Retail POS & Inventory Management",
    description:
      "A single-store retail POS connecting purchasing, inventory, checkout, loyalty, and returns through a React frontend and Express/MySQL backend.",
    stack: ["React", "TypeScript", "Express", "MySQL"],
    highlights: [
      "Multi-unit products with purchase receiving, stock movement history, and low-stock alerts.",
      "Fast POS checkout with global barcode scanning, Cash/QR payment, loyalty points, and universal receipt printing.",
      "Cumulative partial returns with refunds, points adjustments, selective restocking, and visual sales reports.",
    ],
    screenshots: [
      {
        src: "/images/projects/selo/pos.png",
        alt: "Selo POS checkout with barcode search, stock badges, order cart, MMK totals, and Cash or QR payment",
        caption: "POS checkout with bordered product cards, 1-click single-unit add, global barcode scanning, quick-cash buttons, and Cash/QR payment.",
      },
      {
        src: "/images/projects/selo/ss2.png",
        alt: "Selo owner dashboard with today's sales, orders, refunds, net revenue, recent sales, and stock alerts",
        caption: "Owner dashboard with quick actions, daily sales and refund totals, recent orders, and low/out-of-stock alerts.",
      },
      {
        src: "/images/projects/selo/ss3.png",
        alt: "Selo sale receipt showing sold items, printer mode and paper size options, and returnable items",
        caption: "Immutable sale receipt with universal printer settings supporting System Print (USB, LAN, Wi-Fi, A4) and direct Bluetooth BLE with ESC/POS auto-cut.",
      },
      {
        src: "/images/projects/selo/ss4.png",
        alt: "Selo sales report with net revenue, sales collected, refunds, loyalty redeemed, and daily net revenue chart",
        caption: "Sales report with quick date presets, net revenue summary, and a 7-day daily revenue bar chart.",
      },
      {
        src: "/images/projects/selo/ss5.png",
        alt: "Selo product report ranking top selling items by net quantity sold and net value in MMK",
        caption: "Product report ranking best-selling items by net base-unit quantity with visual comparison bars.",
      },
      {
        src: "/images/projects/selo/ss6.png",
        alt: "Selo product details showing base unit Piece, Pack conversion quantity, barcodes, and selling prices in MMK",
        caption: "Product details mapping base units and pack conversions to separate selling prices and barcodes.",
      },
      {
        src: "/images/projects/selo/ss7.png",
        alt: "Selo returns history linking refunds and loyalty point adjustments back to original sales",
        caption: "Returns history linking each refund and loyalty point adjustment back to the original sale.",
      },
    ],
    githubUrl: null,
    githubLinks: [
      { label: "Frontend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/selo-frontend" },
      { label: "Backend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/selo-backend" },
    ],
    liveUrl: null,
    caseStudyUrl: "/projects/selo",
    caseStudy: {
      overview:
        "Selo is a completed single-store retail POS learning project using Myanmar Kyat (MMK). Owners manage products, purchasing, inventory, staff, and reports; cashiers handle checkout, customers, and returns.",
      problem:
        "Purchasing changes stock, checkout affects inventory and customer points, and returns must correctly reverse parts of the original transaction. Separate workflows can leave inconsistent balances and unreliable history.",
      solution:
        "Selo receives purchased stock immediately, calculates checkout prices and stock deductions on the server, and derives refunds, loyalty adjustments, and eligible restocking from the original sale records.",
      systemArchitecture: [
        "React / Vite frontend → Express REST API / HttpOnly cookie → MySQL 8",
        "Routes / Middleware → Controller / Service → Repository / parameterized SQL",
      ],
      technologyRoles: [
        { technology: "React", responsibility: "TypeScript and Vite frontend with Tailwind CSS, React Router, Axios, and TanStack Query" },
        { technology: "Validation", responsibility: "React Hook Form and Zod for forms and input validation" },
        { technology: "Express", responsibility: "Node.js and TypeScript REST API with Owner/Cashier permissions, bcrypt, and JWT in HttpOnly cookies" },
        { technology: "MySQL 8", responsibility: "mysql2 and raw parameterized SQL for transactions, stock, sales, and loyalty data" },
      ],
      featureGroups: [
        { title: "Identity & Roles", features: ["Username/password authentication", "Owner and Cashier permissions", "Role-based dashboard"] },
        { title: "Catalog & Units", features: ["Categories and shared units", "Product-specific selling and purchasing units", "Base-unit conversions"] },
        { title: "Purchasing & Inventory", features: ["Suppliers and direct purchase receiving", "Stock balances, movement history, and low-stock alerts", "Manual stock adjustments"] },
        {
          title: "Checkout & Sales",
          features: [
            "Server-priced checkout in MMK",
            "Cash or manually confirmed QR payment",
            "Sale history, transaction details, and receipts",
            "Global hardware barcode scanning and 1-click cash presets",
            "Universal receipt printing (System Print + Web Bluetooth BLE with ESC/POS auto-cut & auto-print)",
          ],
        },
        { title: "Customers & Loyalty", features: ["Customer registration", "Loyalty earning and redemption", "Customer transaction history"] },
        { title: "Returns & Reports", features: ["Full and partial returns with refunds and loyalty adjustments", "Selective restocking", "Sales, product, payment, inventory, and cashier reports"] },
      ],
      engineeringChallenge:
        "Keeping inventory, payments, and loyalty balances consistent across purchases, checkout, and repeated partial returns. Related writes run in database transactions with row locking; idempotency keys prevent duplicate processing on retries. Transaction items preserve product, unit, conversion, and price snapshots. Cumulative return calculations prevent over-returning and reconcile money refunds and points.",
      technicalDecisions: [
        "Raw parameterized SQL keeps database operations explicit and understandable.",
        "Base-unit stock converts purchasing and selling quantities into one consistent balance.",
        "Server-side calculations revalidate prices, quantities, payments, and points rather than trusting frontend totals.",
        "Historical snapshots preserve transaction details when catalog information changes.",
        "Dual-mode receipt printing combines browser System Print (USB/LAN/A4 + Myanmar Unicode) with Web Bluetooth BLE and ESC/POS auto-cut for portable thermal printers.",
        "A focused scope: one store, two roles, manually confirmed QR payments, and layered modules.",
      ],
      highlightFirstScreenshot: true,
      learnings: [
        "Modeling connected retail workflows beyond basic CRUD.",
        "Handling database transactions, concurrency, and request retries.",
        "Implementing unit conversions and precise money and loyalty calculations.",
        "Integrating a React interface with role-based Express APIs.",
        "Integrating real POS hardware (USB/LAN/BLE thermal printers and HID barcode scanners) with web checkout workflows.",
      ],
    },
  },
  {
    slug: "readora",
    status: "completed",
    statusLabel: "Completed",
    name: "Readora",
    tagline: "Personalized Digital Reading Platform",
    description:
      "A complete digital reading ecosystem for discovering, reading, listening to, and managing books across mobile and web.",
    stack: ["Next.js", "Spring Boot", "PostgreSQL", "React Native"],
    highlights: [
      "One shared Spring Boot and PostgreSQL backend serving the React Native customer app and Next.js web/admin interfaces.",
      "Personalized discovery with interests, categories, recommendations, favorites, and search.",
      "PDF reading and audio listening with saved progress, personal libraries, subscriptions, reviews, and admin management.",
    ],
    screenshots: [
      {
        src: "/images/projects/readora/ss1.png",
        alt: "Readora landing page introducing the digital reading platform",
        caption: "Next.js landing page presenting the complete mobile reading experience.",
      },
      {
        src: "/images/projects/readora/1.png",
        alt: "Readora mobile home with personalized recommendations and continue listening progress",
        caption: "Personalized mobile home combines discovery, categories, recommendations, and resumable listening.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/readora/5.png",
        alt: "Readora mobile book details with favorite, review, access, and listening actions",
        caption: "Book details expose access level, metadata, favorites, ratings, reviews, and the appropriate reading or listening action.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/readora/6.png",
        alt: "Readora mobile PDF reader with page navigation and saved reading progress",
        caption: "The PDF reader saves reading progress and supports page navigation and full-screen reading.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/readora/7.png",
        alt: "Readora mobile audio player with playback controls and saved listening progress",
        caption: "The audio player provides seeking, playback controls, and persistent listening progress.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/readora/8.png",
        alt: "Readora personal library with premium membership, favorites, and continue reading",
        caption: "The personal library brings together subscription status, favorites, and resumable reading activity.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/readora/11.png",
        alt: "Readora mobile interest selection used to personalize book recommendations",
        caption: "Interest onboarding captures user preferences for personalized discovery and recommendations.",
        orientation: "portrait",
      },
      {
        src: "/images/projects/readora/ss2.png",
        alt: "Readora admin dashboard with user, book, review, and subscription metrics",
        caption: "Next.js admin overview manages catalog, users, reviews, and subscription-aware access through the shared API.",
      },
    ],
    githubUrl: null,
    githubLinks: [
      { label: "Frontend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/readora-web" },
      { label: "Backend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/readora-backend" },
      { label: "Readora GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/readora" },
    ],
    liveUrl: null,
    caseStudyUrl: "/projects/readora",
    caseStudy: {
      overview:
        "A completed reading ecosystem connecting a React Native customer app, Next.js landing and admin interfaces, a shared Spring Boot REST API, and PostgreSQL.",
      problem:
        "Readers often use separate experiences for discovering books, reading content, listening to audio, tracking progress, and managing their personal library.",
      solution:
        "Readora unifies personalized discovery, PDF reading, audio listening, saved progress, personal libraries, reviews, subscription-aware access, and catalog administration across mobile and web clients.",
      systemArchitecture: [
        "Next.js Landing/Admin → Spring Boot REST API → PostgreSQL",
        "React Native Customer App → Spring Boot REST API → PostgreSQL",
      ],
      featureGroups: [
        {
          title: "Identity & Access",
          features: [
            "Registration, login, and logout",
            "Email and account verification",
            "Google authentication",
            "Forgot and reset password flow",
            "Role-based access control",
          ],
        },
        {
          title: "Profile & Interests",
          features: [
            "Avatar and profile information",
            "Subscription information",
            "Selected reading interests",
            "Read and edit interests",
            "Change password",
          ],
        },
        {
          title: "Discovery",
          features: [
            "Book listings and details",
            "Free and premium books",
            "Recently added, popular, and recommended books",
            "Categories, search, filters, and sorting",
            "Pagination or infinite scrolling",
          ],
        },
        {
          title: "Library & Personalization",
          features: [
            "Add, remove, and view favorite books",
            "Personal library",
            "Favorites used as recommendation signals where applicable",
          ],
        },
        {
          title: "Reading & Listening",
          features: [
            "PDF reading and audio listening",
            "Reading and listening progress tracking",
            "Recently reading and continue reading",
          ],
        },
        { title: "Reviews & Ratings", features: ["Reviews", "Ratings"] },
        {
          title: "Subscription",
          features: [
            "Free and premium access",
            "Premium subscriptions",
            "Subscription-aware content access",
          ],
        },
        {
          title: "Admin",
          features: [
            "Dashboard overview",
            "Books and categories management",
            "Users and reviews management",
          ],
        },
      ],
      engineeringChallenge:
        "Designing one shared backend for both React Native and Next.js clients while keeping user-specific reading and listening progress, favorites, interests, and library data consistent.",
      technicalDecisions: [
        "Spring Boot for centralized REST APIs and business logic.",
        "PostgreSQL for relational user, book, progress, and subscription data.",
        "React Native for the customer mobile experience.",
        "Next.js for landing and admin interfaces.",
        "Role-based access for customer and admin responsibilities.",
      ],
      technologyRoles: [
        { technology: "React Native", responsibility: "Customer mobile application" },
        { technology: "Next.js", responsibility: "Landing page and admin dashboard" },
        { technology: "Spring Boot", responsibility: "Shared backend REST API" },
        { technology: "PostgreSQL", responsibility: "Relational application database" },
      ],
      highlightFirstScreenshot: true,
      learnings: [
        "Designing one backend for multiple client applications.",
        "Implementing role-based authentication and authorization.",
        "Modeling user-specific reading and listening progress.",
        "Modeling relational user, book, library, and progress data.",
        "Integrating mobile and web clients with the same API.",
      ],
    },
  },
  {
    slug: "quickseat",
    status: "completed",
    statusLabel: "Completed",
    name: "QuickSeat",
    tagline: "Cinema Booking & Ticket Validation Platform",
    description:
      "Cinema booking and ticket validation platform with role-based customer, staff, and admin workflows.",
    stack: ["Spring Boot", "PostgreSQL", "Next.js"],
    highlights: [
      "Seat selection and booking workflow with seat status and countdown handling.",
      "Showtime and cinema management with role-based access.",
      "QR ticket generation and staff validation workflow.",
    ],
    screenshots: [
      {
        src: "/images/projects/quickseat/s1.png",
        alt: "QuickSeat customer homepage with a featured movie and booking actions",
        caption: "Customer-facing homepage with movie discovery and a direct booking entry point.",
      },
      {
        src: "/images/projects/quickseat/S2.png",
        alt: "QuickSeat now showing and upcoming movie catalog",
        caption: "Movie discovery organized into current and upcoming releases.",
      },
      {
        src: "/images/projects/quickseat/s7.png",
        alt: "QuickSeat showtime selection with movie, cinema, and date filters",
        caption: "Showtime discovery connects movie, cinema, date, screen, and seat pricing.",
      },
      {
        src: "/images/projects/quickseat/s15.png",
        alt: "QuickSeat seat map with selected normal and couple seats",
        caption: "Seat selection exposes available, held, booked, unavailable, and selected states.",
      },
      {
        src: "/images/projects/quickseat/s17.png",
        alt: "QuickSeat demonstration payment page with reservation countdown",
        caption: "Backend-controlled reservation window with a clearly identified mock payment step.",
      },
      {
        src: "/images/projects/quickseat/s19.png",
        alt: "QuickSeat generated cinema ticket with QR code and booking details",
        caption: "Generated ticket connects the customer booking to the staff QR-validation workflow.",
      },
      {
        src: "/images/projects/quickseat/s10.png",
        alt: "QuickSeat admin dashboard with booking, revenue, occupancy, and cancellation metrics",
        caption: "Admin operations dashboard summarizing booking and cinema performance.",
      },
    ],
    githubUrl: null,
    githubLinks: [
      { label: "Frontend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/quickseat-frontend" },
      { label: "Backend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/quickseat" },
    ],
    liveUrl: null,
    caseStudyUrl: "/projects/quickseat",
    caseStudy: {
      overview:
        "A role-based cinema platform that connects movie discovery, cinema and showtime selection, seat booking, ticket generation, QR validation, and staff and admin operations.",
      problem:
        "Cinema booking requires multiple connected workflows including movie and showtime discovery, seat availability, booking state, ticket generation, and staff validation.",
      solution:
        "QuickSeat gives customers one booking flow from movie discovery to mock payment and ticket generation, while staff validate QR tickets and administrators manage cinema operations.",
      systemArchitecture: ["Next.js Customer / Staff / Admin UI → Spring Boot REST API → PostgreSQL"],
      featureGroups: [
        {
          title: "Identity & Roles",
          features: [
            "Registration, login, and logout",
            "Email verification and Google login",
            "Forgot and reset password flow",
            "Customer, staff, and admin role-based access",
          ],
        },
        {
          title: "Movies & Discovery",
          features: [
            "Browse now showing and upcoming movies",
            "Search, filters, and movie details",
            "Admin movie CRUD",
          ],
        },
        {
          title: "Cinema / Screen / Seat Management",
          features: [
            "Cinemas, screens, and seats",
            "Normal and couple seat types",
            "Admin management of cinema structure",
          ],
        },
        { title: "Showtimes", features: ["Admin CRUD", "Pricing", "Overlap prevention rules"] },
        {
          title: "Booking Flow",
          features: [
            "Cinema, date, showtime, and seat selection",
            "Seat status display",
            "Countdown timer",
            "Mock payment demonstration flow",
          ],
        },
        {
          title: "Tickets & QR Validation",
          features: [
            "View bookings and tickets",
            "QR tickets and ticket status validation",
            "Staff QR scanning",
          ],
        },
        {
          title: "Staff Operations",
          features: [
            "Staff showtime, booking, seat-status, and QR-validation views",
            "Search and filtering for operational views",
          ],
        },
        {
          title: "Admin Operations",
          features: [
            "Admin management of movies, cinemas, screens, seats, showtimes, and accounts",
            "Booking management and system overview",
          ],
        },
      ],
      engineeringChallenge:
        "Managing seat availability and booking state around showtimes so users cannot create invalid or conflicting seat selections. The booking flow includes a countdown timer; mock payment is presented as a demonstration-only step.",
      technicalDecisions: [
        "Spring Boot for booking rules, authorization, ticket validation, and REST APIs.",
        "PostgreSQL for cinema, screen, seat, showtime, booking, and user relationships.",
        "Next.js for customer, staff, and admin interfaces.",
        "Role-based access for customer, staff, and admin responsibilities.",
        "QR-based ticket validation for the staff workflow.",
        "Mock payment clearly identified as demonstration-only.",
      ],
      technologyRoles: [
        { technology: "Next.js", responsibility: "Customer, staff, and admin interfaces" },
        { technology: "Spring Boot", responsibility: "Booking rules, authorization, and ticket validation" },
        { technology: "PostgreSQL", responsibility: "Cinema, showtime, seat, booking, and user data" },
      ],
      workflow: {
        title: "Booking flow",
        steps: [
          "Browse Movie",
          "Select Cinema",
          "Select Date",
          "Select Showtime",
          "Select Seats",
          "Booking / Countdown",
          "Mock Payment",
          "Generate Ticket",
          "QR Validation",
        ],
        note: "Mock payment is demonstration-only.",
      },
      highlightFirstScreenshot: true,
      learnings: [
        "Modeling relational cinema, screen, seat, and showtime workflows.",
        "Designing seat availability and booking state.",
        "Implementing role-specific interfaces and permissions.",
        "Handling validation rules for showtimes and bookings.",
        "Connecting customer booking with staff ticket validation.",
      ],
    },
  },
  {
    slug: "notiva",
    status: "completed",
    statusLabel: "Completed",
    name: "Notiva",
    tagline: "AI-Assisted Personal Knowledge Workspace",
    description:
      "AI-assisted personal knowledge workspace for creating, organizing, searching, and interacting with notes.",
    stack: ["Spring Boot", "PostgreSQL", "pgvector", "Next.js"],
    highlights: [
      "Rich-text note management with categories, favorites, pinned notes, search, recycle bin, and version history.",
      "Contextual AI note chat, summaries, writing assistance, and semantic search using vector embeddings with pgvector.",
      "Authentication with Google login, email verification, and password recovery.",
    ],
    screenshots: [
      {
        src: "/images/projects/notiva/BS1.png",
        alt: "Notiva product landing page with a preview of the notes workspace",
        caption: "Product landing page positioning AI as optional support for a focused notes workspace.",
      },
      {
        src: "/images/projects/notiva/BS2.png",
        alt: "Notiva notes workspace with search, filters, categories, pinned notes, and favorites",
        caption: "Core notes workspace with organization, discovery, pinning, and favorite controls.",
      },
      {
        src: "/images/projects/notiva/BS3.png",
        alt: "Notiva rich-text editor with contextual AI chat beside an open note",
        caption: "Rich editing and note-scoped AI chat work side by side without replacing the editor.",
      },
      {
        src: "/images/projects/notiva/BS5.png",
        alt: "Notiva version history dialog with a saved note preview and restore action",
        caption: "Version history allows users to inspect and restore an earlier note safely.",
      },
      {
        src: "/images/projects/notiva/BS6.png",
        alt: "Notiva AI conversations workspace with note-context chat history",
        caption: "Persistent AI conversations remain tied to note or cross-note context.",
      },
      {
        src: "/images/projects/notiva/BS7.png",
        alt: "Notiva admin user management screen with account and verification status",
        caption: "Admin interface separates account operations from users' private note content.",
      },
      {
        src: "/images/projects/notiva/BS10.png",
        alt: "Notiva sign-in page with Google and email authentication options",
        caption: "Authentication entry point with Google and email-based sign-in.",
      },
    ],
    githubUrl: null,
    githubLinks: [
      { label: "Frontend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/notiva-web" },
      { label: "Backend GitHub", href: "https://github.com/Kyaw-Kyaw-Sann/notiva-api" },
    ],
    liveUrl: null,
    caseStudyUrl: "/projects/notiva",
    caseStudy: {
      overview:
        "A personal knowledge workspace for creating, organizing, searching, recovering, and revisiting notes. AI assistance enhances these workflows without replacing the core product.",
      problem:
        "As notes grow, it becomes harder to organize related information, find it again, and recover mistakes cleanly.",
      solution:
        "Notiva combines categories, rich-text editing, search and filtering, pinned and favorite notes, safe recovery, and version history. Optional AI adds summaries, writing help, contextual note chat, and semantic search powered by PostgreSQL pgvector.",
      systemArchitecture: [
        "Next.js → Spring Boot REST API → PostgreSQL",
        "Spring Boot → AI Provider / AI Service",
      ],
      featureGroups: [
        {
          title: "Identity & Profile",
          features: [
            "Registration, login, and logout",
            "Google authentication and email verification",
            "Forgot and reset password flow",
            "User profile and avatar",
          ],
        },
        {
          title: "Categories & Organization",
          features: ["Category CRUD", "User-scoped categories", "Uncategorized notes"],
        },
        {
          title: "Notes Management",
          features: ["Note CRUD", "Favorites and pinned notes", "Background and text color options"],
        },
        {
          title: "Rich Text Editor",
          features: [
            "Headings with bold, italic, and underline formatting",
            "Text and background colors",
            "Lists, checkboxes, code snippets, and images",
          ],
        },
        { title: "Search & Filtering", features: ["Instant search", "Category filtering"] },
        {
          title: "Recovery & Versioning",
          features: [
            "Recycle bin, soft delete, restore, permanent delete, and empty recycle bin",
            "Simple note version management",
          ],
        },
        {
          title: "AI Assistance",
          features: [
            "Study and note AI chat",
            "AI summarization and writing assistance",
            "Smart folder suggestions and title generation",
            "Chat history and questions across notes",
            "AI usage limits for premium and normal users",
          ],
        },
      ],
      engineeringChallenge:
        "Integrating AI assistance into a real note-management workflow without making the product dependent on AI for core functionality. The implementation must pass appropriate note context and user actions to the AI flow, return generated results clearly, and preserve normal editing, organization, and recovery workflows when AI is not used.",
      technicalDecisions: [
        "Spring Boot for authentication, note and category logic, persistence APIs, and AI orchestration.",
        "PostgreSQL for users, categories, notes, versions, and related application data.",
        "Next.js for the knowledge workspace and rich editing UI.",
        "Soft-delete workflow for safe note recovery.",
        "AI features kept separate from the core note-management workflow.",
      ],
      technologyRoles: [
        { technology: "Next.js", responsibility: "Knowledge workspace and rich-text editing experience" },
        { technology: "Spring Boot", responsibility: "Authentication, note logic, persistence APIs, and AI orchestration" },
        { technology: "PostgreSQL", responsibility: "Users, notes, categories, versions, and pgvector embeddings for semantic search" },
        { technology: "AI Integration", responsibility: "Optional assistance for supported note workflows" },
      ],
      workflow: {
        title: "AI-assisted note workflow",
        steps: [
          "User / Note Context",
          "Next.js UI",
          "Spring Boot API",
          "AI Service",
          "Generated Result",
          "User Workflow / Chat History",
        ],
        note: "AI assistance is optional; notes, categories, editing, search, recovery, and versioning continue to work as core product workflows.",
      },
      highlightFirstScreenshot: true,
      learnings: [
        "Designing a product domain beyond basic CRUD.",
        "Building a clear rich-text editing experience.",
        "Implementing soft delete, recovery, and version management.",
        "Integrating AI into a normal user workflow without making it required.",
      ],
      plannedFeatures: ["Notes to flashcards", "Sharing"],
    },
  },
];
