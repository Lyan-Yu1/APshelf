import type { APTopic, APUnit } from "@/types/ap";

function readinessTopic(data: Omit<APTopic, "description" | "skillFocus"> & Partial<Pick<APTopic, "description" | "skillFocus">>): APTopic {
  return {
    ...data,
    readinessOnly: true,
    description: data.description ?? `BC readiness focus: use ${data.title.toLowerCase()} to strengthen the algebra, function, modeling, and graphing skills needed before AP Calculus BC.`,
    skillFocus: data.skillFocus ?? inferReadinessSkills(data.title),
  };
}

function inferReadinessSkills(title: string): string[] {
  const lower = title.toLowerCase();
  const skills = new Set<string>();
  if (lower.includes("rate") || lower.includes("change")) skills.add("rates of change");
  if (lower.includes("model") || lower.includes("context") || lower.includes("data")) skills.add("modeling");
  if (lower.includes("rational") || lower.includes("hole") || lower.includes("asymptote")) skills.add("rational functions");
  if (lower.includes("trig") || lower.includes("sine") || lower.includes("cosine") || lower.includes("tangent")) skills.add("trigonometry");
  if (lower.includes("polar") || lower.includes("parametric") || lower.includes("vector")) skills.add("BC Unit 9 readiness");
  if (lower.includes("log") || lower.includes("exponential")) skills.add("exponential and logarithmic fluency");
  if (skills.size === 0) skills.add("function analysis");
  return [...skills];
}

