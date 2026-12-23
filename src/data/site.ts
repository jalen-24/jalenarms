export type Bullet = { text: string }

export type Role = {
  id: string
  company: string
  role: string
  dates: string
  note?: string
  current?: boolean
  summary?: string
  tags: string[]
  bullets: Bullet[]
}

export const profile = {
  name: "Jalen Arms",
  title: ".NET Engineer",
  email: "jalenarms@outlook.com",
  avatar:
    "https://res.cloudinary.com/dvlhy87zl/image/upload/v1740702434/ol51x81xxhex8v7mvqbu.png",
  links: {
    github: "https://github.com/jalen-24",
    linkedin: "https://linkedin.com/in/jalen-arms-38304a241",
    upwork: "https://www.upwork.com/freelancers/~01cd6b779e11f90eb8?mp_source=share",
  },
  bio: [
    "Hi, I'm Jalen Arms — a software engineer who works mostly in C# and .NET. I build backend APIs and services, the async messaging that connects them, and the data layer underneath, in both SQL and NoSQL databases.",
  ],
}

/** Skills ordered top to bottom by how much of my day-to-day they take up. */
export const stack: { layer: string; items: string[] }[] = [
  {
    layer: "Services",
    items: ["C#", ".NET / ASP.NET Core", "REST APIs", "GraphQL", "Python"],
  },
  {
    layer: "Messaging",
    items: ["Azure Service Bus", "Event-driven architecture", "State machines"],
  },
  {
    layer: "Data",
    items: ["SQL Server", "Cosmos DB", "Blob Storage", "Marten", "Elasticsearch", "ETL"],
  },
  {
    layer: "Platform",
    items: ["Azure", "Azure App Service", "Azure Container Apps", "Azure Functions", "Azure DevOps", "CI/CD", "Application Insights", "Splunk", "Datadog", "Windows IIS", "Git"],
  },
  {
    layer: "Practices",
    items: ["Agile / Scrum", "Sprint planning", "Cross-team coordination", "Production support & on-call"],
  },
  {
    layer: "Client",
    items: ["Blazor WASM", "JavaScript / TypeScript", "HTML", "CSS"],
  },
]

