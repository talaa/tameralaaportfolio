// Knowledge base for Tamer Alaa's AI Chatbot
// This contains information about Tamer's experience, book, and posts

export const knowledgeBase = {
  personal: {
    name: "Tamer Alaa",
    title: "Agentic AI Book Author & Transformation Leader | Director, Technical Pre-Sales",
    company: "Nokia",
    location: "Cairo, Egypt",
    experience: "25+ years in the tech industry",
    specialties: [
      "Project and Team Management",
      "Telecommunications",
      "6G Program Management",
      "AI/ML Integration",
      "LLM & Agentic AI",
      "Digital Transformation",
      "Telecom RFP/RFQ Processes",
    ],
  },

  book: {
    title: "The Rise of AI Agents: Transforming Work and Society",
    description: "A comprehensive book exploring how AI agents are revolutionizing the way we work and interact with technology. The book covers the transformative potential of agentic AI across various industries and society as a whole.",
    keyTopics: [
      "AI Agents in the workplace",
      "Transformation of professional services",
      "Impact on CISO and CTO roles",
      "Future of work with AI",
      "Ethical considerations of AI agents",
      "Practical implementation strategies",
    ],
    purchaseLink: "Available on major book platforms",
  },

  posts: [
    {
      title: "AI Transformation in IT Management: CISO and CTO Roles",
      summary: "Discusses how AI is transforming IT management roles, particularly CISO and CTO positions. Explores the impact of agentic AI on security operations and technology leadership.",
      keyPoints: [
        "AI agents are reshaping IT management responsibilities",
        "CISOs need to adapt to AI-driven security tools",
        "CTOs must lead AI transformation initiatives",
        "New skills required for AI-native organizations",
      ],
    },
    {
      title: "Agentic AI in Telecom: A Game Changer",
      summary: "Explores how agentic AI is revolutionizing the telecommunications industry, from network operations to customer service.",
      keyPoints: [
        "AI agents for network optimization",
        "Automated customer service transformation",
        "Predictive maintenance use cases",
        "Revenue growth opportunities",
      ],
    },
    {
      title: "6G: The Future of Radio Protocols",
      summary: "Insights into upcoming 6G technology and its impact on radio protocols and network architecture.",
      keyPoints: [
        "6G will enable new use cases beyond 5G",
        "AI-native network architecture",
        "Enhanced spectrum efficiency",
        "Integration with satellite networks",
      ],
    },
    {
      title: "Nokia's Strategic Direction: Smart Glasses as UE, Agentic AI as OS",
      summary: "Analysis of Nokia's strategic vision combining smart glasses with agentic AI as the operating system.",
      keyPoints: [
        "Smart glasses as user equipment",
        "Agentic AI as the operating paradigm",
        "NVIDIA partnership for AI edge computing",
        "Open RAN alignment",
      ],
    },
    {
      title: "Telco's AI Token Shift: Avoid Negative Margin",
      summary: "Discussion on how telecommunications companies can leverage AI tokens while avoiding negative margins.",
      keyPoints: [
        "AI token economics in telecom",
        "Margin optimization strategies",
        "Value creation through AI services",
        "Competitive positioning",
      ],
    },
    {
      title: "AI in 2026: Acceleration, Correction, and the Beginning of Real Value",
      summary: "Predictions and analysis of AI trends for 2026, including acceleration of adoption, market corrections, and emergence of real business value.",
      keyPoints: [
        "AI acceleration across industries",
        "Market correction expectations",
        "Real value creation opportunities",
        "Enterprise AI maturity",
      ],
    },
  ],

  expertise: {
    agenticAI: {
      description: "Pioneered the adoption of Agentic AI frameworks in enterprise settings",
      implementations: [
        "VLLM-powered object recognition for real-time visual intelligence",
        "Agentic RAG for dynamic and context-aware document understanding",
        "Text-to-SQL RAG systems for natural language database querying",
        "Multi-agent frameworks for autonomous collaboration",
      ],
    },
    telecom: {
      description: "25 years of telecommunications experience across MEA region",
      highlights: [
        "6G Program PMO at Nokia Bell Labs",
        "5G deployment leadership across MEA",
        "Cloud RAN solution architecture",
        "Multi-million dollar deal closures",
      ],
    },
    transformation: {
      description: "Digital transformation leader driving innovation across organizations",
      achievements: [
        "Agile transformation at Nokia",
        "AI-native digital transformation",
        "Data governance initiatives",
        "Process automation programs",
      ],
    },
  },

  achievements: {
    deals: [
      "SRAN Expansion for Mobinil (Egypt)",
      "2G Expansion for Telenor (Pakistan)",
      "2G swap for Vodacom (South Africa)",
      "Exceeded order intake targets by 20%",
    ],
    projects: [
      "Driving Behavior Analytics project with Dubai Police - Dubai Future Accelerator Program",
      "UN Women initiative - Generative AI Training delivery",
    ],
  },

  education: [
    {
      degree: "Master of Business Administration (MBA)",
      period: "Expected 2030",
    },
    {
      degree: "Bachelor of Science in Electrical/Electronics Engineering",
      period: "Sep 1995 - Aug 2000",
    },
    {
      institution: "Manchester Business School",
    },
  ],

  certifications: [
    "Project Management Professional (PMP)",
    "Deep Learning by Andrew NG (Coursera)",
    "Blockchain for Business (Linux Foundation)",
    "IBM Blockchain Foundation Developer",
    "NOKIA 5G Certified E2E",
    "Microsoft Azure Fundamentals",
    "Microsoft Azure AI Fundamentals",
    "AWS Partner: Cloud Economics Accreditation",
    "Microsoft Power Platform Fundamentals",
    "End-to-End Machine Learning with TensorFlow on GCP",
  ],
};

// Function to get context for AI chatbot
export function getKnowledgeContext(): string {
  const kb = knowledgeBase;
  return `
ABOUT TAMER ALAA:
${kb.personal.name} is a ${kb.personal.title} at ${kb.personal.company}, based in ${kb.personal.location}. With ${kb.personal.experience}, Tamer specializes in: ${kb.personal.specialties.join(", ")}.

BOOK:
Tamer authored "${kb.book.title}" - ${kb.book.description} Key topics include: ${kb.book.keyTopics.join(", ")}.

EXPERTISE:
- Agentic AI: ${kb.expertise.agenticAI.description}. Implementations include: ${kb.expertise.agenticAI.implementations.join("; ")}.
- Telecommunications: ${kb.expertise.telecom.description}. Highlights: ${kb.expertise.telecom.highlights.join("; ")}.
- Digital Transformation: ${kb.expertise.transformation.description}. Achievements: ${kb.expertise.transformation.achievements.join("; ")}.

KEY ACHIEVEMENTS:
- Major deals: ${kb.achievements.deals.join("; ")}.
- Notable projects: ${kb.achievements.projects.join("; ")}.

LINKEDIN POSTS AND ARTICLES:
${kb.posts.map(p => `"${p.title}": ${p.summary} Key points: ${p.keyPoints.join("; ")}.`).join("\n\n")}

EDUCATION:
${kb.education.map(e => `${e.degree || e.institution}${e.period ? ` (${e.period})` : ""}`).join("; ")}.

CERTIFICATIONS:
${kb.certifications.join(", ")}.
`;
}
