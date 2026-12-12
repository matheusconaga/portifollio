
export interface Experience {
  title: string;
  subtitle?: string;
  category: "experiences" | "formation" | "certifications";
  description: string;
  season: string;
  enterprise: string;
  freelancer: boolean;
}

interface ExperiencesByLanguage {
  pt: Experience[];
  en: Experience[];
}

export const experiences: ExperiencesByLanguage = {
  pt: [
    // EXPERIÊNCIAS

    {
      title: "Desenvolvedor de Software | Full Stack",
      category: "experiences",
      description:
        "Desenvolvi e mantive aplicações web, mobile e APIs em produção com React, TypeScript, React Native, Python/FastAPI e Node.js. Atuei em módulos corporativos e sistemas financeiros com dashboards, integrações REST, PostgreSQL e JWT, além de contribuir com funcionalidades de IA. Também implementei automações com n8n e serviços de IA, reduzindo aproximadamente 30% do tempo gasto em tarefas repetitivas, e apoiei processos de CI/CD com GitHub Actions e Jenkins.",
      season: "Ago 2024 - Ago 2026",
      enterprise: "RGM Tecnologia Inteligência e Processos",
      freelancer: false,
    },

    {
      title: "Desenvolvedor Full Stack",
      category: "experiences",
      description:
        "Desenvolvi um sistema web de gestão patrimonial com React, TypeScript e Firebase, incluindo cadastro de ativos, dashboards, identificação por QR Code e importação e exportação de dados. A solução substituiu controles manuais e contribuiu para reduzir aproximadamente 40% do retrabalho operacional.",
      season: "Out 2025 - Dez 2025",
      enterprise: "Centro Espírita Caridade e Fé",
      freelancer: true,
    },

    {
      title: "Desenvolvedor Mobile",
      category: "experiences",
      description:
        "Desenvolvi um aplicativo de apoio aos estudos para o ENEM utilizando Flutter e Dart, com funcionalidades para acesso a videoaulas, resumos e questões de provas anteriores.",
      season: "Mar 2023 - Ago 2024",
      enterprise: "IFPI - Instituto Federal do Piauí",
      freelancer: true,
    },

    // FORMAÇÃO

    {
      title: "Curso Superior de Tecnologia",
      subtitle: "Análise e Desenvolvimento de Sistemas",
      category: "formation",
      description:
        "Formação em desenvolvimento de software, programação web e mobile, engenharia de software, bancos de dados e arquitetura de aplicações.",
      season: "Mar 2022 - Fev 2025",
      enterprise: "IFPI - Instituto Federal do Piauí",
      freelancer: false,
    },

    {
      title: "Curso Técnico",
      subtitle: "Administração",
      category: "formation",
      description:
        "Formação em gestão, finanças, marketing, recursos humanos, logística e processos administrativos.",
      season: "Mar 2018 - Abr 2021",
      enterprise: "IFMA - Instituto Federal do Maranhão",
      freelancer: false,
    },

    // CERTIFICAÇÕES

    {
      title: "AI Fluency: Framework & Foundations",
      category: "certifications",
      description:
        "Fundamentos de fluência em IA, uso responsável e aplicação prática de modelos.",
      season: "2026",
      enterprise: "Anthropic",
      freelancer: false,
    },

    {
      title: "Databricks Fundamentals Accreditation",
      category: "certifications",
      description:
        "Fundamentos de dados, analytics, IA e arquitetura Lakehouse na plataforma Databricks.",
      season: "2026",
      enterprise: "Databricks",
      freelancer: false,
    },

    {
      title: "Introdução à IA Generativa e LLMs",
      category: "certifications",
      description:
        "Fundamentos de IA generativa, modelos de linguagem e aplicações de LLMs.",
      season: "2026",
      enterprise: "Google Cloud",
      freelancer: false,
    },

    {
      title: "Automação com n8n e Agentes de IA",
      category: "certifications",
      description:
        "Criação de workflows, integração de APIs e automação de processos com n8n e IA.",
      season: "2026",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "Formação em Inteligência Artificial",
      category: "certifications",
      description:
        "Fundamentos de IA, machine learning e modelos generativos.",
      season: "2026",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "User Experience (UX)",
      category: "certifications",
      description:
        "Fundamentos de usabilidade, experiência do usuário e design de interfaces.",
      season: "2025",
      enterprise: "FIAP",
      freelancer: false,
    },

    {
      title: "JavaScript e TypeScript",
      category: "certifications",
      description:
        "Desenvolvimento com JavaScript e TypeScript, tipagem, APIs e programação assíncrona.",
      season: "2025",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "React Native",
      category: "certifications",
      description:
        "Desenvolvimento mobile multiplataforma, componentes, navegação e integração com APIs.",
      season: "2024",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "Flutter",
      category: "certifications",
      description:
        "Desenvolvimento de aplicações mobile com Flutter e Dart.",
      season: "2024",
      enterprise: "Udemy",
      freelancer: false,
    },
  ],

  en: [
    // EXPERIENCE

    {
      title: "Software Developer | Full Stack",
      category: "experiences",
      description:
        "Developed and maintained production web and mobile applications and APIs using React, TypeScript, React Native, Python/FastAPI, and Node.js. Worked on corporate modules and financial systems with dashboards, REST integrations, PostgreSQL, and JWT, while contributing to AI features. Also implemented n8n and AI-powered automations, reducing repetitive task time by approximately 30%, and supported CI/CD processes with GitHub Actions and Jenkins.",
      season: "Aug 2024 - Aug 2026",
      enterprise: "RGM Tecnologia Inteligência e Processos",
      freelancer: false,
    },

    {
      title: "Full Stack Developer",
      category: "experiences",
      description:
        "Developed a web-based asset management system using React, TypeScript, and Firebase, featuring asset registration, dashboards, QR Code identification, and data import and export. The solution replaced manual processes and contributed to an approximately 40% reduction in operational rework.",
      season: "Oct 2025 - Dec 2025",
      enterprise: "Centro Espírita Caridade e Fé",
      freelancer: true,
    },

    {
      title: "Mobile Developer",
      category: "experiences",
      description:
        "Developed a mobile application to support ENEM exam preparation using Flutter and Dart, with features for accessing video lessons, study summaries, and previous exam questions.",
      season: "Mar 2023 - Aug 2024",
      enterprise: "IFPI - Federal Institute of Piauí",
      freelancer: true,
    },

    // EDUCATION

    {
      title: "Higher Education Technology Degree",
      subtitle: "Systems Analysis and Development",
      category: "formation",
      description:
        "Academic background in software development, web and mobile programming, software engineering, databases, and application architecture.",
      season: "Mar 2022 - Feb 2025",
      enterprise: "IFPI - Federal Institute of Piauí",
      freelancer: false,
    },

    {
      title: "Technical Course",
      subtitle: "Business Administration",
      category: "formation",
      description:
        "Training in management, finance, marketing, human resources, logistics, and administrative processes.",
      season: "Mar 2018 - Apr 2021",
      enterprise: "IFMA - Federal Institute of Maranhão",
      freelancer: false,
    },

    // CERTIFICATIONS

    {
      title: "AI Fluency: Framework & Foundations",
      category: "certifications",
      description:
        "AI fluency fundamentals, responsible use, and practical model applications.",
      season: "2026",
      enterprise: "Anthropic",
      freelancer: false,
    },

    {
      title: "Databricks Fundamentals Accreditation",
      category: "certifications",
      description:
        "Fundamentals of data, analytics, AI, and Lakehouse architecture on Databricks.",
      season: "2026",
      enterprise: "Databricks",
      freelancer: false,
    },

    {
      title: "Introduction to Generative AI and LLMs",
      category: "certifications",
      description:
        "Generative AI fundamentals, language models, and LLM applications.",
      season: "2026",
      enterprise: "Google Cloud",
      freelancer: false,
    },

    {
      title: "Automation with n8n and AI Agents",
      category: "certifications",
      description:
        "Workflow creation, API integrations, and process automation with n8n and AI.",
      season: "2026",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "Artificial Intelligence Training",
      category: "certifications",
      description:
        "AI fundamentals, machine learning, and generative models.",
      season: "2026",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "User Experience (UX)",
      category: "certifications",
      description:
        "Fundamentals of usability, user experience, and interface design.",
      season: "2025",
      enterprise: "FIAP",
      freelancer: false,
    },

    {
      title: "JavaScript and TypeScript",
      category: "certifications",
      description:
        "JavaScript and TypeScript development, typing, APIs, and asynchronous programming.",
      season: "2025",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "React Native",
      category: "certifications",
      description:
        "Cross-platform mobile development, components, navigation, and API integration.",
      season: "2024",
      enterprise: "Udemy",
      freelancer: false,
    },

    {
      title: "Flutter",
      category: "certifications",
      description:
        "Mobile application development using Flutter and Dart.",
      season: "2024",
      enterprise: "Udemy",
      freelancer: false,
    },
  ],
};
