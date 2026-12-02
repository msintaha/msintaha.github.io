module.exports = {
  siteTitle: 'Mifta Sintaha', // <title>
  manifestName: 'Resume',
  manifestShortName: 'Landing', // max 12 characters
  manifestStartUrl: '/',
  manifestBackgroundColor: '#d63354',
  manifestThemeColor: '#d63354',
  manifestDisplay: 'standalone',
  manifestIcon: 'src/assets/img/icon.jpeg',
  // pathPrefix: `/msintaha.github.io`, // This path is subpath of your hosting https://domain/portfolio
  firstName: 'Mifta',
  lastName: 'Sintaha',
  // social
  socialLinks: [
    {
      icon: 'fa-github',
      name: 'Github',
      url: 'https://github.com/msintaha',
    },
    {
      icon: 'fa-youtube',
      name: 'YouTube',
      url: 'https://www.youtube.com/c/MiftaSintahaCS',
    },
    {
      icon: 'fa-linkedin-in',
      name: 'Linkedin',
      url: 'https://www.linkedin.com/in/mifta-sintaha-574319b1/',
    },
    {
      icon: 'fa-twitter',
      name: 'Twitter',
      url: 'https://twitter.com/MiftaSintaha',
    },
    {
      icon: 'fa-facebook-f',
      name: 'Facebook',
      url: 'https://facebook.com/mifta.sintaha.7',
    },
  ],
  email: 'msintaha94@gmail.com',
  address: 'Vancouver, British Columbia, Canada',
  stackadaptExperience: [
    'Led the integration of the customer data platform into the company\'s AI assistant, shipping MCP tools that let advertisers import, edit, delete, segment and export customer data through chat.',
    'Built guardrails for AI-driven writes, including confirmation diffs, schema-validated updates and checks on exports containing PII. Hardened the GraphQL API with mutation-level authorization and backend validation.',
    'Led a big project of editing of existing third-party integrations mappings: wrote the technical design, built the GraphQL mutations and React flows, and backfilled existing data.',
    'Designed an asynchronous bulk-deletion pipeline across a Go service, NATS messaging and Rails, with email notification on completion.',
    'Rebuilt CSV data import around a single validate-and-import API, with presigned S3 uploads and a recurring end-to-end ingestion test.',
    'After a high-severity incident, moved the team\'s background jobs onto a dedicated Sidekiq queue with its own Kubernetes workers and Prometheus alerts.',
    'Added observability across APIs and AI tools: Sentry and StatsD instrumentation, plus Grafana dashboards for traffic, error rates, p95 latency and per-client health. Also ensured knowledge sharing so the team follows adding these observability protocols which were previously missing.',
    'Created team-specific skills for on-call reporting and generating Grafana dashboards and a coding review agent.'
  ],
  clioExperience: [
    'Write, review, debug and optimize the Clio Manage software. Also gave several developer tech talks.',
    'Led an elasticsearch migration project from start to finish, while improving the migration notification system, adding retry logic, async jobs for handling failed migrations for specific shards and indexes, fanning out document updates to associated fields and improving documentation for the entire process.',
    'Led a project that required syncing of data between two microservices using Kafka. Proposed a mediator pattern to handle real-time events and onboarding events in separate topics for each type of events. This consolidated the logic for consuming the resources from topics in order for both event types as previously it was scattered in the producer and consumer for the 2 services.',
    'Joined the AI team halfway and led several projects through completion. Started with a response feedback mechanism for rating LLM responses, adding shuffled example prompts to improve user experience, adding a python-based guardrails service to validate user prompts. Worked on the CI/CD pipeline for this project with various unknowns, specially because Clio has patterns for mainly rails ecosystem. Improved latency by limiting CPU core usage for inference from pytorch pretrained models.',
    'Created a semantic function selection prototype to handle function selection accurately and save tokens.',
    'Led a project on a heuristic-based recommendation system for court cases based on imminency, keywords, priority and staleness. Improved optimization of recommendation nightly job by removing N+1 queries, using read replicas and specific composite indexes.'
  ],
  newscredExperience: [
    'Designed and implemented a "Support dashboard" integrated with various in-house microservice APIs to automate repetitive client on-boarding tasks with a UI for support team. Dockerized the build and deployment of this service and integrated it into CI/CD pipeline.',
    'Integrated third party APIs for showing SEO data and Content Scoring with a caching layer to avoid API rate limits.',
    'Lowered costs ($3.59 per month) and increased user click-through-rate by 30% through a serverless Recommended Articles Widget. This is an article recommender system using ElasticSearch MLT by taking a user\'s journey to compare with regular tags and categories grouping algorithm and did A/B testing to compare click through rates. Set up a CDN for serving a script (Javascript) for Recommended Articles Widget used in WordPress sites and used aggregation service like AWS Athena to query user activity. Used design patterns to implement the service.',
    'Tracked usage activity to understand latency and DAU by creating Periscope Dashboards for visualizing data.',
    'Took ownership of services and its maintenance, wrote tech specs and presented in company-wide architecture meetings.',
    'Created a Content Scoring system (frontend and backend) from scratch using Yoast’s SEO analysis and SEMrush’s keywords data mining to score content based on most used words in Google’s top 20 search results.',
    'Built a Design Library with the company’s brand design using React and created both representational and smart components for effective code reuse. Introduced css design patterns and code conventions for said design library. Showcased the design on a DSM (Design system manager) like Storybook with specs.',
    'Built a resource planner module with AG-grid to show a calendar view and enable complex drag/drop operations to show time allocation. Fetched data from microservice written in Flask which supports the logic for calculating the resources based on days and hours.',
    'Created a Kanban board that makes multiple network calls to change status. Used a state machine library (DFA) to avoid multiple branching for calling the APIs and improve code readability for future extension.',
    'Created a form builder that allows customizable fields (backend and frontend) with advanced UI drag/drop and form validations to submit work requests from the work request module. This feature increased the DAU by 40%.',
    'Created the first chat application within the platform for real-time conversations using websockets. Added content reference tagging within the conversation window using ‘@’ and ‘#’.',
    'Created an inline commenting tool (threaded comments) similar to Confluence.',
    'Improved and consistently met quarterly feature Performance SLA by analyzing Google Stackdriver to identify N+1 API calls and optimized those services.'
  ],
  youtubeExperience: [
    'Created video tutorials on theoretical topics of Computer Science e.g. Algorithms, Compiler Design, Automata & Computability, Database Systems, Computer Architecture, Graphics, Networking Systems, Java programming simulations, Operating Systems, DC Circuits',
    'Created tutorials on Javascript Web frameworks e.g. MEAN stack, React basics'
  ]
};
