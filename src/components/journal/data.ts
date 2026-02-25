// data/articlesData.ts
export interface Article {
    type: string;                    // e.g. "Research article"
    openAccess?: boolean;            // true → show green badge
    title: string;
    authors: string;
    date: string;                    // e.g. "June 2026" or "August 2023"
    pdfAvailable?: boolean;
    abstractOnly?: boolean;          // true → show "Abstract only" instead of PDF
    doi?: string;                    // optional for real links
  }
  
  export const latestPublished: Article[] = [
    {
      type: "Research article",
      openAccess: true,
      title: "The impact of enterprise and public social media use on guanxi formation and task performance",
      authors: "Evelyn Ng, ... Jingzhu Hong",
      date: "June 2026",
      pdfAvailable: true,
    },
    {
      type: "Research article",
      openAccess: false,
      title: "How algorithmic management enhances team resilience: The role of informal leadership emergence and algorithmic transparency",
      authors: "Ping Liu, Ling Yuan",
      date: "June 2026",
      pdfAvailable: true,
    },
    // Add 4–6 more items as needed...
  ];
  
  export const topCited: Article[] = [
    {
      type: "Research article",
      openAccess: true,
      title: "Seeking help from AI: Understanding patient use of intelligent guidance applications",
      authors: "Tailai Wu, ... Lingfei Lu",
      date: "June 2026",
      abstractOnly: true,
    },
    {
      type: "Research article",
      openAccess: true,
      title: "How digital platform-provided resources enable SMEs to develop organizational capabilities: An organizational learning perspective",
      authors: "Ahmad Asadullah, Isam Faik",
      date: "June 2026",
      pdfAvailable: true,
    },
    // more...
  ];
  
  export const mostDownloaded: Article[] = [
    {
      type: "Research article",
      openAccess: false,
      title: "Configuring trust in AI-augmented healthcare: The role of AI interpretability and data privacy in patient adoption of AI-assisted diagnosis",
      authors: "Xiangyu Bian, ... Aobo Yang",
      date: "June 2026",
      abstractOnly: true,
    },
    // more...
  ];
  
  export const mostPopular: Article[] = [
    {
      type: "Research article",
      openAccess: false,
      title: "Enhancing supply chain resilience: A fit mechanism between key core technology innovations and digital technology applications",
      authors: "Hui Sun, ... Ruiqiu Zhang",
      date: "June 2026",
      abstractOnly: true,
    },
    // more...
  ];