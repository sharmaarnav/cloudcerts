// CloudCerts catalogue. Edit this file, then run: node scripts/build.js
// checked: the month the entry was last compared with the provider. Leave it out
// when the entry has not been compared, and leave unverified numbers out of exam.
'use strict';
var CERTS = [
  {
    "id": "az-900",
    "code": "AZ-900",
    "name": "Microsoft Azure Fundamentals",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "business",
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-900",
    "description": "Covers cloud concepts and Microsoft Azure services. It covers core Azure services, pricing, governance, and security basics.",
    "whoIsItFor": "Anyone new to the cloud, including students, sales professionals, and IT staff beginning their Azure journey.",
    "topics": [
      {
        "name": "Describe cloud concepts",
        "weight": "25 to 30%"
      },
      {
        "name": "Describe Azure architecture and services",
        "weight": "35 to 40%"
      },
      {
        "name": "Describe Azure management and governance",
        "weight": "30 to 35%"
      }
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {
      "examCode": "AZ-900",
      "price": "US$99",
      "pass": "700 on a 1,000 scale",
      "validity": "Does not expire"
    },
    "careerRoles": [
      "Cloud Sales Associate",
      "IT Support",
      "Business Analyst"
    ],
    "nextCerts": [
      "az-104",
      "ai-200",
      "ai-901",
      "dp-900",
      "sc-900"
    ],
    "prevCerts": []
  },
  {
    "id": "ai-900",
    "code": "AI-900",
    "name": "Microsoft Azure AI Fundamentals (AI-900)",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "data",
      "business"
    ],
    "status": "retired",
    "statusDate": "30 Jun 2026",
    "statusNote": "Retired on 30 June 2026.",
    "replacedBy": [
      "ai-901"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers fundamental concepts of artificial intelligence and machine learning, and how Azure services implement them. Includes computer vision, NLP, and generative AI basics. A great entry point for AI on Azure.",
    "whoIsItFor": "Beginners exploring AI and machine learning concepts, both technical and non-technical.",
    "topics": [
      "AI workloads and considerations",
      "Machine learning principles",
      "Computer vision",
      "Natural language processing",
      "Generative AI"
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "AI Enthusiast",
      "Data Analyst",
      "Product Manager"
    ],
    "nextCerts": [
      "ai-102",
      "dp-100"
    ],
    "prevCerts": []
  },
  {
    "id": "dp-900",
    "code": "DP-900",
    "name": "Microsoft Azure Data Fundamentals",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "data"
    ],
    "status": "current",
    "statusNote": "The skills listed here are the ones measured from 15 January 2027.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-900",
    "description": "Introduces core data concepts and how they are implemented using Azure data services. It also covers relational, non-relational, and analytics workloads.",
    "whoIsItFor": "Individuals starting in data, including aspiring data analysts and engineers.",
    "topics": [
      {
        "name": "Describe core data concepts",
        "weight": "25 to 30%"
      },
      {
        "name": "Identify considerations for relational data on Azure",
        "weight": "20 to 25%"
      },
      {
        "name": "Describe considerations for working with non-relational data on Azure",
        "weight": "15 to 20%"
      },
      {
        "name": "Describe an analytics workload",
        "weight": "25 to 30%"
      }
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {
      "examCode": "DP-900",
      "price": "US$99",
      "pass": "700 on a 1,000 scale",
      "validity": "Does not expire"
    },
    "careerRoles": [
      "Data Analyst",
      "Database Administrator",
      "Data Engineer"
    ],
    "nextCerts": [
      "dp-700",
      "dp-300",
      "ai-300",
      "dp-420"
    ],
    "prevCerts": []
  },
  {
    "id": "sc-900",
    "code": "SC-900",
    "name": "Microsoft Security, Compliance, and Identity Fundamentals",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-900",
    "description": "Covers the fundamentals of security, compliance, and identity across Microsoft cloud services. It also introduces concepts like Zero Trust, identity management, and compliance solutions.",
    "whoIsItFor": "Anyone interested in Microsoft security, compliance, and identity offerings.",
    "topics": [
      {
        "name": "Concepts of security, compliance, and identity",
        "weight": "10 to 15%"
      },
      {
        "name": "Capabilities of Microsoft Entra",
        "weight": "25 to 30%"
      },
      {
        "name": "Capabilities of Microsoft security solutions",
        "weight": "35 to 40%"
      },
      {
        "name": "Capabilities of Microsoft compliance solutions",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {
      "examCode": "SC-900",
      "price": "US$99",
      "pass": "700 on a 1,000 scale",
      "validity": "Does not expire"
    },
    "careerRoles": [
      "Security Analyst",
      "Compliance Officer",
      "IT Administrator"
    ],
    "nextCerts": [
      "sc-200",
      "sc-300",
      "sc-401",
      "sc-500"
    ],
    "prevCerts": []
  },
  {
    "id": "pl-900",
    "code": "PL-900",
    "name": "Microsoft Power Platform Fundamentals",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "business",
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-900",
    "description": "Introduces the business value and product capabilities of Microsoft Power Platform. It also covers Power Apps, Power Automate, Power BI, and Copilot Studio.",
    "whoIsItFor": "Business users and aspiring makers exploring low-code automation and apps.",
    "topics": [
      {
        "name": "Describe the business value of Microsoft Power Platform",
        "weight": "5 to 10%"
      },
      {
        "name": "Manage the Microsoft Power Platform environment",
        "weight": "20 to 25%"
      },
      {
        "name": "Demonstrate the capabilities of Power Apps",
        "weight": "20 to 25%"
      },
      {
        "name": "Demonstrate the capabilities of Power Automate",
        "weight": "20 to 25%"
      },
      {
        "name": "Describe agents in Microsoft Copilot Studio",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {
      "examCode": "PL-900",
      "price": "US$99",
      "pass": "700 on a 1,000 scale",
      "validity": "Does not expire"
    },
    "careerRoles": [
      "Business Analyst",
      "Citizen Developer",
      "Functional Consultant"
    ],
    "nextCerts": [
      "ab-410"
    ],
    "prevCerts": []
  },
  {
    "id": "mb-910",
    "code": "MB-910",
    "name": "Microsoft Dynamics 365 Fundamentals (CRM)",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "business"
    ],
    "status": "retired",
    "statusDate": "31 Dec 2025",
    "statusNote": "Retired on 31 December 2025.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers the customer engagement capabilities of Dynamics 365 including Sales, Customer Service, Field Service, and Marketing. It also introduces shared features across the CRM apps.",
    "whoIsItFor": "People starting with Dynamics 365 customer engagement applications.",
    "topics": [
      "Dynamics 365 Marketing",
      "Dynamics 365 Sales",
      "Dynamics 365 Customer Service",
      "Dynamics 365 Field Service",
      "Shared features"
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "CRM Consultant",
      "Business Analyst",
      "Sales Operations"
    ],
    "nextCerts": [
      "pl-200"
    ],
    "prevCerts": []
  },
  {
    "id": "mb-920",
    "code": "MB-920",
    "name": "Microsoft Dynamics 365 Fundamentals (ERP)",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "business"
    ],
    "status": "retired",
    "statusDate": "31 Dec 2025",
    "statusNote": "Retired on 31 December 2025.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers the finance and operations capabilities of Dynamics 365 including Finance, Supply Chain Management, and Commerce. It also introduces shared ERP features.",
    "whoIsItFor": "People starting with Dynamics 365 finance and operations applications.",
    "topics": [
      "Dynamics 365 finance and operations",
      "Dynamics 365 Finance",
      "Dynamics 365 Supply Chain Management",
      "Dynamics 365 Commerce and HR"
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "ERP Consultant",
      "Finance Analyst",
      "Supply Chain Analyst"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "ms-900",
    "code": "MS-900",
    "name": "Microsoft 365 Fundamentals",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "admin",
      "business"
    ],
    "status": "retired",
    "statusDate": "31 Mar 2026",
    "statusNote": "Retired on 31 March 2026.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers Microsoft 365 cloud services and productivity solutions. It also covers collaboration, security, compliance, and pricing. An entry point to Microsoft 365 administration.",
    "whoIsItFor": "Those seeking to understand Microsoft 365 cloud offerings and adoption.",
    "topics": [
      "Cloud concepts",
      "Microsoft 365 apps and services",
      "Security, compliance, identity",
      "Pricing, licensing, support"
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {},
    "careerRoles": [
      "IT Support",
      "Microsoft 365 Administrator",
      "Collaboration Specialist"
    ],
    "nextCerts": [
      "ms-700",
      "sc-900"
    ],
    "prevCerts": []
  },
  {
    "id": "az-104",
    "code": "AZ-104",
    "name": "Microsoft Azure Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "admin",
      "infrastructure"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-104",
    "description": "Shows you can implement, manage, and monitor an organization's Azure environment. It also covers identities, governance, storage, compute, and virtual networking.",
    "whoIsItFor": "Cloud administrators managing Azure resources and infrastructure.",
    "topics": [
      {
        "name": "Manage Azure identities and governance",
        "weight": "20 to 25%"
      },
      {
        "name": "Implement and manage storage",
        "weight": "15 to 20%"
      },
      {
        "name": "Deploy and manage Azure compute resources",
        "weight": "20 to 25%"
      },
      {
        "name": "Implement and manage virtual networking",
        "weight": "15 to 20%"
      },
      {
        "name": "Monitor and maintain Azure resources",
        "weight": "10 to 15%"
      }
    ],
    "prerequisites": {
      "experience": "6+ months hands-on Azure administration.",
      "certs": [
        "az-900"
      ]
    },
    "exam": {
      "examCode": "AZ-104",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Azure Administrator",
      "Cloud Engineer",
      "Systems Administrator"
    ],
    "nextCerts": [
      "az-305",
      "sc-500",
      "az-700",
      "az-400"
    ],
    "prevCerts": [
      "az-900"
    ]
  },
  {
    "id": "az-204",
    "code": "AZ-204",
    "name": "Microsoft Azure Developer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "developer"
    ],
    "status": "retired",
    "statusDate": "31 Jul 2026",
    "statusNote": "Retired on 31 July 2026.",
    "replacedBy": [
      "ai-200"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers designing, building, testing, and maintaining cloud applications on Azure. It also covers compute, storage, security, monitoring, and connecting to Azure services. The key credential for Azure developers.",
    "whoIsItFor": "Developers building cloud-native applications on Azure.",
    "topics": [
      "Develop Azure compute solutions",
      "Develop for Azure storage",
      "Implement Azure security",
      "Monitor, troubleshoot, optimize",
      "Connect to and consume services"
    ],
    "prerequisites": {
      "experience": "1-2 years development experience, proficiency in one Azure-supported language.",
      "certs": [
        "az-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Azure Developer",
      "Cloud Software Engineer",
      "Backend Developer"
    ],
    "nextCerts": [
      "az-400",
      "az-305",
      "dp-420"
    ],
    "prevCerts": [
      "az-900"
    ]
  },
  {
    "id": "az-400",
    "code": "AZ-400",
    "name": "Microsoft DevOps Engineer Expert",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "devops",
      "developer"
    ],
    "status": "retiring",
    "statusDate": "1 Feb 2027",
    "statusNote": "Microsoft retires AZ-400 on 1 February 2027. Book before then if you want this one.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-400",
    "description": "Covers combining people, processes, and technologies to deliver value continuously. It also covers CI/CD, infrastructure as code, security, and monitoring.",
    "whoIsItFor": "DevOps engineers automating delivery on Azure.",
    "topics": [
      {
        "name": "Design and implement processes and communications",
        "weight": "10 to 15%"
      },
      {
        "name": "Design and implement a source control strategy",
        "weight": "10 to 15%"
      },
      {
        "name": "Design and implement build and release pipelines",
        "weight": "50 to 55%"
      },
      {
        "name": "Develop a security and compliance plan",
        "weight": "10 to 15%"
      },
      {
        "name": "Implement an instrumentation strategy",
        "weight": "5 to 10%"
      }
    ],
    "prerequisites": {
      "experience": "Experience with Agile, administration, and development.",
      "certs": [
        "az-104",
        "ai-200"
      ]
    },
    "exam": {
      "examCode": "AZ-400",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "DevOps Engineer",
      "Site Reliability Engineer",
      "Platform Engineer"
    ],
    "nextCerts": [
      "az-305"
    ],
    "prevCerts": [
      "az-104",
      "ai-200"
    ]
  },
  {
    "id": "az-500",
    "code": "AZ-500",
    "name": "Microsoft Azure Security Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "security"
    ],
    "status": "retired",
    "statusDate": "31 Aug 2026",
    "statusNote": "Retired on 31 August 2026.",
    "replacedBy": [
      "sc-500"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers implementing security controls, managing identity and access, and protecting data, applications, and networks. It also covers Microsoft Entra, security operations, and platform protection.",
    "whoIsItFor": "Security engineers implementing protections on Azure.",
    "topics": [
      "Manage identity and access",
      "Secure networking",
      "Secure compute, storage, databases",
      "Manage security operations"
    ],
    "prerequisites": {
      "experience": "Hands-on Azure administration and security experience.",
      "certs": [
        "az-104",
        "sc-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Azure Security Engineer",
      "Cloud Security Analyst",
      "Security Operations"
    ],
    "nextCerts": [
      "sc-100",
      "sc-200"
    ],
    "prevCerts": [
      "az-104",
      "sc-900"
    ]
  },
  {
    "id": "az-700",
    "code": "AZ-700",
    "name": "Microsoft Azure Network Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "infrastructure",
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-700",
    "description": "Covers planning, implementing, and managing Azure networking. It also covers virtual networks, hybrid connectivity, routing, private access, and load balancing.",
    "whoIsItFor": "Network engineers designing Azure connectivity solutions.",
    "topics": [
      {
        "name": "Design and implement core networking infrastructure",
        "weight": "25 to 30%"
      },
      {
        "name": "Design, implement, and manage connectivity services",
        "weight": "20 to 25%"
      },
      {
        "name": "Design and implement application delivery services",
        "weight": "15 to 20%"
      },
      {
        "name": "Design and implement private access to Azure services",
        "weight": "10 to 15%"
      },
      {
        "name": "Design and implement Azure network security services",
        "weight": "15 to 20%"
      }
    ],
    "prerequisites": {
      "experience": "Solid networking and Azure administration knowledge.",
      "certs": [
        "az-104"
      ]
    },
    "exam": {
      "examCode": "AZ-700",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Network Engineer",
      "Cloud Network Architect",
      "Infrastructure Engineer"
    ],
    "nextCerts": [
      "az-305"
    ],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "ai-102",
    "code": "AI-102",
    "name": "Microsoft Azure AI Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data",
      "developer"
    ],
    "status": "retired",
    "statusDate": "30 Jun 2026",
    "statusNote": "Retired on 30 June 2026.",
    "replacedBy": [
      "ai-103"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers building, managing, and deploying AI solutions using Azure AI services. It also covers computer vision, NLP, knowledge mining, and generative AI.",
    "whoIsItFor": "AI engineers and developers building AI solutions on Azure.",
    "topics": [
      "Plan and manage Azure AI solution",
      "Implement generative AI solutions",
      "Implement computer vision solutions",
      "Implement natural language processing",
      "Implement knowledge mining and document intelligence"
    ],
    "prerequisites": {
      "experience": "Programming experience and familiarity with Azure AI services.",
      "certs": [
        "ai-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "AI Engineer",
      "Machine Learning Developer",
      "Cognitive Services Developer"
    ],
    "nextCerts": [
      "dp-100"
    ],
    "prevCerts": [
      "ai-900"
    ]
  },
  {
    "id": "dp-100",
    "code": "DP-100",
    "name": "Microsoft Azure Data Scientist Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data"
    ],
    "status": "retired",
    "statusDate": "1 Jun 2026",
    "statusNote": "Retired on 1 June 2026.",
    "replacedBy": [
      "ai-300"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers applying data science and machine learning to implement and run workloads on Azure. It also covers Azure Machine Learning, model training, deployment, and MLOps.",
    "whoIsItFor": "Data scientists operating ML workloads on Azure.",
    "topics": [
      "Design and prepare ML solution",
      "Explore data and train models",
      "Prepare a model for deployment",
      "Deploy and retrain a model"
    ],
    "prerequisites": {
      "experience": "Python, data science, and ML experience.",
      "certs": [
        "dp-900",
        "ai-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Data Scientist",
      "ML Engineer",
      "AI Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "dp-900",
      "ai-900"
    ]
  },
  {
    "id": "dp-203",
    "code": "DP-203",
    "name": "Microsoft Azure Data Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data"
    ],
    "status": "retired",
    "statusDate": "31 Mar 2025",
    "statusNote": "Retired on 31 March 2025.",
    "replacedBy": [
      "dp-700"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers integrating, transforming, and consolidating data into structures suitable for analytics. It also covers data storage, processing, security, and optimization on Azure.",
    "whoIsItFor": "Data engineers building analytics pipelines on Azure.",
    "topics": [
      "Design and implement data storage",
      "Develop data processing",
      "Secure, monitor, optimize storage and processing",
      "Implement data solutions with Fabric"
    ],
    "prerequisites": {
      "experience": "Knowledge of SQL, Python, and data processing.",
      "certs": [
        "dp-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Data Engineer",
      "Analytics Engineer",
      "BI Developer"
    ],
    "nextCerts": [
      "dp-500"
    ],
    "prevCerts": [
      "dp-900"
    ]
  },
  {
    "id": "dp-300",
    "code": "DP-300",
    "name": "Microsoft Azure Database Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data",
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-300",
    "description": "Covers managing and administering SQL Server and Azure SQL database solutions. It also covers deployment, security, performance, high availability, and automation.",
    "whoIsItFor": "Database administrators managing Azure SQL workloads.",
    "topics": [
      {
        "name": "Plan and implement data platform resources",
        "weight": "15 to 20%"
      },
      {
        "name": "Implement a secure environment",
        "weight": "20 to 25%"
      },
      {
        "name": "Monitor, configure, and optimize database resources",
        "weight": "20 to 25%"
      },
      {
        "name": "Configure and manage automation of tasks",
        "weight": "15 to 20%"
      },
      {
        "name": "Plan and configure high availability and disaster recovery",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Experience with SQL Server and Azure data services.",
      "certs": [
        "dp-900"
      ]
    },
    "exam": {
      "examCode": "DP-300",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Database Administrator",
      "Data Platform Engineer",
      "SQL Specialist"
    ],
    "nextCerts": [
      "dp-700"
    ],
    "prevCerts": [
      "dp-900"
    ]
  },
  {
    "id": "dp-420",
    "code": "DP-420",
    "name": "Microsoft Azure Cosmos DB AI Developer Associate",
    "formerly": "Azure Cosmos DB Developer Specialty",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data",
      "developer"
    ],
    "status": "current",
    "statusNote": "Renamed, and moved to associate level, on 6 October 2026.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-420",
    "description": "DP-420 covers designing, building and running applications on Azure Cosmos DB, including AI and analytics features.",
    "whoIsItFor": "Developers building cloud-native apps on Azure Cosmos DB.",
    "topics": [
      {
        "name": "Design and develop database solutions",
        "weight": "40 to 45%"
      },
      {
        "name": "Secure, optimize, and deploy database solutions",
        "weight": "30 to 35%"
      },
      {
        "name": "Implement AI and analytics capabilities in database solutions",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Development experience with Azure and NoSQL databases.",
      "certs": [
        "dp-900",
        "ai-200"
      ]
    },
    "exam": {
      "examCode": "DP-420",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cloud Developer",
      "NoSQL Developer",
      "Application Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "dp-900",
      "ai-200"
    ]
  },
  {
    "id": "sc-200",
    "code": "SC-200",
    "name": "Microsoft Security Operations Analyst Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "security"
    ],
    "status": "current",
    "statusNote": "The skills listed here are the ones measured from 19 January 2027.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-200",
    "description": "SC-200 covers investigating and responding to threats with Microsoft Sentinel and Microsoft Defender XDR.",
    "whoIsItFor": "Security operations analysts and SOC team members.",
    "topics": [
      {
        "name": "Manage a security operations environment",
        "weight": "40 to 45%"
      },
      {
        "name": "Respond to security incidents",
        "weight": "35 to 40%"
      },
      {
        "name": "Perform threat hunting",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Familiarity with Microsoft security tooling.",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {
      "examCode": "SC-200",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Security Operations Analyst",
      "SOC Analyst",
      "Threat Hunter"
    ],
    "nextCerts": [
      "sc-100"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "sc-300",
    "code": "SC-300",
    "name": "Microsoft Identity and Access Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-300",
    "description": "SC-300 covers running Microsoft Entra ID: identities, authentication, access management and governance.",
    "whoIsItFor": "Identity and access administrators managing Entra ID.",
    "topics": [
      {
        "name": "Implement and manage user identities",
        "weight": "20 to 25%"
      },
      {
        "name": "Implement authentication and access management",
        "weight": "25 to 30%"
      },
      {
        "name": "Plan and implement workload identities",
        "weight": "20 to 25%"
      },
      {
        "name": "Plan and automate identity governance",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Experience with identity and access concepts.",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {
      "examCode": "SC-300",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Identity Administrator",
      "IAM Engineer",
      "Security Administrator"
    ],
    "nextCerts": [
      "sc-100"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "sc-400",
    "code": "SC-400",
    "name": "Microsoft Information Protection and Compliance Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "security"
    ],
    "status": "retired",
    "statusDate": "31 May 2025",
    "statusNote": "Retired on 31 May 2025.",
    "replacedBy": [
      "sc-401"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers planning and implementing information protection, data loss prevention, and compliance. It also covers Microsoft Purview capabilities.",
    "whoIsItFor": "Compliance and information protection administrators.",
    "topics": [
      "Implement information protection",
      "Implement data loss prevention",
      "Implement data lifecycle and records management"
    ],
    "prerequisites": {
      "experience": "Familiarity with Microsoft 365 compliance solutions.",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Compliance Administrator",
      "Data Protection Officer",
      "Information Governance Specialist"
    ],
    "nextCerts": [
      "sc-100"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "pl-100",
    "code": "PL-100",
    "name": "Microsoft Power Platform App Maker Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "business",
      "developer"
    ],
    "status": "retired",
    "statusNote": "Microsoft no longer offers this exam. The retirement date is not confirmed here, because it is no longer on Microsoft's retirement page.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers building solutions to simplify and automate tasks using Power Platform. It also covers app design, data modeling, and automation for makers.",
    "whoIsItFor": "Citizen developers building business apps with low code.",
    "topics": [
      "Design business solutions",
      "Create solutions",
      "Analyze and visualize data"
    ],
    "prerequisites": {
      "experience": "Domain expertise and basic data modeling.",
      "certs": [
        "pl-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "App Maker",
      "Citizen Developer",
      "Business Analyst"
    ],
    "nextCerts": [
      "pl-400",
      "pl-200"
    ],
    "prevCerts": [
      "pl-900"
    ]
  },
  {
    "id": "pl-200",
    "code": "PL-200",
    "name": "Microsoft Power Platform Functional Consultant Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "business"
    ],
    "status": "retired",
    "statusDate": "31 Aug 2026",
    "statusNote": "Retired on 31 August 2026.",
    "replacedBy": [
      "ab-410"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers configuring Microsoft Dataverse, building apps, creating flows, and implementing chatbots. It also covers functional consulting for Power Platform.",
    "whoIsItFor": "Functional consultants implementing Power Platform solutions.",
    "topics": [
      "Configure Microsoft Dataverse",
      "Create apps by using Power Apps",
      "Create and manage Power Automate",
      "Implement Power Virtual Agents and integrations"
    ],
    "prerequisites": {
      "experience": "Experience with Power Platform components.",
      "certs": [
        "pl-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Functional Consultant",
      "Solution Consultant",
      "Business Applications Specialist"
    ],
    "nextCerts": [
      "pl-600"
    ],
    "prevCerts": [
      "pl-900"
    ]
  },
  {
    "id": "pl-400",
    "code": "PL-400",
    "name": "Microsoft Power Platform Developer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "developer",
      "business"
    ],
    "status": "retired",
    "statusDate": "30 Oct 2026",
    "statusNote": "Retired on 30 October 2026.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers designing, developing, and extending Power Platform solutions with code. It also covers custom connectors, plug-ins, and integrations.",
    "whoIsItFor": "Developers extending Power Platform with custom code.",
    "topics": [
      "Create a technical design",
      "Configure Microsoft Dataverse",
      "Create and configure Power Apps",
      "Configure business process automation",
      "Extend the user experience and platform"
    ],
    "prerequisites": {
      "experience": "Development experience with JavaScript, C#, and APIs.",
      "certs": [
        "pl-900"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Power Platform Developer",
      "Solution Developer",
      "Integration Engineer"
    ],
    "nextCerts": [
      "pl-600"
    ],
    "prevCerts": [
      "pl-900",
      "pl-100"
    ]
  },
  {
    "id": "pl-600",
    "code": "PL-600",
    "name": "Microsoft Power Platform Solution Architect Expert",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "architect",
      "business"
    ],
    "status": "retired",
    "statusDate": "30 Jun 2026",
    "statusNote": "Retired on 30 June 2026.",
    "replacedBy": [
      "ab-100"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers leading successful Power Platform implementations as a solution architect. It also covers requirements, architecture, and implementation oversight.",
    "whoIsItFor": "Solution architects leading Power Platform engagements.",
    "topics": [
      "Perform solution envisioning and requirement analysis",
      "Architect a solution",
      "Implement the solution"
    ],
    "prerequisites": {
      "experience": "Functional and technical Power Platform experience.",
      "certs": [
        "pl-200",
        "pl-400"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Solution Architect",
      "Lead Consultant",
      "Enterprise Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "pl-200",
      "pl-400"
    ]
  },
  {
    "id": "ms-700",
    "code": "MS-700",
    "name": "Microsoft Teams Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ms-700",
    "description": "Covers planning, deploying, configuring, and managing Microsoft Teams. It also covers collaboration, meetings, and governance.",
    "whoIsItFor": "Microsoft Teams administrators managing collaboration.",
    "topics": [
      {
        "name": "Configure and manage a Teams environment",
        "weight": "40 to 45%"
      },
      {
        "name": "Manage teams, channels, chats, and apps",
        "weight": "20 to 25%"
      },
      {
        "name": "Manage meetings and calling",
        "weight": "15 to 20%"
      },
      {
        "name": "Monitor, report on, and troubleshoot Teams",
        "weight": "15 to 20%"
      }
    ],
    "prerequisites": {
      "experience": "Experience administering Microsoft 365 and Teams.",
      "certs": []
    },
    "exam": {
      "examCode": "MS-700",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Teams Administrator",
      "Collaboration Engineer",
      "Microsoft 365 Administrator"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "ms-720",
    "code": "MS-720",
    "name": "Microsoft Teams Voice Engineer Expert",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "admin"
    ],
    "status": "retired",
    "statusNote": "Microsoft no longer offers this exam. The retirement date is not confirmed here, because it is no longer on Microsoft's retirement page.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers planning, designing, and configuring Teams Phone, calling, and meeting solutions. It also covers voice routing and device management. A Teams voice specialization.",
    "whoIsItFor": "Engineers managing Teams telephony and voice.",
    "topics": [
      "Plan and configure Teams Phone",
      "Manage Teams Phone",
      "Plan and manage meetings and devices"
    ],
    "prerequisites": {
      "experience": "Teams administration and telephony experience.",
      "certs": [
        "ms-700"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Teams Voice Engineer",
      "Telephony Engineer",
      "Unified Communications Specialist"
    ],
    "nextCerts": [
      "ms-740"
    ],
    "prevCerts": [
      "ms-700"
    ]
  },
  {
    "id": "ms-740",
    "code": "MS-740",
    "name": "Microsoft Teams Support Engineer Specialty",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "admin"
    ],
    "status": "retired",
    "statusNote": "Microsoft no longer offers this exam. The retirement date is not confirmed here, because it is no longer on Microsoft's retirement page.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers troubleshooting Microsoft Teams environments including calling, meetings, and connectivity. It also covers diagnostic methodologies and remediation. A Teams support specialization.",
    "whoIsItFor": "Support engineers resolving Teams issues.",
    "topics": [
      "Troubleshoot teams, channels, apps",
      "Troubleshoot meetings and calling",
      "Troubleshoot connectivity and access"
    ],
    "prerequisites": {
      "experience": "Teams administration and support experience.",
      "certs": [
        "ms-700"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Teams Support Engineer",
      "Service Desk Lead",
      "Collaboration Support Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ms-700"
    ]
  },
  {
    "id": "az-305",
    "code": "AZ-305",
    "name": "Microsoft Azure Solutions Architect Expert",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "architect",
      "infrastructure"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-305",
    "description": "Covers designing cloud and hybrid solutions across compute, network, storage, monitoring, and security. It also covers translating business requirements into secure, scalable designs.",
    "whoIsItFor": "Solution architects designing end-to-end Azure infrastructure.",
    "topics": [
      {
        "name": "Design identity, governance, and monitoring solutions",
        "weight": "25 to 30%"
      },
      {
        "name": "Design data storage solutions",
        "weight": "20 to 25%"
      },
      {
        "name": "Design business continuity solutions",
        "weight": "15 to 20%"
      },
      {
        "name": "Design infrastructure solutions",
        "weight": "30 to 35%"
      }
    ],
    "prerequisites": {
      "experience": "Advanced experience in IT operations and Azure administration.",
      "certs": [
        "az-104"
      ]
    },
    "exam": {
      "examCode": "AZ-305",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cloud Solutions Architect",
      "Azure Architect",
      "Enterprise Architect"
    ],
    "nextCerts": [
      "az-400",
      "sc-100"
    ],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "az-600",
    "code": "AZ-600",
    "name": "Microsoft Azure Stack Hub Operator Associate",
    "issuer": "microsoft",
    "level": "specialty",
    "domains": [
      "infrastructure",
      "admin"
    ],
    "status": "retired",
    "statusDate": "31 Jul 2023",
    "statusNote": "Retired on 31 July 2023.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers providing cloud services to end users with Azure Stack Hub. It also covers managing infrastructure, offering services, and securing the platform.",
    "whoIsItFor": "Engineers operating Azure Stack Hub for hybrid scenarios.",
    "topics": [
      "Provide services",
      "Implement data center integration",
      "Manage infrastructure"
    ],
    "prerequisites": {
      "experience": "Azure administration and data center operations.",
      "certs": [
        "az-104"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Hybrid Cloud Engineer",
      "Data Center Operator",
      "Azure Stack Administrator"
    ],
    "nextCerts": [],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "az-800",
    "code": "AZ-800",
    "name": "Microsoft Windows Server Hybrid Administrator Associate (AZ-800)",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "infrastructure",
      "admin"
    ],
    "status": "retired",
    "statusDate": "30 Sep 2026",
    "statusNote": "Retired on 30 September 2026.",
    "replacedBy": [
      "az-802"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers administering Windows Server core workloads in on-premises and hybrid environments. It also covers identity, storage, compute, and networking. Part of the Windows Server Hybrid Administrator path.",
    "whoIsItFor": "Administrators managing Windows Server in hybrid setups.",
    "topics": [
      "Deploy and manage AD DS in hybrid",
      "Manage Windows Servers and workloads",
      "Manage virtual machines and containers",
      "Implement and manage networking"
    ],
    "prerequisites": {
      "experience": "Windows Server administration experience.",
      "certs": [
        "az-104"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Windows Server Administrator",
      "Hybrid Infrastructure Engineer",
      "Systems Engineer"
    ],
    "nextCerts": [
      "az-801"
    ],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "az-801",
    "code": "AZ-801",
    "name": "Microsoft Windows Server Hybrid Administrator Associate (AZ-801)",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "infrastructure",
      "admin"
    ],
    "status": "retired",
    "statusDate": "30 Sep 2026",
    "statusNote": "Retired on 30 September 2026.",
    "replacedBy": [
      "az-802"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers configuring advanced Windows Server services in hybrid environments. It also covers security, high availability, disaster recovery, and migration. Completes the Windows Server Hybrid Administrator path.",
    "whoIsItFor": "Administrators implementing advanced hybrid Windows Server services.",
    "topics": [
      "Secure Windows Server on-prem and hybrid",
      "Implement high availability",
      "Implement disaster recovery",
      "Migrate servers and workloads, monitor"
    ],
    "prerequisites": {
      "experience": "Advanced Windows Server and Azure experience.",
      "certs": [
        "az-800"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Hybrid Infrastructure Engineer",
      "Senior Systems Engineer",
      "Cloud Migration Specialist"
    ],
    "nextCerts": [
      "az-305"
    ],
    "prevCerts": [
      "az-800"
    ]
  },
  {
    "id": "sc-100",
    "code": "SC-100",
    "name": "Microsoft Cybersecurity Architect Expert",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "security",
      "architect"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-100",
    "description": "Covers designing and evolving cybersecurity strategy to protect an organization. It also covers Zero Trust, GRC, security operations, and data and application security architecture.",
    "whoIsItFor": "Cybersecurity architects designing enterprise security strategy.",
    "topics": [
      {
        "name": "Design solutions that align with security best practices and priorities",
        "weight": "20 to 25%"
      },
      {
        "name": "Design security operations, identity, and compliance capabilities",
        "weight": "25 to 30%"
      },
      {
        "name": "Design security solutions for infrastructure",
        "weight": "25 to 30%"
      },
      {
        "name": "Design security solutions for applications and data",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "Advanced security experience; one associate security cert required.",
      "certs": [
        "sc-500",
        "sc-200",
        "sc-300"
      ]
    },
    "exam": {
      "examCode": "SC-100",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cybersecurity Architect",
      "Security Lead",
      "Principal Security Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "sc-500",
      "sc-200",
      "sc-300"
    ]
  },
  {
    "id": "az-120",
    "code": "AZ-120",
    "name": "Microsoft Azure for SAP Workloads Specialty",
    "issuer": "microsoft",
    "level": "specialty",
    "domains": [
      "infrastructure",
      "architect"
    ],
    "status": "current",
    "statusNote": "Microsoft updates the English exam on 12 January 2027.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-120",
    "description": "Covers planning, migrating, and operating SAP solutions on Azure. It also covers infrastructure design, migration, and operations for SAP.",
    "whoIsItFor": "Architects and engineers running SAP on Azure.",
    "topics": [
      {
        "name": "Migrate SAP workloads to Azure",
        "weight": "25 to 30%"
      },
      {
        "name": "Design and implement an infrastructure to support SAP workloads on Azure",
        "weight": "25 to 30%"
      },
      {
        "name": "Design and implement high availability and disaster recovery",
        "weight": "20 to 25%"
      },
      {
        "name": "Maintain SAP workloads on Azure",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "SAP and Azure administration experience.",
      "certs": [
        "az-104"
      ]
    },
    "exam": {
      "examCode": "AZ-120",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "SAP on Azure Architect",
      "Enterprise Workload Engineer",
      "Cloud Migration Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "az-140",
    "code": "AZ-140",
    "name": "Microsoft Azure Virtual Desktop Specialty",
    "issuer": "microsoft",
    "level": "specialty",
    "domains": [
      "infrastructure",
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-140",
    "description": "Covers planning, delivering, and managing virtual desktop experiences with Azure Virtual Desktop. It also covers host pools, images, security, and user experience.",
    "whoIsItFor": "Administrators delivering virtual desktops on Azure.",
    "topics": [
      {
        "name": "Plan and implement an Azure Virtual Desktop infrastructure",
        "weight": "40 to 45%"
      },
      {
        "name": "Plan and implement identity and security",
        "weight": "15 to 20%"
      },
      {
        "name": "Plan and implement user environments and apps",
        "weight": "20 to 25%"
      },
      {
        "name": "Monitor and maintain an Azure Virtual Desktop infrastructure",
        "weight": "10 to 15%"
      }
    ],
    "prerequisites": {
      "experience": "Azure administration and virtualization experience.",
      "certs": [
        "az-104"
      ]
    },
    "exam": {
      "examCode": "AZ-140",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "AVD Administrator",
      "VDI Engineer",
      "Modern Workplace Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "dp-500",
    "code": "DP-500",
    "name": "Microsoft Azure Enterprise Data Analyst Associate",
    "issuer": "microsoft",
    "level": "specialty",
    "domains": [
      "data"
    ],
    "status": "retired",
    "statusNote": "Microsoft no longer offers this exam. The retirement date is not confirmed here, because it is no longer on Microsoft's retirement page.",
    "replacedBy": [
      "dp-700"
    ],
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/retired-certification-exams",
    "description": "Covers implementing and managing enterprise-scale analytics solutions with Azure and Microsoft Fabric and Power BI. It also covers data modeling, exploration, and governance.",
    "whoIsItFor": "Senior analytics professionals and BI architects.",
    "topics": [
      "Implement and manage a data analytics environment",
      "Query and transform data",
      "Implement and manage data models",
      "Explore and visualize data"
    ],
    "prerequisites": {
      "experience": "Experience with data analytics and Power BI.",
      "certs": [
        "dp-203",
        "dp-300"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Analytics Engineer",
      "BI Architect",
      "Data Analytics Lead"
    ],
    "nextCerts": [],
    "prevCerts": [
      "dp-203",
      "dp-300"
    ]
  },
  {
    "id": "sc-401",
    "code": "SC-401",
    "name": "Microsoft Information Security Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-401",
    "description": "SC-401 covers protecting sensitive data in Microsoft 365 with Microsoft Purview: information protection, data loss prevention, retention, and insider risk. It took over from SC-400.",
    "whoIsItFor": "Information security administrators and data protection officers working with Microsoft Purview.",
    "topics": [
      {
        "name": "Implement information protection",
        "weight": "30 to 35%"
      },
      {
        "name": "Implement data loss prevention and retention",
        "weight": "30 to 35%"
      },
      {
        "name": "Manage risks, alerts, and activities",
        "weight": "30 to 35%"
      }
    ],
    "prerequisites": {
      "experience": "Familiarity with Microsoft 365 compliance and Purview solutions.",
      "certs": [
        "sc-900"
      ]
    },
    "exam": {
      "examCode": "SC-401",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Information Security Administrator",
      "Data Protection Officer",
      "Compliance Administrator",
      "Information Governance Specialist"
    ],
    "nextCerts": [
      "sc-100"
    ],
    "prevCerts": [
      "sc-900"
    ]
  },
  {
    "id": "ai-901",
    "code": "AI-901",
    "name": "Microsoft Azure AI Fundamentals",
    "issuer": "microsoft",
    "level": "foundational",
    "domains": [
      "data",
      "business"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-901",
    "description": "AI-901 is the current exam for Azure AI Fundamentals. It took over from AI-900 and gives more weight to building with Microsoft Foundry.",
    "whoIsItFor": "People who are new to AI on Azure, technical or not.",
    "topics": [
      {
        "name": "Identify AI concepts and capabilities",
        "weight": "40 to 45%"
      },
      {
        "name": "Implement AI solutions with Microsoft Foundry",
        "weight": "55 to 60%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AI-901",
      "price": "US$99",
      "pass": "700 on a 1,000 scale",
      "validity": "Does not expire"
    },
    "careerRoles": [
      "Business Analyst",
      "Junior AI Developer"
    ],
    "nextCerts": [
      "ai-103"
    ],
    "prevCerts": []
  },
  {
    "id": "ai-103",
    "code": "AI-103",
    "name": "Microsoft Azure AI Apps and Agents Developer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data",
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103",
    "description": "AI-103 took over from AI-102. It covers building generative AI apps and agents on Azure, plus vision, text and information extraction.",
    "whoIsItFor": "Developers who build AI apps and agents on Azure.",
    "topics": [
      {
        "name": "Plan and manage an Azure AI solution",
        "weight": "25 to 30%"
      },
      {
        "name": "Implement generative AI and agentic solutions",
        "weight": "30 to 35%"
      },
      {
        "name": "Implement computer vision solutions",
        "weight": "10 to 15%"
      },
      {
        "name": "Implement text analysis solutions",
        "weight": "10 to 15%"
      },
      {
        "name": "Implement information extraction solutions",
        "weight": "10 to 15%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AI-103",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "AI Engineer",
      "AI Developer"
    ],
    "nextCerts": [
      "ai-300"
    ],
    "prevCerts": [
      "ai-901"
    ]
  },
  {
    "id": "ai-200",
    "code": "AI-200",
    "name": "Microsoft Azure AI Cloud Developer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-200",
    "description": "AI-200 took over from AZ-204. It covers developing containerized and AI-backed cloud applications on Azure.",
    "whoIsItFor": "Cloud developers who build and run applications on Azure.",
    "topics": [
      {
        "name": "Develop containerized solutions",
        "weight": "20 to 25%"
      },
      {
        "name": "Develop AI solutions with data management services",
        "weight": "25 to 30%"
      },
      {
        "name": "Connect to and consume Azure services",
        "weight": "20 to 25%"
      },
      {
        "name": "Secure, monitor, and troubleshoot solutions",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AI-200",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cloud Developer",
      "Software Engineer"
    ],
    "nextCerts": [
      "ai-103"
    ],
    "prevCerts": [
      "az-900"
    ]
  },
  {
    "id": "ai-300",
    "code": "AI-300",
    "name": "Microsoft Machine Learning Operations Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data",
      "devops"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-300",
    "description": "AI-300 took over from DP-100. It covers running machine learning and generative AI systems in production.",
    "whoIsItFor": "Machine learning engineers and data scientists who run models in production.",
    "topics": [
      {
        "name": "Design and implement MLOps infrastructure",
        "weight": "15 to 20%"
      },
      {
        "name": "Implement the machine learning life cycle",
        "weight": "25 to 30%"
      },
      {
        "name": "Design and implement GenAIOps infrastructure",
        "weight": "20 to 25%"
      },
      {
        "name": "Implement generative AI quality assurance and observability",
        "weight": "10 to 15%"
      },
      {
        "name": "Optimize generative AI systems",
        "weight": "10 to 15%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AI-300",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "MLOps Engineer",
      "Machine Learning Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ai-901"
    ]
  },
  {
    "id": "sc-500",
    "code": "SC-500",
    "name": "Microsoft Cloud and AI Security Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/sc-500",
    "description": "SC-500 took over from AZ-500. It covers securing Azure identity, storage, databases, networking and compute, and AI workloads.",
    "whoIsItFor": "Cloud security engineers who work on Azure.",
    "topics": [
      {
        "name": "Manage identity, access, and governance",
        "weight": "20 to 25%"
      },
      {
        "name": "Secure storage, databases, and networking",
        "weight": "25 to 30%"
      },
      {
        "name": "Secure compute",
        "weight": "20 to 25%"
      },
      {
        "name": "Manage and monitor security posture",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "SC-500",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Cloud Security Engineer",
      "Security Engineer"
    ],
    "nextCerts": [
      "sc-100"
    ],
    "prevCerts": [
      "sc-900",
      "az-104"
    ]
  },
  {
    "id": "az-802",
    "code": "AZ-802",
    "name": "Microsoft Windows Server Administrator Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "infrastructure",
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-802",
    "description": "AZ-802 is the single exam that took over from AZ-800 and AZ-801. It covers Windows Server on-premises, in hybrid setups and in Azure.",
    "whoIsItFor": "Windows Server administrators.",
    "topics": [
      {
        "name": "Deploy and manage Active Directory Domain Services",
        "weight": "20 to 25%"
      },
      {
        "name": "Manage Windows Servers in a hybrid environment",
        "weight": "10 to 15%"
      },
      {
        "name": "Manage virtual machines",
        "weight": "10 to 15%"
      },
      {
        "name": "Implement and manage networking",
        "weight": "10 to 15%"
      },
      {
        "name": "Manage storage and file services",
        "weight": "15 to 20%"
      },
      {
        "name": "Secure Windows Server",
        "weight": "10 to 15%"
      },
      {
        "name": "Monitor and troubleshoot Windows Server",
        "weight": "15 to 20%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AZ-802",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Windows Server Administrator",
      "Systems Administrator"
    ],
    "nextCerts": [],
    "prevCerts": [
      "az-104"
    ]
  },
  {
    "id": "dp-700",
    "code": "DP-700",
    "name": "Microsoft Fabric Data Engineer Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "data"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700",
    "description": "DP-700 covers data engineering on Microsoft Fabric. It is the current route for people who were looking at DP-203.",
    "whoIsItFor": "Data engineers who work with Microsoft Fabric.",
    "topics": [
      {
        "name": "Implement and manage an analytics solution",
        "weight": "30 to 35%"
      },
      {
        "name": "Ingest and transform data",
        "weight": "30 to 35%"
      },
      {
        "name": "Monitor and optimize an analytics solution",
        "weight": "30 to 35%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "DP-700",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Data Engineer",
      "Analytics Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "dp-900"
    ]
  },
  {
    "id": "ab-410",
    "code": "AB-410",
    "name": "Microsoft Intelligent Applications Builder Associate",
    "issuer": "microsoft",
    "level": "associate",
    "domains": [
      "business",
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-410",
    "description": "AB-410 took over from PL-200. It covers building apps, automations and agents on Microsoft Power Platform.",
    "whoIsItFor": "Functional consultants and makers on Power Platform.",
    "topics": [
      {
        "name": "Configure the foundation",
        "weight": "25 to 30%"
      },
      {
        "name": "Create intelligent apps",
        "weight": "25 to 30%"
      },
      {
        "name": "Implement business logic and automation",
        "weight": "40 to 45%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AB-410",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Functional Consultant",
      "Power Platform Maker"
    ],
    "nextCerts": [
      "ab-100"
    ],
    "prevCerts": [
      "pl-900"
    ]
  },
  {
    "id": "ab-100",
    "code": "AB-100",
    "name": "Microsoft Agentic AI Business Solutions Architect Expert",
    "issuer": "microsoft",
    "level": "expert",
    "domains": [
      "architect",
      "business"
    ],
    "status": "current",
    "statusNote": "Microsoft updates the English exam on 11 January 2027.",
    "checked": "2026-12",
    "officialUrl": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ab-100",
    "description": "AB-100 covers planning, designing and deploying AI-based business solutions on Microsoft platforms. Microsoft points PL-600 candidates to it.",
    "whoIsItFor": "Solution architects who lead AI projects on Microsoft business platforms.",
    "topics": [
      {
        "name": "Plan AI-powered business solutions",
        "weight": "35 to 40%"
      },
      {
        "name": "Design AI-powered business solutions",
        "weight": "30 to 35%"
      },
      {
        "name": "Deploy AI-powered business solutions",
        "weight": "20 to 25%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AB-100",
      "price": "US$165",
      "pass": "700 on a 1,000 scale",
      "validity": "1 year, renewed free online"
    },
    "careerRoles": [
      "Solution Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "ab-410"
    ]
  },
  {
    "id": "clf-c02",
    "code": "CLF-C02",
    "name": "AWS Certified Cloud Practitioner",
    "issuer": "aws",
    "level": "foundational",
    "domains": [
      "business",
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers the basics of AWS Cloud concepts, services, security, architecture, pricing, and support. It is the entry point to all AWS certifications.",
    "whoIsItFor": "Anyone seeking foundational AWS Cloud knowledge across technical and non-technical roles.",
    "topics": [
      {
        "name": "Cloud concepts",
        "weight": "24%"
      },
      {
        "name": "Security and compliance",
        "weight": "30%"
      },
      {
        "name": "Cloud technology and services",
        "weight": "34%"
      },
      {
        "name": "Billing, pricing, and support",
        "weight": "12%"
      }
    ],
    "prerequisites": {
      "experience": "No prior experience required; up to 6 months AWS exposure recommended.",
      "certs": []
    },
    "exam": {
      "examCode": "CLF-C02",
      "questions": "65",
      "duration": "90 minutes",
      "pass": "700 on a 100 to 1,000 scale",
      "price": "US$100",
      "validity": "3 years"
    },
    "careerRoles": [
      "Cloud Sales",
      "Project Manager",
      "IT Support"
    ],
    "nextCerts": [
      "saa-c03",
      "dva-c03",
      "soa-c03",
      "aif-c01"
    ],
    "prevCerts": []
  },
  {
    "id": "aif-c01",
    "code": "AIF-C01",
    "name": "AWS Certified AI Practitioner",
    "issuer": "aws",
    "level": "foundational",
    "domains": [
      "data",
      "business"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers AI, machine learning, and generative AI concepts and AWS AI services. It also covers responsible AI, prompt engineering basics, and use cases.",
    "whoIsItFor": "Individuals building AI literacy and exploring AWS AI services.",
    "topics": [
      {
        "name": "Fundamentals of AI and ML",
        "weight": "20%"
      },
      {
        "name": "Fundamentals of generative AI",
        "weight": "24%"
      },
      {
        "name": "Applications of foundation models",
        "weight": "28%"
      },
      {
        "name": "Guidelines for responsible AI",
        "weight": "14%"
      },
      {
        "name": "Security, compliance, and governance for AI solutions",
        "weight": "14%"
      }
    ],
    "prerequisites": {
      "experience": "No prior experience required; basic AWS familiarity helpful.",
      "certs": []
    },
    "exam": {
      "examCode": "AIF-C01",
      "questions": "65",
      "duration": "90 minutes",
      "pass": "700 on a 100 to 1,000 scale",
      "price": "US$100",
      "validity": "3 years"
    },
    "careerRoles": [
      "AI Enthusiast",
      "Business Analyst",
      "Product Manager"
    ],
    "nextCerts": [
      "mla-c01",
      "aip-c01"
    ],
    "prevCerts": []
  },
  {
    "id": "saa-c03",
    "code": "SAA-C03",
    "name": "AWS Certified Solutions Architect - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "architect",
      "infrastructure"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Shows you can design secure, resilient, high-performing, and cost-optimized architectures on AWS. It also covers a broad range of AWS services and design principles.",
    "whoIsItFor": "Solutions architects and engineers designing AWS solutions.",
    "topics": [
      {
        "name": "Design secure architectures",
        "weight": "30%"
      },
      {
        "name": "Design resilient architectures",
        "weight": "26%"
      },
      {
        "name": "Design high-performing architectures",
        "weight": "24%"
      },
      {
        "name": "Design cost-optimized architectures",
        "weight": "20%"
      }
    ],
    "prerequisites": {
      "experience": "1 year of hands-on AWS experience recommended.",
      "certs": [
        "clf-c02"
      ]
    },
    "exam": {
      "examCode": "SAA-C03",
      "questions": "65",
      "duration": "130 minutes",
      "pass": "720 on a 100 to 1,000 scale",
      "price": "US$150",
      "validity": "3 years"
    },
    "careerRoles": [
      "Solutions Architect",
      "Cloud Engineer",
      "Infrastructure Architect"
    ],
    "nextCerts": [
      "sap-c03",
      "ans-c01",
      "scs-c03"
    ],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "dva-c02",
    "code": "DVA-C02",
    "name": "AWS Certified Developer - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "developer"
    ],
    "status": "retired",
    "statusDate": "30 Nov 2026",
    "statusNote": "Retired on 30 November 2026.",
    "replacedBy": [
      "dva-c03"
    ],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers developing, deploying, and debugging cloud-based applications using AWS. It also covers core services, security, deployment, and troubleshooting.",
    "whoIsItFor": "Developers building and maintaining AWS applications.",
    "topics": [
      "Development with AWS services",
      "Security",
      "Deployment",
      "Troubleshooting and optimization"
    ],
    "prerequisites": {
      "experience": "1+ year developing on AWS, proficiency in one language.",
      "certs": [
        "clf-c02"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Developer",
      "Software Engineer",
      "Backend Developer"
    ],
    "nextCerts": [
      "dop-c02"
    ],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "soa-c02",
    "code": "SOA-C02",
    "name": "AWS Certified SysOps Administrator - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "admin",
      "devops"
    ],
    "status": "retired",
    "statusDate": "29 Sep 2025",
    "statusNote": "Retired on 29 September 2025.",
    "replacedBy": [
      "soa-c03"
    ],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers deploying, managing, and operating workloads on AWS. It also covers monitoring, reliability, deployment, security, networking, and automation.",
    "whoIsItFor": "Systems administrators and operations engineers on AWS.",
    "topics": [
      "Monitoring, logging, remediation",
      "Reliability and business continuity",
      "Deployment, provisioning, automation",
      "Security and compliance",
      "Networking and content delivery",
      "Cost and performance optimization"
    ],
    "prerequisites": {
      "experience": "1+ year operating AWS workloads.",
      "certs": [
        "clf-c02"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SysOps Administrator",
      "Cloud Operations Engineer",
      "DevOps Engineer"
    ],
    "nextCerts": [
      "dop-c02"
    ],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "dea-c01",
    "code": "DEA-C01",
    "name": "AWS Certified Data Engineer - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "data"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers implementing data pipelines and monitoring, troubleshooting, and optimizing cost and performance. It also covers ingestion, transformation, storage, and governance.",
    "whoIsItFor": "Data engineers building pipelines on AWS.",
    "topics": [
      {
        "name": "Data ingestion and transformation",
        "weight": "34%"
      },
      {
        "name": "Data store management",
        "weight": "26%"
      },
      {
        "name": "Data operations and support",
        "weight": "22%"
      },
      {
        "name": "Data security and governance",
        "weight": "18%"
      }
    ],
    "prerequisites": {
      "experience": "2-3 years data engineering, 1-2 years AWS experience.",
      "certs": [
        "clf-c02"
      ]
    },
    "exam": {
      "examCode": "DEA-C01",
      "questions": "65",
      "duration": "130 minutes",
      "pass": "720 on a 100 to 1,000 scale",
      "price": "US$150",
      "validity": "3 years"
    },
    "careerRoles": [
      "Data Engineer",
      "Analytics Engineer",
      "ETL Developer"
    ],
    "nextCerts": [
      "mla-c01"
    ],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "mla-c01",
    "code": "MLA-C02",
    "name": "AWS Certified Machine Learning Engineer - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "data",
      "developer"
    ],
    "status": "current",
    "statusNote": "MLA-C02 is in beta until general release on 14 January 2027. The beta costs US$75 and has 85 questions in 170 minutes. The English MLA-C01 exam closed on 28 September 2026. Question count, time and topics shown here are for MLA-C02.",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers preparing data, building models, and deploying and running machine learning on AWS. The current exam code is MLA-C02.",
    "whoIsItFor": "ML engineers operationalizing models on AWS.",
    "topics": [
      {
        "name": "Data preparation for ML and AI",
        "weight": "28%"
      },
      {
        "name": "ML model and foundation model development",
        "weight": "24%"
      },
      {
        "name": "Deployment and orchestration of ML and AI workflows",
        "weight": "24%"
      },
      {
        "name": "Operating, monitoring, and securing ML and AI solutions",
        "weight": "24%"
      }
    ],
    "prerequisites": {
      "experience": "1+ year using ML on AWS.",
      "certs": [
        "aif-c01"
      ]
    },
    "exam": {
      "examCode": "MLA-C02",
      "questions": "65",
      "duration": "130 minutes",
      "pass": "720 on a 100 to 1,000 scale",
      "price": "US$150",
      "validity": "3 years"
    },
    "careerRoles": [
      "ML Engineer",
      "MLOps Engineer",
      "Applied Scientist"
    ],
    "nextCerts": [
      "aip-c01"
    ],
    "prevCerts": [
      "aif-c01"
    ]
  },
  {
    "id": "sap-c02",
    "code": "SAP-C02",
    "name": "AWS Certified Solutions Architect - Professional",
    "issuer": "aws",
    "level": "professional",
    "domains": [
      "architect",
      "infrastructure"
    ],
    "status": "retired",
    "statusDate": "16 Nov 2026",
    "statusNote": "Retired on 16 November 2026.",
    "replacedBy": [
      "sap-c03"
    ],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers designing complex, optimized solutions across the breadth of AWS. It also covers organizational complexity, migration, cost control, and continuous improvement.",
    "whoIsItFor": "Senior architects designing complex multi-account AWS solutions.",
    "topics": [
      "Design solutions for organizational complexity",
      "Design for new solutions",
      "Continuous improvement for existing solutions",
      "Accelerate workload migration and modernization"
    ],
    "prerequisites": {
      "experience": "2+ years hands-on AWS architecture experience.",
      "certs": [
        "saa-c03"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Senior Solutions Architect",
      "Principal Architect",
      "Cloud Architect Lead"
    ],
    "nextCerts": [
      "ans-c01",
      "scs-c02"
    ],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "dop-c02",
    "code": "DOP-C02",
    "name": "AWS Certified DevOps Engineer - Professional",
    "issuer": "aws",
    "level": "professional",
    "domains": [
      "devops",
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers provisioning, operating, and managing distributed systems with AWS DevOps practices. It also covers CI/CD, IaC, monitoring, and incident response.",
    "whoIsItFor": "DevOps engineers automating AWS delivery at scale.",
    "topics": [
      {
        "name": "SDLC automation",
        "weight": "22%"
      },
      {
        "name": "Configuration management and IaC",
        "weight": "17%"
      },
      {
        "name": "Resilient cloud solutions",
        "weight": "15%"
      },
      {
        "name": "Monitoring and logging",
        "weight": "15%"
      },
      {
        "name": "Incident and event response",
        "weight": "14%"
      },
      {
        "name": "Security and compliance",
        "weight": "17%"
      }
    ],
    "prerequisites": {
      "experience": "2+ years provisioning and operating AWS environments.",
      "certs": [
        "dva-c03",
        "soa-c03"
      ]
    },
    "exam": {
      "examCode": "DOP-C02",
      "questions": "75",
      "duration": "180 minutes",
      "pass": "750 on a 100 to 1,000 scale",
      "price": "US$300",
      "validity": "3 years"
    },
    "careerRoles": [
      "DevOps Engineer",
      "Site Reliability Engineer",
      "Platform Engineer"
    ],
    "nextCerts": [
      "scs-c03"
    ],
    "prevCerts": [
      "dva-c03",
      "soa-c03"
    ]
  },
  {
    "id": "ans-c01",
    "code": "ANS-C01",
    "name": "AWS Certified Advanced Networking - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "infrastructure"
    ],
    "status": "retiring",
    "statusDate": "31 Dec 2026",
    "statusNote": "AWS lists 31 December 2026 as the retirement date for this certification.",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers designing and implementing complex AWS and hybrid networking architectures. It also covers connectivity, network design, management, and security.",
    "whoIsItFor": "Network engineers designing complex AWS networking.",
    "topics": [
      {
        "name": "Network design",
        "weight": "30%"
      },
      {
        "name": "Network implementation",
        "weight": "26%"
      },
      {
        "name": "Network management and operation",
        "weight": "20%"
      },
      {
        "name": "Network security, compliance, governance",
        "weight": "24%"
      }
    ],
    "prerequisites": {
      "experience": "5 years networking, 2 years AWS networking.",
      "certs": [
        "saa-c03"
      ]
    },
    "exam": {
      "examCode": "ANS-C01",
      "questions": "65",
      "duration": "170 minutes",
      "pass": "750 on a 100 to 1,000 scale",
      "price": "US$300",
      "validity": "3 years"
    },
    "careerRoles": [
      "Network Architect",
      "Cloud Network Engineer",
      "Connectivity Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "scs-c02",
    "code": "SCS-C02",
    "name": "AWS Certified Security - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "security"
    ],
    "status": "retired",
    "statusNote": "AWS replaced SCS-C02 with SCS-C03.",
    "replacedBy": [
      "scs-c03"
    ],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers securing AWS workloads and architectures. It also covers threat detection, incident response, infrastructure security, identity, and data protection.",
    "whoIsItFor": "Security professionals securing AWS environments.",
    "topics": [
      "Threat detection and incident response",
      "Security logging and monitoring",
      "Infrastructure security",
      "Identity and access management",
      "Data protection",
      "Management and security governance"
    ],
    "prerequisites": {
      "experience": "3-5 years security, 2 years AWS security.",
      "certs": [
        "saa-c03"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Cloud Security Engineer",
      "Security Architect",
      "Security Consultant"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "mls-c01",
    "code": "MLS-C01",
    "name": "AWS Certified Machine Learning - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "data"
    ],
    "status": "retired",
    "statusDate": "31 Mar 2026",
    "statusNote": "Retired on 31 March 2026.",
    "replacedBy": [
      "mla-c01",
      "aip-c01"
    ],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers building, training, tuning, and deploying ML models on AWS. It also covers data engineering, exploratory analysis, modeling, and ML implementation and operations.",
    "whoIsItFor": "Data scientists and ML practitioners on AWS.",
    "topics": [
      "Data engineering",
      "Exploratory data analysis",
      "Modeling",
      "ML implementation and operations"
    ],
    "prerequisites": {
      "experience": "2+ years ML/deep learning on AWS.",
      "certs": [
        "aif-c01"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Machine Learning Specialist",
      "Data Scientist",
      "AI Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "aif-c01"
    ]
  },
  {
    "id": "dbs-c01",
    "code": "DBS-C01",
    "name": "AWS Certified Database - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "data"
    ],
    "status": "retired",
    "statusDate": "29 Apr 2024",
    "statusNote": "Retired on 29 April 2024.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers recommending, designing, and maintaining AWS database solutions. It also covers workload-specific design, deployment, migration, and operations.",
    "whoIsItFor": "Database professionals working with AWS database services.",
    "topics": [
      "Workload-specific database design",
      "Deployment and migration",
      "Management and operations",
      "Monitoring and troubleshooting",
      "Database security"
    ],
    "prerequisites": {
      "experience": "5 years databases, 2 years AWS experience.",
      "certs": [
        "saa-c03"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Database Engineer",
      "Data Platform Specialist",
      "DBA"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "das-c01",
    "code": "DAS-C01",
    "name": "AWS Certified Data Analytics - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "data"
    ],
    "status": "retired",
    "statusDate": "8 Apr 2024",
    "statusNote": "Retired on 8 April 2024.",
    "replacedBy": [
      "dea-c01"
    ],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers designing, building, securing, and maintaining analytics solutions on AWS. It also covers collection, storage, processing, analysis, and visualization.",
    "whoIsItFor": "Data analytics professionals building AWS analytics solutions.",
    "topics": [
      "Collection",
      "Storage and data management",
      "Processing",
      "Analysis and visualization",
      "Security"
    ],
    "prerequisites": {
      "experience": "5 years analytics, 2 years AWS experience.",
      "certs": [
        "saa-c03"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Data Analytics Specialist",
      "Analytics Architect",
      "BI Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03",
      "dea-c01"
    ]
  },
  {
    "id": "pas-c01",
    "code": "PAS-C01",
    "name": "AWS Certified SAP on AWS - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "infrastructure",
      "architect"
    ],
    "status": "retired",
    "statusDate": "29 Apr 2024",
    "statusNote": "Retired on 29 April 2024.",
    "replacedBy": [],
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "Covers designing, implementing, migrating, and operating SAP workloads on AWS. It also covers SAP architecture, migration, and operations.",
    "whoIsItFor": "Architects and engineers running SAP workloads on AWS.",
    "topics": [
      "Design of SAP workloads on AWS",
      "Implementation of SAP workloads on AWS",
      "Migration of SAP workloads to AWS",
      "Operation and maintenance of SAP on AWS"
    ],
    "prerequisites": {
      "experience": "5 years SAP, 1 year SAP on AWS.",
      "certs": [
        "saa-c03"
      ]
    },
    "exam": {},
    "careerRoles": [
      "SAP on AWS Architect",
      "Enterprise Workload Engineer",
      "Migration Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "soa-c03",
    "code": "SOA-C03",
    "name": "AWS Certified CloudOps Engineer - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "admin",
      "devops"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "SOA-C03 is the current exam for the AWS CloudOps Engineer associate, which was called SysOps Administrator. It covers running, monitoring and securing workloads on AWS.",
    "whoIsItFor": "Cloud operations engineers, SREs, and system administrators managing AWS environments.",
    "topics": [
      "Monitoring, logging, analysis, remediation, and performance optimization",
      "Reliability and business continuity",
      "Deployment, provisioning, and automation",
      "Security and compliance",
      "Networking and content delivery"
    ],
    "prerequisites": {
      "experience": "1+ year operating AWS workloads; familiarity with containers and IaC.",
      "certs": [
        "clf-c02"
      ]
    },
    "exam": {
      "examCode": "SOA-C03",
      "questions": "65",
      "duration": "130 minutes",
      "pass": "720 on a 100 to 1,000 scale",
      "price": "US$150",
      "validity": "3 years"
    },
    "careerRoles": [
      "Cloud Operations Engineer",
      "Site Reliability Engineer",
      "DevOps Engineer",
      "Platform Engineer"
    ],
    "nextCerts": [
      "dop-c02"
    ],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "dva-c03",
    "code": "DVA-C03",
    "name": "AWS Certified Developer - Associate",
    "issuer": "aws",
    "level": "associate",
    "domains": [
      "developer"
    ],
    "status": "current",
    "statusNote": "Replaced DVA-C02 on 1 December 2026.",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "DVA-C03 is the current AWS developer associate exam. It covers building, securing, deploying and troubleshooting applications on AWS.",
    "whoIsItFor": "Developers who write and run applications on AWS.",
    "topics": [
      {
        "name": "Development with AWS services",
        "weight": "30%"
      },
      {
        "name": "Security",
        "weight": "26%"
      },
      {
        "name": "Testing and deployment",
        "weight": "22%"
      },
      {
        "name": "Troubleshooting and optimization",
        "weight": "22%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "DVA-C03",
      "questions": "65",
      "duration": "130 minutes",
      "pass": "720 on a 100 to 1,000 scale",
      "price": "US$150",
      "validity": "3 years"
    },
    "careerRoles": [
      "Cloud Developer",
      "Software Engineer"
    ],
    "nextCerts": [
      "dop-c02",
      "aip-c01"
    ],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "sap-c03",
    "code": "SAP-C03",
    "name": "AWS Certified Solutions Architect - Professional",
    "issuer": "aws",
    "level": "professional",
    "domains": [
      "architect",
      "infrastructure"
    ],
    "status": "current",
    "statusNote": "Replaced SAP-C02 on 17 November 2026.",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "SAP-C03 is the current AWS professional architecture exam. It covers designing, securing, migrating and running complex systems on AWS.",
    "whoIsItFor": "Solutions architects with substantial AWS design experience.",
    "topics": [
      {
        "name": "Architecture design and implementation built for the cloud",
        "weight": "25%"
      },
      {
        "name": "Security, compliance, and governance",
        "weight": "25%"
      },
      {
        "name": "Cost-optimized architecture design",
        "weight": "15%"
      },
      {
        "name": "Resilience, migration, and business continuity",
        "weight": "15%"
      },
      {
        "name": "Operational excellence and automation",
        "weight": "20%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "SAP-C03",
      "questions": "75",
      "duration": "180 minutes",
      "pass": "750 on a 100 to 1,000 scale",
      "price": "US$300",
      "validity": "3 years"
    },
    "careerRoles": [
      "Solutions Architect",
      "Cloud Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "scs-c03",
    "code": "SCS-C03",
    "name": "AWS Certified Security - Specialty",
    "issuer": "aws",
    "level": "specialty",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/",
    "description": "SCS-C03 is the current AWS security specialty exam. It covers detection, incident response, infrastructure security, identity, data protection and governance.",
    "whoIsItFor": "Security engineers and architects who work on AWS.",
    "topics": [
      {
        "name": "Detection",
        "weight": "16%"
      },
      {
        "name": "Incident response",
        "weight": "14%"
      },
      {
        "name": "Infrastructure security",
        "weight": "18%"
      },
      {
        "name": "Identity and access management",
        "weight": "20%"
      },
      {
        "name": "Data protection",
        "weight": "18%"
      },
      {
        "name": "Security foundations and governance",
        "weight": "14%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "SCS-C03",
      "questions": "65",
      "duration": "170 minutes",
      "pass": "750 on a 100 to 1,000 scale",
      "price": "US$300",
      "validity": "3 years"
    },
    "careerRoles": [
      "Cloud Security Engineer",
      "Security Architect"
    ],
    "nextCerts": [],
    "prevCerts": [
      "saa-c03"
    ]
  },
  {
    "id": "aip-c01",
    "code": "AIP-C01",
    "name": "AWS Certified Generative AI Developer - Professional",
    "issuer": "aws",
    "level": "professional",
    "domains": [
      "data",
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/certified-generative-ai-developer-professional/",
    "description": "AIP-C01 covers building generative AI applications for production on AWS, including safety, security and cost.",
    "whoIsItFor": "Developers with two or more years of production experience and about a year of hands-on generative AI work.",
    "topics": [
      {
        "name": "Foundation model integration, data management, and compliance",
        "weight": "31%"
      },
      {
        "name": "Implementation and integration",
        "weight": "26%"
      },
      {
        "name": "AI safety, security, and governance",
        "weight": "20%"
      },
      {
        "name": "Operational efficiency and optimization for GenAI applications",
        "weight": "12%"
      },
      {
        "name": "Testing, validation, and troubleshooting",
        "weight": "11%"
      }
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AIP-C01",
      "questions": "75",
      "duration": "180 minutes",
      "pass": "750 on a 100 to 1,000 scale",
      "price": "US$300",
      "validity": "3 years"
    },
    "careerRoles": [
      "AI Engineer",
      "Generative AI Developer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "aif-c01",
      "dva-c03"
    ]
  },
  {
    "id": "aib-c01",
    "code": "AIB-C01",
    "name": "AWS Certified AI Business Strategist",
    "issuer": "aws",
    "level": "business",
    "domains": [
      "business"
    ],
    "status": "current",
    "statusNote": "In beta. The beta exam costs US$50. The standard price will be US$100.",
    "checked": "2026-12",
    "officialUrl": "https://aws.amazon.com/certification/certified-ai-business-strategist/",
    "description": "AIB-C01 is an AWS certification for people who lead AI work from the business side. It needs no coding experience.",
    "whoIsItFor": "Product and program managers, consultants, analysts, sales staff and business leaders who work with AI projects.",
    "topics": [],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "examCode": "AIB-C01",
      "questions": "85",
      "duration": "170 minutes",
      "price": "US$100",
      "validity": "3 years"
    },
    "careerRoles": [
      "Product Manager",
      "Business Analyst",
      "Consultant"
    ],
    "nextCerts": [],
    "prevCerts": [
      "clf-c02"
    ]
  },
  {
    "id": "gcp-cdl",
    "code": "CDL",
    "name": "Google Cloud Digital Leader",
    "issuer": "gcp",
    "level": "foundational",
    "domains": [
      "business"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers cloud concepts and Google Cloud products, services, and tools. It also covers digital transformation and the value of cloud technology.",
    "whoIsItFor": "Professionals seeking foundational Google Cloud knowledge.",
    "topics": [
      "Digital transformation with Google Cloud",
      "Infrastructure and application modernization",
      "Data and AI/ML innovation",
      "Trust, security, scaling, operations"
    ],
    "prerequisites": {
      "experience": "No prior experience required.",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "90 minutes",
      "price": "US$99",
      "validity": "3 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Cloud Sales",
      "Project Manager",
      "Business Decision Maker"
    ],
    "nextCerts": [
      "gcp-ace"
    ],
    "prevCerts": []
  },
  {
    "id": "gcp-ace",
    "code": "ACE",
    "name": "Google Associate Cloud Engineer",
    "issuer": "gcp",
    "level": "associate",
    "domains": [
      "admin",
      "infrastructure"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers deploying applications, monitoring operations, and managing enterprise solutions on Google Cloud. It also covers setup, deployment, and operations using the console and CLI.",
    "whoIsItFor": "Cloud engineers managing Google Cloud resources.",
    "topics": [
      "Setting up a cloud solution environment",
      "Planning and configuring a cloud solution",
      "Deploying and implementing a cloud solution",
      "Ensuring successful operation",
      "Configuring access and security"
    ],
    "prerequisites": {
      "experience": "6+ months hands-on Google Cloud experience.",
      "certs": [
        "gcp-cdl"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$125",
      "validity": "3 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Cloud Engineer",
      "Cloud Administrator",
      "DevOps Engineer"
    ],
    "nextCerts": [
      "gcp-pca",
      "gcp-pcd",
      "gcp-pcde",
      "gcp-pcne",
      "gcp-pcse"
    ],
    "prevCerts": [
      "gcp-cdl"
    ]
  },
  {
    "id": "gcp-pca",
    "code": "PCA",
    "name": "Google Professional Cloud Architect",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "architect",
      "infrastructure"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers designing, developing, and managing robust, secure, scalable Google Cloud architectures. It also covers business and technical requirements, design, and operations.",
    "whoIsItFor": "Architects designing solutions on Google Cloud.",
    "topics": [
      "Designing and planning a cloud solution architecture",
      "Managing and provisioning infrastructure",
      "Designing for security and compliance",
      "Analyzing and optimizing processes",
      "Managing implementation and reliability"
    ],
    "prerequisites": {
      "experience": "3+ years industry experience, 1+ year on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Cloud Architect",
      "Solutions Architect",
      "Enterprise Architect"
    ],
    "nextCerts": [
      "gcp-pcd",
      "gcp-pcse",
      "gcp-pcne"
    ],
    "prevCerts": [
      "gcp-ace"
    ]
  },
  {
    "id": "gcp-pcd",
    "code": "PCD",
    "name": "Google Professional Cloud Developer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers building scalable, reliable cloud-native applications on Google Cloud. It also covers application design, build, deploy, and integration with Google Cloud services.",
    "whoIsItFor": "Developers building cloud-native apps on Google Cloud.",
    "topics": [
      "Designing highly scalable applications",
      "Building and testing applications",
      "Deploying applications",
      "Integrating Google Cloud services",
      "Managing deployed applications"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Cloud Developer",
      "Software Engineer",
      "Application Engineer"
    ],
    "nextCerts": [
      "gcp-pcde"
    ],
    "prevCerts": [
      "gcp-ace"
    ]
  },
  {
    "id": "gcp-pcde",
    "code": "PCDE",
    "name": "Google Professional Cloud DevOps Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "devops"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers efficient development operations balancing reliability and delivery speed on Google Cloud. It also covers SRE practices, CI/CD, monitoring, and incident management.",
    "whoIsItFor": "DevOps and SRE engineers on Google Cloud.",
    "topics": [
      "Bootstrapping a Google Cloud organization for DevOps",
      "Building and implementing CI/CD pipelines",
      "Applying SRE practices to services",
      "Implementing observability",
      "Optimizing service performance"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "DevOps Engineer",
      "Site Reliability Engineer",
      "Platform Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-ace",
      "gcp-pcd"
    ]
  },
  {
    "id": "gcp-pcne",
    "code": "PCNE",
    "name": "Google Professional Cloud Network Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "infrastructure"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers implementing and managing network architectures in Google Cloud. It also covers VPC design, hybrid connectivity, network services, and security.",
    "whoIsItFor": "Network engineers implementing Google Cloud networking.",
    "topics": [
      "Designing and planning a network",
      "Implementing Virtual Private Cloud",
      "Configuring network services",
      "Implementing hybrid connectivity",
      "Managing network operations and security"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Network Engineer",
      "Cloud Network Architect",
      "Connectivity Specialist"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-ace"
    ]
  },
  {
    "id": "gcp-pcse",
    "code": "PCSE",
    "name": "Google Professional Cloud Security Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers designing and implementing secure infrastructure on Google Cloud. It also covers identity, access, network security, data protection, and compliance.",
    "whoIsItFor": "Security engineers securing Google Cloud environments.",
    "topics": [
      "Configuring access",
      "Securing communications and boundary protection",
      "Ensuring data protection",
      "Managing operations",
      "Supporting compliance requirements"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Cloud Security Engineer",
      "Security Architect",
      "Security Consultant"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-ace"
    ]
  },
  {
    "id": "gcp-pcdbe",
    "code": "PCDBE",
    "name": "Google Professional Cloud Database Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "data"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers designing, managing, and troubleshooting Google Cloud databases. It also covers migrations, scalable solutions, and database operations.",
    "whoIsItFor": "Database engineers managing Google Cloud database solutions.",
    "topics": [
      "Designing scalable and highly available solutions",
      "Managing a solution for migration",
      "Deploying scalable and highly available databases",
      "Managing mission-critical databases"
    ],
    "prerequisites": {
      "experience": "Database management and Google Cloud experience.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Database Engineer",
      "Data Platform Engineer",
      "DBA"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-ace"
    ]
  },
  {
    "id": "gcp-pde",
    "code": "PDE",
    "name": "Google Professional Data Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "data"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers designing and building data processing systems and operationalizing ML models on Google Cloud. It also covers data ingestion, storage, processing, and analysis.",
    "whoIsItFor": "Data engineers building data systems on Google Cloud.",
    "topics": [
      "Designing data processing systems",
      "Ingesting and processing data",
      "Storing the data",
      "Preparing and using data for analysis",
      "Maintaining and automating workloads"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Data Engineer",
      "Analytics Engineer",
      "ML Engineer"
    ],
    "nextCerts": [
      "gcp-pmle"
    ],
    "prevCerts": [
      "gcp-ace"
    ]
  },
  {
    "id": "gcp-pmle",
    "code": "PMLE",
    "name": "Google Professional Machine Learning Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "data",
      "developer"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers designing, building, and productionizing ML models to solve business challenges on Google Cloud. It also covers ML problem framing, development, and MLOps.",
    "whoIsItFor": "ML engineers building and operationalizing models on Google Cloud.",
    "topics": [
      "Architecting low-code ML solutions",
      "Collaborating to manage data and models",
      "Scaling prototypes into ML models",
      "Serving and scaling models",
      "Automating and orchestrating ML pipelines",
      "Monitoring ML solutions"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year designing ML on Google Cloud.",
      "certs": [
        "gcp-ace"
      ]
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Machine Learning Engineer",
      "MLOps Engineer",
      "AI Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-ace",
      "gcp-pde"
    ]
  },
  {
    "id": "gcp-pgwa",
    "code": "PGWA",
    "name": "Google Professional Google Workspace Administrator",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "admin"
    ],
    "status": "retired",
    "statusNote": "Google replaced this with the Associate Google Workspace Administrator certification.",
    "replacedBy": [
      "gcp-agwa"
    ],
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers transforming business objectives into tangible Google Workspace configurations and policies. It also covers provisioning, security, and operations.",
    "whoIsItFor": "Administrators managing Google Workspace deployments.",
    "topics": [
      "Planning and implementation",
      "Object and resource management",
      "Access management",
      "Data and endpoint security",
      "Support, monitoring, troubleshooting"
    ],
    "prerequisites": {
      "experience": "3+ years industry, 1+ year administering Google Workspace.",
      "certs": [
        "gcp-cdl"
      ]
    },
    "exam": {},
    "careerRoles": [
      "Workspace Administrator",
      "Collaboration Engineer",
      "IT Administrator"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-cdl"
    ]
  },
  {
    "id": "gcp-gail",
    "code": "GAIL",
    "name": "Google Cloud Generative AI Leader",
    "issuer": "gcp",
    "level": "foundational",
    "domains": [
      "business"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "A foundational Google Cloud certification on what generative AI can do for an organization. It is not a coding exam.",
    "whoIsItFor": "Managers and business staff who plan or support generative AI work.",
    "topics": [],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "90 minutes",
      "price": "US$99",
      "validity": "3 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Product Manager",
      "Business Analyst"
    ],
    "nextCerts": [
      "gcp-ace"
    ],
    "prevCerts": []
  },
  {
    "id": "gcp-agwa",
    "code": "AGWA",
    "name": "Google Associate Google Workspace Administrator",
    "issuer": "gcp",
    "level": "associate",
    "domains": [
      "admin"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification/associate-google-workspace-administrator",
    "description": "Covers running a Google Workspace organization. It replaced the professional-level Workspace certification.",
    "whoIsItFor": "Workspace administrators with about six months of super admin experience.",
    "topics": [],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$125",
      "validity": "3 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Workspace Administrator",
      "IT Administrator"
    ],
    "nextCerts": [],
    "prevCerts": []
  },
  {
    "id": "gcp-adp",
    "code": "ADP",
    "name": "Google Associate Data Practitioner",
    "issuer": "gcp",
    "level": "associate",
    "domains": [
      "data"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "An associate certification for working with data on Google Cloud, below the Professional Data Engineer.",
    "whoIsItFor": "Junior data analysts and engineers on Google Cloud.",
    "topics": [],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$125",
      "validity": "3 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "Data Analyst",
      "Junior Data Engineer"
    ],
    "nextCerts": [
      "gcp-pde"
    ],
    "prevCerts": []
  },
  {
    "id": "gcp-paa",
    "code": "PAA",
    "name": "Google Professional Agentic Architect",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "architect",
      "developer",
      "data"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification/agentic-architect",
    "description": "Covers building, deploying, securing and governing AI agents on Google Cloud. It has a multiple-choice exam followed by hands-on labs.",
    "whoIsItFor": "Cloud builders with three or more years of experience, including a year of building agents on Google Cloud.",
    "topics": [
      "Build agents with low-code tools",
      "Use coding agents for application development",
      "Develop custom agents",
      "Evaluate and deploy agentic workflows",
      "Secure and govern agentic workflows"
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "1 year",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "AI Architect",
      "AI Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-pca"
    ]
  },
  {
    "id": "gcp-psoe",
    "code": "PSOE",
    "name": "Google Professional Security Operations Engineer",
    "issuer": "gcp",
    "level": "professional",
    "domains": [
      "security"
    ],
    "status": "current",
    "checked": "2026-12",
    "officialUrl": "https://cloud.google.com/learn/certification",
    "description": "Covers running security operations on Google Cloud, from data management to detection and response.",
    "whoIsItFor": "SOC engineers and detection engineers who use Google Security Operations.",
    "topics": [
      "Platform operations",
      "Data management",
      "Threat hunting",
      "Detection engineering",
      "Incident response",
      "Observability"
    ],
    "prerequisites": {
      "experience": "See the provider page for recommended experience.",
      "certs": []
    },
    "exam": {
      "questions": "50 to 60",
      "duration": "2 hours",
      "price": "US$200",
      "validity": "2 years",
      "pass": "Google does not publish a pass mark"
    },
    "careerRoles": [
      "SOC Engineer",
      "Detection Engineer"
    ],
    "nextCerts": [],
    "prevCerts": [
      "gcp-ace"
    ]
  }
];
if (typeof module !== 'undefined') module.exports = { CERTS: CERTS };
