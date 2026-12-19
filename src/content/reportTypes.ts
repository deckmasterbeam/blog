export type ReportType = {
  dbType: string;
  title: string;
  subtitle: string;
  summaryLabel: string;
};

export const reportTypes: Record<string, ReportType> = {
  "install-issue": {
    dbType: "user submitted install issue",
    title: "Report an install issue",
    subtitle:
      "Include your OS and browser, whether you're using the Chrome extension, the userscript, or the bookmarklet, and what went wrong.",
    summaryLabel: "What happened?",
  },
  "something-went-wrong": {
    dbType: "user submitted problem",
    title: "Something went wrong",
    subtitle:
      "Tell me what you were doing and what happened. Leave your email if you'd like a reply.",
    summaryLabel: "What happened?",
  },
} as const;

export type ReportTypeKey = keyof typeof reportTypes;