export const roles: Role[] = [
  {
    id: "carvana",
    company: "Carvana",
    role: "Engineer II",
    dates: "2025 — Current",
    note: "Promoted 2026",
    current: true,
    summary:
      "ADESA Clear, Carvana's digital wholesale auction — serving both first-party Carvana wholesale inventory and third-party sellers including BMW, Tesla, Chase, and Credit Union Leasing of America.",
    tags: ["C#", ".NET", "Azure Service Bus", "GraphQL", "Elasticsearch", "Azure App Service", "Azure Container Apps", "Azure Functions", "Agile / Scrum"],
    bullets: [
      { text: "Develop and maintain **.NET microservices** deployed on Azure that automate daily listing creation for auction inventory, keeping each service independently deployable." },
      { text: "Decouple producers and consumers across distributed .NET services by routing asynchronous communication through **Azure Service Bus** topics and subscriptions, letting each service ship and scale independently." },
      { text: "Architect **event-driven** state machine workflows that orchestrate inventory lifecycle transitions and listing creation, publishing domain events that downstream teams' services consume." },
      { text: "Diagnose and resolve customer-impacting incidents across distributed services using **Application Insights**, Splunk, and Datadog during on-call rotations, reducing repeat failures." },
      { text: "Own the Search API and **Elasticsearch** ingestion pipelines behind vehicle discovery, tuning index mappings so listings stay searchable for web and mobile clients as inventory turns over daily." },
      { text: "Compose **Hot Chocolate** subgraphs through a Fusion gateway, giving client teams one typed **GraphQL** endpoint instead of separate calls to each backing service." },
      { text: "Automate builds, deployments, and releases across multiple production services using **Azure DevOps** pipelines, shortening the path from merge to production." },
      { text: "Align on API contracts and shared service changes across 8-9 engineering teams through daily standups and **sprint planning** as part of a Scrum team, ahead of each release." },
    ],
  },
  {
    id: "community-bridges",
    company: "Community Bridges Inc.",
    role: "Software Engineer / Data Engineer",
    dates: "2023 — 2025",
    summary:
      "Built a shelter management platform from the ground up — a .NET Web API with a Blazor WASM client — that replaced the Excel workbooks shelters used to manage clientele, and became their system of record for HUD-mandated HMIS documentation.",
    tags: ["C#", ".NET", "ASP.NET Core", "Blazor WASM", "SQL Server", "Python"],
    bullets: [
      { text: "Built the bedboard, a real-time **Blazor WASM** dashboard querying SQL Server for the shelter's full client inventory, with drill-in to any client's active bedstay or profile, replacing manual spreadsheet roster reconciliation." },
      { text: "Built a configuration-driven templating engine in **C#** that persists entirely new data models and HMIS fields from metadata alone, so staff capture new documentation requirements without a code change or redeploy." },
      { text: "Integrated an ePad ink signature pad via its SDK with a reusable **PDF generation** service in .NET that stamps client signatures and initials onto generated documents, giving shelters downloadable, audit-ready records for HUD compliance reviews." },
      { text: "Implemented **role-based access control (RBAC)** and field-level audit history in ASP.NET Core so protected client data stays access-scoped by shelter and role, keeping every change attributable for HIPAA and HUD audits." },
      { text: "Structured the ASP.NET Core solution into **Clean Architecture** layers — domain, application, infrastructure — keeping the codebase testable and maintainable as shelter requirements changed." },
      { text: "Ran automated tests through **CI/CD** pipelines that deploy to a staging Windows IIS site, then slot-swap between two IIS servers in a blue-green pattern, so releases land without downtime and roll back with a swap." },
      { text: "Wrote and maintained **stored procedures** and views on a remote SQL Server instance serving both the Blazor WASM application and staff reporting needs." },
      { text: "Modeled client, bedstay, and documentation tables in **SQL Server** so the low-code template engine can persist new record types without schema migrations." },
      { text: "Built **Python ETL** pipelines scheduled through Windows Task Scheduler that process monthly billing claim batches, removing a recurring manual step from the billing cycle." },
      { text: "Normalized and imported large Excel and CSV datasets into SQL Server using **Python** scripts, generalizing the data as needed so downstream reporting stays consistent." },
    ],
  },
  {
    id: "hotspot",
    company: "HotSpot",
    role: "Lead iOS Developer",
    dates: "2024 — 2025",
    note: "Freelance",
    tags: ["Swift", "SwiftUI", "Firebase", "OpenAI API", "Google Maps SDK"],
    bullets: [
      { text: "Migrated a UIKit and Storyboard app to **SwiftUI**, preserving all original functionality while improving maintainability." },
      { text: "Moved backend logic off the device into **Firebase Functions**, improving performance and reducing client-side complexity." },
      { text: "Built a scheduled job that seeds the database with processed data, using the **OpenAI API** to analyze records and set key fields from the result." },
      { text: "Built an automated task that parses inbound emails and extracts event details with the **OpenAI API**, removing manual event entry." },
      { text: "Captured device tokens and handled map events with a delegate-based **Google Maps SDK** design, updating state dynamically as the user pans the map." },
      { text: "Translated Figma designs into pixel-perfect **SwiftUI** views, keeping the experience visually consistent throughout the app." },
      { text: "Used SwiftUI's **state system** to keep the interface smooth, responsive, and interactive." },
      { text: "Designed **ObservableObject** classes for shared state and structs for data modeling and type safety." },
      { text: "Handled user authorization and secure device token storage for **push notifications** so the app could re-engage users." },
      { text: "Centralized date, font, and view helpers into shared **extensions**, cutting duplication across the codebase." },
    ],
  },
  {
    id: "silly-socks",
    company: "Silly Socks and More",
    role: "Lead Fullstack Developer",
    dates: "2023 — 2024",
    tags: ["Go", "React", "Tailwind CSS", "Stripe", "SQL"],
    bullets: [
      { text: "Led development of an e-commerce platform on a **Go**, React, and Tailwind stack, taking the business from no online presence to selling products directly." },
      { text: "Handled client requests and controlled data flow throughout the application with a **Go HTTP server**." },
      { text: "Redirected users to a personalized ordering page and handled **Stripe** webhooks to keep payment status in sync." },
      { text: "Let customers find items by category and keyword with **search and filtering** instead of scrolling the full catalog." },
      { text: "Gave the owner direct control over orders, product catalog, and internal operations through a custom **admin interface**, without developer involvement." },
    ],
  },
  {
    id: "signalizer",
    company: "Signalizer.io",
    role: "Lead Fullstack Developer",
    dates: "2023",
    tags: ["Next.js", "React", "Postgres", "Stripe", "Chart.js"],
    bullets: [
      { text: "Architected a real-time **Next.js** application delivering up-to-the-minute stock and cryptocurrency pricing and news." },
      { text: "Let users analyze trends across customizable timeframes with **Chart.js**, making the underlying data far easier to interpret." },
      { text: "Implemented monthly **Stripe** subscriptions that gate premium data and create recurring revenue." },
      { text: "Designed the **Postgres** schema and table structures backing every new feature." },
    ],
  },
  {
    id: "starhealth",
    company: "StarHealth",
    role: "Fullstack Software Developer",
    dates: "2022 — 2023",
    tags: ["Next.js", "tRPC", "Prisma", "SQL"],
    bullets: [
      { text: "Led the migration to a **T3 stack**, using tRPC for end-to-end type safety and Prisma as the ORM, eliminating a class of client/server runtime errors." },
      { text: "Reworked the existing database schema, improving data retrieval performance and unblocking frontend features." },
      { text: "Built a directory page with **search and filtering** that made a large record set navigable for end users." },
      { text: "Precomputed common joins with database **views** to speed up the app's heaviest queries." },
      { text: "Indexed the tables behind search and filtering so the directory stayed responsive at scale." },
    ],
  },
]

export const reviews = [
  { title: "UI/UX Graphic Designer with Swift/Xcode Experience for App Development", quote: "Jalen is very diligent and is wonderful to work with. He is very prompt and caring and puts in a wholehearted effort. He puts in a lot of effort and is one of the best people we have worked with. Highly recommend", period: "Nov 2, 2024 - Jan 6, 2025" },
  { title: "Front end development", quote: "Talented Professional", period: "Sep 24, 2023 - Oct 5, 2023" },
  { title: "Web Design using HTML, CSS, Javascript", quote: "Cannot say this enough about the professionalism that was displayed. Great work ethic and very knowledgeable about coding websites.", period: "Feb 8, 2023 - Feb 25, 2023" },
  { title: "Deploy Website via last contract", quote: "Amazing work cannot complain one bit. Will recommend to anyone needing services pertaining to website creation. 10 out of 10 will be using his services when needed again.", period: "Feb 12, 2023 - Feb 25, 2023" },
  { title: "Database Restructuring + Front-end Hookup", quote: "He's great", period: "Dec 8, 2022 - Jan 1, 2023" },
]
