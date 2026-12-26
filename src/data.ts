export const profile = {
  name: "Sai Prakash Lingala",
  firstName: "Sai Prakash",
  location: "Hyderabad, India",
  email: "saiprakash15b@gmail.com",
  phone: "+91 9346284569",
  phoneHref: "+919346284569",
  github: "https://github.com/saiprakash-db",
  linkedin: "https://www.linkedin.com/in/sai-prakash-lingala-400854287",
  resume: "/assets/sai-prakash-lingala-resume.pdf",
  headline: ["Sai Prakash", "Lingala."],
  roleLine: "AI graduate building data systems, backend APIs and AI applications.",
  availability: "Open to junior data, backend and AI roles",
  introduction:
    "I’m an Artificial Intelligence graduate based in Hyderabad. I build data pipelines and analytics with Python, SQL and Databricks, and develop backend services with Java, Spring Boot, FastAPI, MySQL and Docker.",
  about:
    "I completed my B.Tech in Artificial Intelligence at Anurag University. My projects span data analysis, data engineering, backend software development and AI applications. I’m looking for an entry-level Data Analyst, Data Engineer, Software Engineer, Backend Developer, Java Developer, Python Developer or AI Application Developer role.",
  philosophy:
    "I enjoy building things that work reliably. I check data quality, validate API requests, test database transactions and review model outputs before trusting them. I use Docker and automated tests to make my projects easier to run and verify.",
  cricket:
    "When I’m away from my laptop, I’m usually watching cricket. I enjoy spotting the patterns in a match almost as much as the game itself.",
  languages: ["English", "Telugu", "Hindi"],
};
export const navigation = [
  { id: "home", label: "Profile" },
  { id: "overview", label: "Overview" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Education" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];
export const heroStats = [
  { value: 99441, display: "99,441", label: "Orders analyzed", project: "OLIST", decimals: 0, divisor: 1, suffix: "" },
  { value: 0.9465, display: "0.9465", label: "Random Forest ROC-AUC", project: "KKBOX", decimals: 4, divisor: 1, suffix: "" },
  { value: 94, display: "94", label: "Portable and MySQL tests passed", project: "LEDGERGUARD", decimals: 0, divisor: 1, suffix: "" },
  { value: 184, display: "184", label: "Automated tests passed", project: "REVIEWMATE", decimals: 0, divisor: 1, suffix: "" },
];
export type Project = {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  repo: string;
  stack: string[];
  problem: string;
  data: string;
  approach: { title: string; text: string }[];
  pipeline: string[];
  metrics: { value: string; label: string }[];
  insight: string;
  caveat: string;
  dashboard: string;
  workflowLabel?: string;
  resultTitle?: string;
  dashboardAlt: string;
  dashboardDescription: string;
  files: { name: string; path: string }[];
};
export const projects: Project[] = [
  {
    id: "olist",
    number: "01",
    title: "Olist E-Commerce Data Analytics",
    shortTitle: "Olist sales and delivery analysis.",
    category: "SQL ANALYTICS · E-COMMERCE",
    description:
      "I checked the Olist tables, analyzed sales and delivery patterns, and brought the findings together in a 12-chart dashboard.",
    repo: "https://github.com/saiprakash-db/olist-ecommerce-data-analysis",
    stack: ["SQL", "Databricks SQL", "Databricks AI/BI", "GitHub"],
    problem:
      "I wanted to see how sales, seller performance and delivery times relate. First, I checked that the tables joined cleanly.",
    data: "The Olist data covers 99,441 orders and 112,650 items, along with customer locations, products, payments, sellers, delivery dates and reviews.",
    pipeline: [
      "Data",
      "Validation",
      "SQL analysis",
      "Business insights",
      "Dashboard",
      "Documentation",
    ],
    approach: [
      {
        title: "Check the data first.",
        text: "Before joining the tables, I checked keys, missing values, dates, prices and review scores.",
      },
      {
        title: "Look for useful patterns.",
        text: "I looked at revenue, product categories, payment methods, seller concentration and customer locations. I also compared delivery times with reviews.",
      },
      {
        title: "Share the results.",
        text: "I put the analysis in a Databricks AI/BI dashboard with 12 charts and filters for customer state and payment method. I also wrote up the main findings.",
      },
    ],
    metrics: [
      { value: "R$13.59M", label: "Product revenue" },
      { value: "R$160.58", label: "Reported average order value" },
      { value: "~12.5 days", label: "Average delivery time" },
      { value: "4.09 / 5", label: "Average review score" },
    ],
    insight:
      "Orders with a 1-star review took 21.3 days to arrive on average, compared with 10.6 days for 5-star reviews. That suggests a link between delivery time and reviews, but it doesn’t prove one caused the other. The 10 largest sellers brought in about 13.15% of revenue.",
    caveat:
      "Delivery time and review scores are linked in this data, but that doesn’t prove one caused the other.",
    dashboard: "dashboard/olist-ecommerce-dashboard.png",
    dashboardAlt:
      "Olist Databricks AI/BI dashboard with sales, delivery, seller and customer review visualizations",
    dashboardDescription:
      "12 charts with filters for customer state and payment method",
    files: [
      { name: "Validation SQL", path: "sql/01_data_validation.sql" },
      { name: "Business analysis", path: "sql/02_business_analysis.sql" },
      { name: "Business insights", path: "docs/business_insights.md" },
    ],
  },
  {
    id: "kkbox",
    number: "02",
    title: "KKBOX Churn & Cohort Retention Pipeline",
    shortTitle: "KKBOX churn analysis.",
    category: "BATCH PIPELINE · MACHINE LEARNING",
    description:
      "I cleaned subscription data, checked for future-data leakage, compared two models and shared the results in Power BI.",
    repo: "https://github.com/saiprakash-db/subscription-churn-prediction-databricks",
    stack: [
      "SQL",
      "Python",
      "PySpark",
      "Databricks",
      "Delta Lake",
      "Spark MLlib",
      "MLflow",
      "Power BI",
      "GitHub",
    ],
    problem:
      "I looked at which subscription behaviors are linked to churn, then checked whether a model could spot them without using future information.",
    data: "The analysis uses a stratified sample of 200,000 customers and 3,172,115 transactions. After checking for temporal leakage, the dataset had a 6.39% churn rate and no transactions after a subscription expired.",
    pipeline: [
      "Customer scope",
      "Cleaning",
      "Transactions",
      "Temporal leakage audit",
      "Feature engineering",
      "Leakage-safe ML dataset",
      "Cohort analysis",
      "Training",
      "Evaluation",
      "MLflow",
      "Insights",
      "Power BI",
    ],
    approach: [
      {
        title: "Get the data ready.",
        text: "I selected the customer sample, cleaned the subscription and transaction records, and checked transaction dates against subscription expiry before building features.",
      },
      {
        title: "Keep future data out of the model.",
        text: "I built the modeling dataset, looked at cohort activity and churn, then compared Logistic Regression with Random Forest in Spark MLlib.",
      },
      {
        title: "Compare the models and share the results.",
        text: "I chose Random Forest, tracked the experiments in MLflow and put the findings in Power BI. The batch workflow is organized into 10 notebooks.",
      },
    ],
    metrics: [
      { value: "200,000", label: "Customers in stratified sample" },
      { value: "0", label: "Post-expiry transactions" },
      { value: "0.5666", label: "Random Forest PR-AUC" },
      { value: "0.9137", label: "Random Forest recall" },
    ],
    insight:
      "Churn was 31.92% for customers without auto-renew, 2.95% for those who always used it, and 0.60% for customers who enabled it and never cancelled. The numbers differ, but this analysis can’t show whether auto-renew caused that difference.",
    caveat:
      "These results come from a sample and don’t use user-log features. “Month 12 Activity Rate” measures activity, not true retention. The patterns here don’t show that enabling auto-renew causes lower churn.",
    dashboard: "docs/kkbox_dashboard.png",
    dashboardAlt:
      "KKBOX Power BI dashboard showing subscription churn, cohort activity and model results",
    dashboardDescription:
      "Power BI report on churn, cohort activity and customer behavior",
    files: [
      { name: "10 notebooks", path: "notebooks" },
      { name: "Validation SQL", path: "sql/data_validation.sql" },
      { name: "Business analysis", path: "sql/business_analysis.sql" },
    ],
  },
  {
    "id": "ledgerguard",
    "number": "03",
    "title": "LedgerGuard Payment API",
    "shortTitle": "LedgerGuard payment backend.",
    "category": "JAVA BACKEND · FINTECH SIMULATION",
    "description": "I built a payment API that simulates INR transfers with reliable transactions, idempotency and audit history.",
    "repo": "https://github.com/saiprakash-db/ledgerguard-payment-api",
    "stack": [
      "Java 21",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "MySQL",
      "Flyway",
      "Maven",
      "Docker",
      "Docker Compose",
      "JUnit",
      "Postman",
      "Swagger",
      "GitHub Actions"
    ],
    "problem": "How can a payment service protect demo account balances when requests arrive concurrently, a transaction fails or a client retries a transfer?",
    "data": "The local simulation uses demo INR accounts, payment transactions, idempotency records and audit events stored in MySQL.",
    "pipeline": [
      "Validate request",
      "Check idempotency",
      "Lock account rows",
      "Commit transfer",
      "Record audit",
      "Return response"
    ],
    "approach": [
      {
        "title": "Build the API and schema.",
        "text": "I used Spring Boot REST controllers, validation, JPA repositories and Flyway migrations to create accounts and payment records."
      },
      {
        "title": "Protect the transaction.",
        "text": "I used database row locking, exact decimal arithmetic and an idempotency key to prevent duplicate committed transfers."
      },
      {
        "title": "Verify and package the service.",
        "text": "I added JUnit and MySQL integration tests, OpenAPI documentation, a Postman collection and Docker Compose."
      }
    ],
    "metrics": [
      {
        "value": "49",
        "label": "Portable tests passed"
      },
      {
        "value": "45",
        "label": "Live MySQL tests passed"
      },
      {
        "value": "95.16%",
        "label": "Portable line coverage"
      },
      {
        "value": "41",
        "label": "Postman assertions passed"
      }
    ],
    "insight": "The API demonstrates atomic balance updates and safe retries. Transfer records and success audits are saved in the same transaction, while correlation IDs make requests easier to trace.",
    "caveat": "LedgerGuard is a local simulation using demo funds, not a production payment service or a system for real financial transactions.",
    "dashboard": "README.md",
    "dashboardAlt": "LedgerGuard architecture and verification documentation",
    "dashboardDescription": "Repository documentation with architecture, REST endpoints, transaction example and verification results.",
    "workflowLabel": "PAYMENT REQUEST TO COMMITTED TRANSFER",
    "resultTitle": "Reliable transfers and safe retries",
    "files": [
      {
        "name": "Project documentation",
        "path": "README.md"
      },
      {
        "name": "Database migrations",
        "path": "src/main/resources/db/migration"
      },
      {
        "name": "Postman collection",
        "path": "docs/postman/LedgerGuard.postman_collection.json"
      },
      {
        "name": "Docker Compose",
        "path": "compose.yaml"
      }
    ]
  },
  {
    "id": "reviewmate",
    "number": "04",
    "title": "ReviewMate AI Code Review API",
    "shortTitle": "ReviewMate AI review backend.",
    "category": "PYTHON BACKEND · GENERATIVE AI",
    "description": "I built a FastAPI service that reviews public GitHub pull requests with Gemini and validates findings against code diffs.",
    "repo": "https://github.com/saiprakash-db/reviewmate-ai",
    "stack": [
      "Python",
      "FastAPI",
      "Pydantic",
      "Gemini API",
      "GitHub REST API",
      "SQLAlchemy",
      "MySQL",
      "Alembic",
      "Docker",
      "Docker Compose",
      "Pytest",
      "GitHub Actions"
    ],
    "problem": "How can an AI code review provide feedback that a developer can verify, while tracking review history and coverage of the supplied patches?",
    "data": "The service uses public pull request metadata and changed-file patches from the GitHub API. Review findings and history are stored in a relational MySQL database.",
    "pipeline": [
      "Fetch public PR",
      "Screen patches",
      "Review with Gemini",
      "Validate evidence",
      "Rank findings",
      "Store review"
    ],
    "approach": [
      {
        "title": "Integrate the services.",
        "text": "I used FastAPI, Pydantic and the GitHub REST API to fetch public pull request metadata and patches."
      },
      {
        "title": "Check AI review results.",
        "text": "I integrated Gemini with structured JSON output, secret screening, evidence checks, severity ranking and deduplication."
      },
      {
        "title": "Save and verify reviews.",
        "text": "I built review history and SQL analytics with SQLAlchemy, Alembic and MySQL, then packaged services with Docker Compose and tested them with Pytest."
      }
    ],
    "metrics": [
      {
        "value": "184",
        "label": "Automated tests passed"
      },
      {
        "value": "95.02%",
        "label": "Combined application coverage"
      },
      {
        "value": "5",
        "label": "Finding severity levels"
      },
      {
        "value": "3",
        "label": "Review coverage states"
      }
    ],
    "insight": "ReviewMate links each saved finding to evidence in the supplied diff and reports which files were analyzed or skipped. Saved history and severity statistics help developers review results.",
    "caveat": "AI findings are suggestions, not guaranteed defects. Review completeness depends on the available patches, input limits and external API responses.",
    "dashboard": "docs/images/swagger-ui.png",
    "dashboardAlt": "ReviewMate Swagger UI showing GitHub, review and health operations",
    "dashboardDescription": "Swagger UI screenshot of the backend API routes, available in the project repository.",
    "workflowLabel": "PUBLIC PULL REQUEST TO VALIDATED REVIEW",
    "resultTitle": "Evidence-linked AI review findings",
    "files": [
      {
        "name": "Project documentation",
        "path": "README.md"
      },
      {
        "name": "Review services",
        "path": "app/services"
      },
      {
        "name": "Database migrations",
        "path": "migrations/versions"
      },
      {
        "name": "Docker Compose",
        "path": "compose.yaml"
      }
    ]
  },
];
export const skills = [
  {
    "number": "01",
    "title": "Data engineering",
    "description": "Prepare reliable data and build repeatable pipelines.",
    "items": [
      "Python",
      "SQL",
      "PySpark",
      "ETL & ELT",
      "Data integration",
      "Data warehousing",
      "Databricks",
      "Delta Lake"
    ]
  },
  {
    "number": "02",
    "title": "Analytics & visualization",
    "description": "Check data quality, explore patterns and communicate results.",
    "items": [
      "Power BI",
      "Excel",
      "Matplotlib",
      "Pandas",
      "NumPy",
      "EDA",
      "Data cleaning",
      "Data validation"
    ]
  },
  {
    "number": "03",
    "title": "Backend development",
    "description": "Build REST APIs with reliable services and relational persistence.",
    "items": [
      "Java",
      "Spring Boot",
      "Spring Data JPA",
      "Hibernate",
      "FastAPI",
      "Pydantic",
      "REST APIs",
      "OOP",
      "MySQL",
      "SQLAlchemy",
      "Flyway",
      "Alembic"
    ]
  },
  {
    "number": "04",
    "title": "AI & machine learning",
    "description": "Build models and integrate AI into practical applications.",
    "items": [
      "Spark MLlib",
      "MLflow",
      "Machine learning",
      "Gemini API",
      "LLM integration",
      "Prompt engineering",
      "Structured outputs",
      "Model evaluation"
    ]
  },
  {
    "number": "05",
    "title": "Platforms & containerization",
    "description": "Run isolated application and database services reliably.",
    "items": [
      "Databricks",
      "MLflow",
      "Docker",
      "Docker Compose",
      "Container images",
      "Health checks",
      "Persistent volumes",
      "GitHub Actions"
    ]
  },
  {
    "number": "06",
    "title": "Testing & developer tools",
    "description": "Document APIs, test behavior and keep work easy to reproduce.",
    "items": [
      "Git",
      "GitHub",
      "Maven",
      "JUnit",
      "MockMvc",
      "Pytest",
      "JaCoCo",
      "Postman",
      "Swagger / OpenAPI",
      "Problem-solving",
      "Communication",
      "Team collaboration"
    ],
    "note": "I use AI development tools such as Claude, Codex and Gemini while checking the results myself."
  }
];
export const education = [
  {
    date: "2022 to 2026",
    school: "Anurag University",
    qualification: "B.Tech · Artificial Intelligence",
    result: "Graduate",
  },
  {
    date: "2020 to 2022",
    school: "Narayana Junior College",
    qualification: "Intermediate",
    result: "70.1%",
  },
  {
    date: "2020",
    school: "Sri Chaitanya High School",
    qualification: "Schooling",
    result: "CGPA 9.7",
  },
];
export const certifications = [
  {
    issuer: "Deloitte Australia · Forage",
    title: "Data Analytics Job Simulation",
    date: "27 September 2026",
    text: "Completed practical data analysis and forensic technology tasks in Deloitte’s virtual job simulation.",
    url: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6ab8d6e2a90bc149451dc0bf_1790502661640_completion_certificate.pdf",
    image: "/assets/deloitte-certificate.webp",
    mark: "Deloitte",
  },
  {
    issuer: "IBM Skills Network · Cognitive Class",
    title: "SQL and Relational Databases 101",
    date: "28 September 2026",
    text: "Passed DB0101EN, an introductory course on SQL and relational databases from IBM Skills Network.",
    url: "https://courses.cognitiveclass.ai/certificates/b97d7f4a701b42dda28a5ec616667adb",
    image: "/assets/ibm-certificate.webp",
    mark: "IBM",
  },
];
export const modelComparison = [
  { name: "Logistic Regression", value: 0.8845 },
  { name: "Random Forest · selected", value: 0.9465 },
];

export const workbench = {
  title: "How I work",
  caption: "I check the data before I trust the results.",
  stages: [
    {
      id: "ingest",
      label: "Ingest",
      number: "01",
      title: "Start with the data.",
      description: "I look over each table before joining anything.",
      rows: [
        ["Orders", "Order lifecycle"],
        ["Order items", "Products & prices"],
        ["Customers", "Customer geography"],
        ["Reviews", "Customer feedback"],
      ],
      footer: "OLIST · SOURCE TABLES",
    },
    {
      id: "validate",
      label: "Validate",
      number: "02",
      title: "Check the basics.",
      description: "I check keys, missing values and whether the numbers make sense.",
      rows: [
        ["Primary & foreign keys", "Relationships"],
        ["Nulls & missing values", "Completeness"],
        ["Dates & prices", "Consistency"],
        ["Review scores", "Valid ranges"],
      ],
      footer: "OLIST · DATA CHECKS",
    },
    {
      id: "serve",
      label: "Serve",
      number: "03",
      title: "Share what the data shows.",
      description: "I write down the logic and make the results easy to explore.",
      rows: [
        ["SQL analysis", "Business questions"],
        ["12 visualizations", "Databricks AI/BI"],
        ["State & payment filters", "Explore the detail"],
        ["Written insights", "Explain the result"],
      ],
      footer: "OLIST · ANALYSIS AND DASHBOARD",
    },
  ],
};

export const projectSnapshots = {
  olist: {
    revenue: "R$13.59",
    unit: "M",
    orders: "99,441",
    items: "112,650",
    visualizations: "12",
  },
  kkbox: { audit: "0 post-expiry transactions" },
};

export const playfulUI = {
  cricket: {
    label: "WHEN I’M NOT AT MY DESK",
    title: "A quick cricket break.",
    hint: "Tap the ball and give it a bowl.",
    result: "And that’s the over.",
    action: "Bowl",
    replay: "Bowl again",
    playing: "Ball in flight…",
  },
  marble: {
    label: "TRY THE PIPELINE",
    title: "Follow a record through the pipeline.",
    description:
      "Drag the marble to the inlet and watch it pass through validation, transformation and serving.",
    action: "Start the pipeline",
    replay: "Run it again",
    playing: "Rolling through…",
    stages: ["Validate", "Transform", "Serve"],
    ready: "Drag the marble to the inlet, or select Start the pipeline.",
    complete: "Done. The result is ready.",
  },
};

export const projectCardCopy = {
  olist: {
    title: "Olist E-Commerce",
    document: "OLIST / SALES AND DELIVERY",
    heading: "Start with clean tables.",
    stack: ["SQL", "Databricks", "AI/BI"],
    steps: [
      "Check keys, missing values, dates, prices and review scores.",
      "Look at orders, deliveries, sellers and payments.",
      "Put the main findings in a 12-chart dashboard.",
    ],
    note: "Delivery times and review scores move together here, but that doesn’t prove one caused the other.",
  },
  kkbox: {
    title: "KKBOX Churn Pipeline",
    document: "KKBOX / CHURN MODEL",
    heading: "Check churn without using future data.",
    stack: ["PySpark", "Delta Lake", "MLflow", "Power BI"],
    steps: [
      "Work with a stratified sample of 200,000 customers.",
      "Check 3,172,115 transactions for future-data leakage.",
      "Train and compare models, then track them in 10 notebooks.",
    ],
    note: "This is a sample and doesn’t include user logs. Month 12 activity isn’t the same as retention.",
  },
  ledgerguard: {
    "title": "LedgerGuard Payment API",
    "document": "LEDGERGUARD / PAYMENT API",
    "heading": "Make transfers reliable.",
    "stack": [
      "Java",
      "Spring Boot",
      "MySQL",
      "Docker"
    ],
    "steps": [
      "Validate requests and protect balances using database transactions.",
      "Handle concurrent updates and repeated requests using row locks and idempotency.",
      "Test the API and run it with Docker Compose."
    ],
    "note": "Local payment simulation with demo accounts and funds."
  },
  reviewmate: {
    "title": "ReviewMate AI Code Review",
    "document": "REVIEWMATE / AI REVIEW API",
    "heading": "Make AI feedback verifiable.",
    "stack": [
      "Python",
      "FastAPI",
      "Gemini API",
      "Docker"
    ],
    "steps": [
      "Fetch public pull requests and screen the supplied patches.",
      "Validate and rank structured Gemini findings against code evidence.",
      "Save review history in MySQL and verify it with automated tests."
    ],
    "note": "AI findings are suggestions, with coverage based on available patches."
  },
};

export const contactCopy = {
  action: "Copy email",
  success: "Email copied",
  failure:
    "Couldn’t copy automatically. Select the email address above to copy it.",
};