export const apPrecalculusReadinessUnits: APUnit[] = [
  {
    id: "precalc-readiness-unit-1",
    courseTrack: "PRECALC_READINESS",
    unitNumber: 1,
    title: "Polynomial and Rational Functions",
    examWeight: "30-40% of AP Precalculus multiple-choice section",
    assessedOnExam: true,
    description: "High-priority BC readiness: functions, rates of change, end behavior, zeros, rational functions, holes, asymptotes, transformations, and model selection.",
    topics: [
      readinessTopic({ id: "precalc-1-1", unitNumber: 1, title: "Change in Tandem" }),
      readinessTopic({ id: "precalc-1-2", unitNumber: 1, title: "Rates of Change" }),
      readinessTopic({ id: "precalc-1-3", unitNumber: 1, title: "Rates of Change in Linear and Quadratic Functions" }),
      readinessTopic({ id: "precalc-1-4", unitNumber: 1, title: "Polynomial Functions and Rates of Change" }),
      readinessTopic({ id: "precalc-1-5", unitNumber: 1, title: "Polynomial Functions and Complex Zeros" }),
      readinessTopic({ id: "precalc-1-6", unitNumber: 1, title: "Polynomial Functions and End Behavior" }),
      readinessTopic({ id: "precalc-1-7", unitNumber: 1, title: "Rational Functions and End Behavior" }),
      readinessTopic({ id: "precalc-1-8", unitNumber: 1, title: "Rational Functions and Zeros" }),
      readinessTopic({ id: "precalc-1-9", unitNumber: 1, title: "Rational Functions and Vertical Asymptotes" }),
      readinessTopic({ id: "precalc-1-10", unitNumber: 1, title: "Rational Functions and Holes" }),
      readinessTopic({ id: "precalc-1-11", unitNumber: 1, title: "Equivalent Expressions, Polynomial Long Division, and Slant Asymptotes" }),
      readinessTopic({ id: "precalc-1-12", unitNumber: 1, title: "Function Transformations" }),
      readinessTopic({ id: "precalc-1-13", unitNumber: 1, title: "Function Model Selection" }),
      readinessTopic({ id: "precalc-1-14", unitNumber: 1, title: "Function Model Construction" }),
    ],
  },
  {
    id: "precalc-readiness-unit-2",
    courseTrack: "PRECALC_READINESS",
    unitNumber: 2,
    title: "Exponential and Logarithmic Functions",
    examWeight: "27-40% of AP Precalculus multiple-choice section",
    assessedOnExam: true,
    description: "High-priority BC readiness: exponential/log functions, inverses, composition, modeling, and semilog reasoning.",
    topics: [
      readinessTopic({ id: "precalc-2-1", unitNumber: 2, title: "Change in Arithmetic and Geometric Sequences" }),
      readinessTopic({ id: "precalc-2-2", unitNumber: 2, title: "Change in Linear and Exponential Functions" }),
      readinessTopic({ id: "precalc-2-3", unitNumber: 2, title: "Exponential Functions" }),
      readinessTopic({ id: "precalc-2-4", unitNumber: 2, title: "Exponential Function Manipulation" }),
      readinessTopic({ id: "precalc-2-5", unitNumber: 2, title: "Exponential Function Context and Data Modeling" }),
      readinessTopic({ id: "precalc-2-6", unitNumber: 2, title: "Competing Function Model Validation" }),
      readinessTopic({ id: "precalc-2-7", unitNumber: 2, title: "Composition of Functions" }),
      readinessTopic({ id: "precalc-2-8", unitNumber: 2, title: "Inverse Functions" }),
      readinessTopic({ id: "precalc-2-9", unitNumber: 2, title: "Logarithmic Expressions" }),
      readinessTopic({ id: "precalc-2-10", unitNumber: 2, title: "Inverses of Exponential Functions" }),
      readinessTopic({ id: "precalc-2-11", unitNumber: 2, title: "Logarithmic Functions" }),
      readinessTopic({ id: "precalc-2-12", unitNumber: 2, title: "Logarithmic Function Manipulation" }),
      readinessTopic({ id: "precalc-2-13", unitNumber: 2, title: "Exponential and Logarithmic Equations and Inequalities" }),
      readinessTopic({ id: "precalc-2-14", unitNumber: 2, title: "Logarithmic Function Context and Data Modeling" }),
      readinessTopic({ id: "precalc-2-15", unitNumber: 2, title: "Semi-Log Plots" }),
    ],
  },
  {
    id: "precalc-readiness-unit-3",
    courseTrack: "PRECALC_READINESS",
    unitNumber: 3,
    title: "Trigonometric and Polar Functions",
    examWeight: "30-35% of AP Precalculus multiple-choice section",
    assessedOnExam: true,
    description: "Highest-priority BC readiness: trig values, trig graphs, inverse trig, polar coordinates, polar graphs, and rates of change in polar form.",
    topics: [
      readinessTopic({ id: "precalc-3-1", unitNumber: 3, title: "Periodic Phenomena" }),
      readinessTopic({ id: "precalc-3-2", unitNumber: 3, title: "Radians" }),
      readinessTopic({ id: "precalc-3-3", unitNumber: 3, title: "Sine, Cosine, and Tangent Function Values" }),
      readinessTopic({ id: "precalc-3-4", unitNumber: 3, title: "Sine and Cosine Function Graphs" }),
      readinessTopic({ id: "precalc-3-5", unitNumber: 3, title: "Sinusoidal Functions" }),
      readinessTopic({ id: "precalc-3-6", unitNumber: 3, title: "Sinusoidal Function Transformations" }),
      readinessTopic({ id: "precalc-3-7", unitNumber: 3, title: "Sinusoidal Function Context and Data Modeling" }),
      readinessTopic({ id: "precalc-3-8", unitNumber: 3, title: "The Tangent Function" }),
      readinessTopic({ id: "precalc-3-9", unitNumber: 3, title: "Inverse Trig Functions" }),
      readinessTopic({ id: "precalc-3-10", unitNumber: 3, title: "Trig Equations and Inequalities" }),
      readinessTopic({ id: "precalc-3-11", unitNumber: 3, title: "Cosecant, Secant, Cotangent" }),
      readinessTopic({ id: "precalc-3-12", unitNumber: 3, title: "Equivalent Representations of Trig Functions" }),
      readinessTopic({ id: "precalc-3-13", unitNumber: 3, title: "Trig and Polar Coordinates" }),
      readinessTopic({ id: "precalc-3-14", unitNumber: 3, title: "Polar Function Graphs" }),
      readinessTopic({ id: "precalc-3-15", unitNumber: 3, title: "Rates of Change in Polar Functions" }),
    ],
  },
  {
    id: "precalc-readiness-unit-4",
    courseTrack: "PRECALC_READINESS",
    unitNumber: 4,
    title: "Functions Involving Parameters, Vectors, and Matrices",
    examWeight: "Not assessed on AP Precalculus exam",
    assessedOnExam: false,
    description: "BC-readiness extension: parametric functions, vectors, planar motion, and conics. Useful before AP Calculus BC Unit 9.",
    topics: [
      readinessTopic({ id: "precalc-4-1", unitNumber: 4, title: "Parametric Functions" }),
      readinessTopic({ id: "precalc-4-2", unitNumber: 4, title: "Parametric Functions Modeling Planar Motion" }),
      readinessTopic({ id: "precalc-4-3", unitNumber: 4, title: "Parametric Functions and Rates of Change" }),
      readinessTopic({ id: "precalc-4-4", unitNumber: 4, title: "Parametrically Defined Circles and Lines" }),
      readinessTopic({ id: "precalc-4-5", unitNumber: 4, title: "Implicitly Defined Functions" }),
      readinessTopic({ id: "precalc-4-6", unitNumber: 4, title: "Conic Sections" }),
      readinessTopic({ id: "precalc-4-7", unitNumber: 4, title: "Parametrization of Implicitly Defined Functions" }),
    ],
  },
];

export const allPrecalculusReadinessTopics = apPrecalculusReadinessUnits.flatMap((unit) => unit.topics);
