export type MicrotopicBreakdown = {
  status: "attempted" | "not_attempted";
  mastery_score: number | null;
};

export type ReviewData = {
  topic: string;
  overall_mastery_score: number;
  stage: "strong" | "developing" | "weak";
  microtopic_breakdown: Record<string, MicrotopicBreakdown>;
  weak_topics: string[];
  overconfidence_topics: string[];
  recommendation: string;
};

export const reviewData: ReviewData = {
  topic: "math_basics",
  overall_mastery_score: 0.8,
  stage: "strong",
  microtopic_breakdown: {
    addition: { status: "attempted", mastery_score: 0.85 },
    subtraction: { status: "attempted", mastery_score: 0.4 },
    multiplication: { status: "not_attempted", mastery_score: null },
    division: { status: "not_attempted", mastery_score: null },
  },
  weak_topics: ["subtraction"],
  overconfidence_topics: ["addition"],
  recommendation: "continue_medium",
};
