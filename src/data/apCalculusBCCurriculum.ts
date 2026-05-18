import type { APTopic, APUnit } from "@/types/ap";

function topic(data: Omit<APTopic, "description" | "skillFocus"> & Partial<Pick<APTopic, "description" | "skillFocus">>): APTopic {
  return {
    ...data,
    description: data.description ?? buildDescription(data.title, data.bcOnly),
    skillFocus: data.skillFocus ?? inferSkillFocus(data.title),
  };
}

function buildDescription(title: string, bcOnly?: boolean): string {
  const prefix = bcOnly ? "BC-only focus" : "AP Calculus BC focus";
  return `${prefix}: study ${title.toLowerCase()} with algebraic, graphical, numerical, and verbal representations.`;
}

function inferSkillFocus(title: string): string[] {
  const lower = title.toLowerCase();
  const skills = new Set<string>();
  if (lower.includes("interpreting") || lower.includes("context") || lower.includes("model")) skills.add("interpretation");
  if (lower.includes("graph") || lower.includes("sketch") || lower.includes("slope field")) skills.add("graphical analysis");
  if (lower.includes("table") || lower.includes("estimating") || lower.includes("approximating")) skills.add("estimation");
  if (lower.includes("derivative") || lower.includes("differenti")) skills.add("differentiation");
  if (lower.includes("integral") || lower.includes("integrat") || lower.includes("accumulation")) skills.add("integration");
  if (lower.includes("series") || lower.includes("taylor") || lower.includes("maclaurin") || lower.includes("convergence")) skills.add("series reasoning");
  if (lower.includes("limit") || lower.includes("continuity") || lower.includes("asymptote")) skills.add("limit reasoning");
  if (lower.includes("polar") || lower.includes("parametric") || lower.includes("vector")) skills.add("non-Cartesian functions");
  if (skills.size === 0) skills.add("procedural fluency");
  return [...skills];
}

export const apCalculusBCUnits: APUnit[] = [
  {
    id: "calc-bc-unit-1",
    courseTrack: "CALC_BC",
    unitNumber: 1,
    title: "Limits and Continuity",
    examWeight: "4-7% of BC multiple-choice section",
    estimatedClassPeriods: "~13-14 BC class periods",
    description: "Build the limit and continuity foundation needed for derivatives, integrals, asymptotic behavior, and AP justification.",
    topics: [
      topic({ id: "calc-bc-1-1", unitNumber: 1, title: "Introducing Calculus: Can Change Occur at an Instant?" }),
      topic({ id: "calc-bc-1-2", unitNumber: 1, title: "Defining Limits and Using Limit Notation" }),
      topic({ id: "calc-bc-1-3", unitNumber: 1, title: "Estimating Limit Values from Graphs" }),
      topic({ id: "calc-bc-1-4", unitNumber: 1, title: "Estimating Limit Values from Tables" }),
      topic({ id: "calc-bc-1-5", unitNumber: 1, title: "Determining Limits Using Algebraic Properties of Limits" }),
      topic({ id: "calc-bc-1-6", unitNumber: 1, title: "Determining Limits Using Algebraic Manipulation" }),
      topic({ id: "calc-bc-1-7", unitNumber: 1, title: "Selecting Procedures for Determining Limits" }),
      topic({ id: "calc-bc-1-8", unitNumber: 1, title: "Determining Limits Using the Squeeze Theorem" }),
      topic({ id: "calc-bc-1-9", unitNumber: 1, title: "Connecting Multiple Representations of Limits" }),
      topic({ id: "calc-bc-1-10", unitNumber: 1, title: "Exploring Types of Discontinuities" }),
      topic({ id: "calc-bc-1-11", unitNumber: 1, title: "Defining Continuity at a Point" }),
      topic({ id: "calc-bc-1-12", unitNumber: 1, title: "Confirming Continuity over an Interval" }),
      topic({ id: "calc-bc-1-13", unitNumber: 1, title: "Removing Discontinuities" }),
      topic({ id: "calc-bc-1-14", unitNumber: 1, title: "Connecting Infinite Limits and Vertical Asymptotes" }),
      topic({ id: "calc-bc-1-15", unitNumber: 1, title: "Connecting Limits at Infinity and Horizontal Asymptotes" }),
      topic({ id: "calc-bc-1-16", unitNumber: 1, title: "Working with the Intermediate Value Theorem (IVT)" }),
    ],
  },
  {
    id: "calc-bc-unit-2",
    courseTrack: "CALC_BC",
    unitNumber: 2,
    title: "Differentiation: Definition and Fundamental Properties",
    examWeight: "4-7% of BC multiple-choice section",
    estimatedClassPeriods: "~9-10 BC class periods",
    description: "Turn limits into derivatives and build the core differentiation rules used throughout the course.",
    topics: [
      topic({ id: "calc-bc-2-1", unitNumber: 2, title: "Defining Average and Instantaneous Rates of Change at a Point" }),
      topic({ id: "calc-bc-2-2", unitNumber: 2, title: "Defining the Derivative of a Function and Using Derivative Notation" }),
      topic({ id: "calc-bc-2-3", unitNumber: 2, title: "Estimating Derivatives of a Function at a Point" }),
      topic({ id: "calc-bc-2-4", unitNumber: 2, title: "Connecting Differentiability and Continuity: Determining When Derivatives Do and Do Not Exist" }),
      topic({ id: "calc-bc-2-5", unitNumber: 2, title: "Applying the Power Rule" }),
      topic({ id: "calc-bc-2-6", unitNumber: 2, title: "Derivative Rules: Constant, Sum, Difference, and Constant Multiple" }),
      topic({ id: "calc-bc-2-7", unitNumber: 2, title: "Derivatives of cos x, sin x, e^x, and ln x" }),
      topic({ id: "calc-bc-2-8", unitNumber: 2, title: "The Product Rule" }),
      topic({ id: "calc-bc-2-9", unitNumber: 2, title: "The Quotient Rule" }),
      topic({ id: "calc-bc-2-10", unitNumber: 2, title: "Finding the Derivatives of Tangent, Cotangent, Secant, and/or Cosecant Functions" }),
    ],
  },
  {
    id: "calc-bc-unit-3",
    courseTrack: "CALC_BC",
    unitNumber: 3,
    title: "Differentiation: Composite, Implicit, and Inverse Functions",
    examWeight: "4-7% of BC multiple-choice section",
    estimatedClassPeriods: "~8-9 BC class periods",
    description: "Extend derivative rules to composite, implicit, inverse, inverse trigonometric, and higher-order derivative work.",
    topics: [
      topic({ id: "calc-bc-3-1", unitNumber: 3, title: "The Chain Rule" }),
      topic({ id: "calc-bc-3-2", unitNumber: 3, title: "Implicit Differentiation" }),
      topic({ id: "calc-bc-3-3", unitNumber: 3, title: "Differentiating Inverse Functions" }),
      topic({ id: "calc-bc-3-4", unitNumber: 3, title: "Differentiating Inverse Trigonometric Functions" }),
      topic({ id: "calc-bc-3-5", unitNumber: 3, title: "Selecting Procedures for Calculating Derivatives" }),
      topic({ id: "calc-bc-3-6", unitNumber: 3, title: "Calculating Higher-Order Derivatives" }),
    ],
  },
  {
    id: "calc-bc-unit-4",
    courseTrack: "CALC_BC",
    unitNumber: 4,
    title: "Contextual Applications of Differentiation",
    examWeight: "6-9% of BC multiple-choice section",
    estimatedClassPeriods: "~6-7 BC class periods",
    description: "Apply derivatives to motion, rates, related rates, linearization, and L'Hospital's Rule.",
    topics: [
      topic({ id: "calc-bc-4-1", unitNumber: 4, title: "Interpreting the Meaning of the Derivative in Context" }),
      topic({ id: "calc-bc-4-2", unitNumber: 4, title: "Straight-Line Motion: Connecting Position, Velocity, and Acceleration" }),
      topic({ id: "calc-bc-4-3", unitNumber: 4, title: "Rates of Change in Applied Contexts Other Than Motion" }),
      topic({ id: "calc-bc-4-4", unitNumber: 4, title: "Introduction to Related Rates" }),
      topic({ id: "calc-bc-4-5", unitNumber: 4, title: "Solving Related Rates Problems" }),
      topic({ id: "calc-bc-4-6", unitNumber: 4, title: "Approximating Values of a Function Using Local Linearity and Linearization" }),
      topic({ id: "calc-bc-4-7", unitNumber: 4, title: "Using L'Hospital's Rule for Determining Limits of Indeterminate Forms" }),
    ],
  },
  {
    id: "calc-bc-unit-5",
    courseTrack: "CALC_BC",
    unitNumber: 5,
    title: "Analytical Applications of Differentiation",
    examWeight: "8-11% of BC multiple-choice section",
    estimatedClassPeriods: "~10-11 BC class periods",
    description: "Use derivatives for theorems, monotonicity, extrema, concavity, graph analysis, optimization, and implicit relations.",
    topics: [
      topic({ id: "calc-bc-5-1", unitNumber: 5, title: "Using the Mean Value Theorem" }),
      topic({ id: "calc-bc-5-2", unitNumber: 5, title: "Extreme Value Theorem, Global Versus Local Extrema, and Critical Points" }),
      topic({ id: "calc-bc-5-3", unitNumber: 5, title: "Determining Intervals on Which a Function Is Increasing or Decreasing" }),
      topic({ id: "calc-bc-5-4", unitNumber: 5, title: "Using the First Derivative Test to Determine Relative (Local) Extrema" }),
      topic({ id: "calc-bc-5-5", unitNumber: 5, title: "Using the Candidates Test to Determine Absolute (Global) Extrema" }),
      topic({ id: "calc-bc-5-6", unitNumber: 5, title: "Determining Concavity of Functions over Their Domains" }),
      topic({ id: "calc-bc-5-7", unitNumber: 5, title: "Using the Second Derivative Test to Determine Extrema" }),
      topic({ id: "calc-bc-5-8", unitNumber: 5, title: "Sketching Graphs of Functions and Their Derivatives" }),
      topic({ id: "calc-bc-5-9", unitNumber: 5, title: "Connecting a Function, Its First Derivative, and Its Second Derivative" }),
      topic({ id: "calc-bc-5-10", unitNumber: 5, title: "Introduction to Optimization Problems" }),
      topic({ id: "calc-bc-5-11", unitNumber: 5, title: "Solving Optimization Problems" }),
      topic({ id: "calc-bc-5-12", unitNumber: 5, title: "Exploring Behaviors of Implicit Relations" }),
    ],
  },
  {
    id: "calc-bc-unit-6",
    courseTrack: "CALC_BC",
    unitNumber: 6,
    title: "Integration and Accumulation of Change",
    examWeight: "17-20% of BC multiple-choice section",
    estimatedClassPeriods: "~15-16 BC class periods",
    description: "Master accumulation, definite integrals, antiderivatives, substitution, and BC integration techniques.",
    topics: [
      topic({ id: "calc-bc-6-1", unitNumber: 6, title: "Exploring Accumulations of Change" }),
      topic({ id: "calc-bc-6-2", unitNumber: 6, title: "Approximating Areas with Riemann Sums" }),
      topic({ id: "calc-bc-6-3", unitNumber: 6, title: "Riemann Sums, Summation Notation, and Definite Integral Notation" }),
      topic({ id: "calc-bc-6-4", unitNumber: 6, title: "The Fundamental Theorem of Calculus and Accumulation Functions" }),
      topic({ id: "calc-bc-6-5", unitNumber: 6, title: "Interpreting the Behavior of Accumulation Functions Involving Area" }),
      topic({ id: "calc-bc-6-6", unitNumber: 6, title: "Applying Properties of Definite Integrals" }),
      topic({ id: "calc-bc-6-7", unitNumber: 6, title: "The Fundamental Theorem of Calculus and Definite Integrals" }),
      topic({ id: "calc-bc-6-8", unitNumber: 6, title: "Finding Antiderivatives and Indefinite Integrals: Basic Rules and Notation" }),
      topic({ id: "calc-bc-6-9", unitNumber: 6, title: "Integrating Using Substitution" }),
      topic({ id: "calc-bc-6-10", unitNumber: 6, title: "Integrating Functions Using Long Division and Completing the Square" }),
      topic({ id: "calc-bc-6-11", unitNumber: 6, title: "Integrating Using Integration by Parts", bcOnly: true }),
      topic({ id: "calc-bc-6-12", unitNumber: 6, title: "Integrating Using Linear Partial Fractions", bcOnly: true }),
      topic({ id: "calc-bc-6-13", unitNumber: 6, title: "Evaluating Improper Integrals", bcOnly: true }),
      topic({ id: "calc-bc-6-14", unitNumber: 6, title: "Selecting Techniques for Antidifferentiation" }),
    ],
  },
  {
    id: "calc-bc-unit-7",
    courseTrack: "CALC_BC",
    unitNumber: 7,
    title: "Differential Equations",
    examWeight: "6-9% of BC multiple-choice section",
    estimatedClassPeriods: "~9-10 BC class periods",
    description: "Connect differential equations to slope fields, Euler's Method, separable solutions, exponential models, and logistic models.",
    topics: [
      topic({ id: "calc-bc-7-1", unitNumber: 7, title: "Modeling Situations with Differential Equations" }),
      topic({ id: "calc-bc-7-2", unitNumber: 7, title: "Verifying Solutions for Differential Equations" }),
      topic({ id: "calc-bc-7-3", unitNumber: 7, title: "Sketching Slope Fields" }),
      topic({ id: "calc-bc-7-4", unitNumber: 7, title: "Reasoning Using Slope Fields" }),
      topic({ id: "calc-bc-7-5", unitNumber: 7, title: "Approximating Solutions Using Euler's Method", bcOnly: true }),
      topic({ id: "calc-bc-7-6", unitNumber: 7, title: "Finding General Solutions Using Separation of Variables" }),
      topic({ id: "calc-bc-7-7", unitNumber: 7, title: "Finding Particular Solutions Using Initial Conditions and Separation of Variables" }),
      topic({ id: "calc-bc-7-8", unitNumber: 7, title: "Exponential Models with Differential Equations" }),
      topic({ id: "calc-bc-7-9", unitNumber: 7, title: "Logistic Models with Differential Equations", bcOnly: true }),
    ],
  },
  {
    id: "calc-bc-unit-8",
    courseTrack: "CALC_BC",
    unitNumber: 8,
    title: "Applications of Integration",
    examWeight: "6-9% of BC multiple-choice section",
    estimatedClassPeriods: "~13-14 BC class periods",
    description: "Use integrals for average value, motion, accumulation, area, volume, and BC arc length or distance traveled.",
    topics: [
      topic({ id: "calc-bc-8-1", unitNumber: 8, title: "Finding the Average Value of a Function on an Interval" }),
      topic({ id: "calc-bc-8-2", unitNumber: 8, title: "Connecting Position, Velocity, and Acceleration of Functions Using Integrals" }),
      topic({ id: "calc-bc-8-3", unitNumber: 8, title: "Using Accumulation Functions and Definite Integrals in Applied Contexts" }),
      topic({ id: "calc-bc-8-4", unitNumber: 8, title: "Finding the Area Between Curves Expressed as Functions of x" }),
      topic({ id: "calc-bc-8-5", unitNumber: 8, title: "Finding the Area Between Curves Expressed as Functions of y" }),
      topic({ id: "calc-bc-8-6", unitNumber: 8, title: "Finding the Area Between Curves That Intersect at More Than Two Points" }),
      topic({ id: "calc-bc-8-7", unitNumber: 8, title: "Volumes with Cross Sections: Squares and Rectangles" }),
      topic({ id: "calc-bc-8-8", unitNumber: 8, title: "Volumes with Cross Sections: Triangles and Semicircles" }),
      topic({ id: "calc-bc-8-9", unitNumber: 8, title: "Volume with Disc Method: Revolving Around the x- or y-Axis" }),
      topic({ id: "calc-bc-8-10", unitNumber: 8, title: "Volume with Disc Method: Revolving Around Other Axes" }),
      topic({ id: "calc-bc-8-11", unitNumber: 8, title: "Volume with Washer Method: Revolving Around the x- or y-Axis" }),
      topic({ id: "calc-bc-8-12", unitNumber: 8, title: "Volume with Washer Method: Revolving Around Other Axes" }),
      topic({ id: "calc-bc-8-13", unitNumber: 8, title: "The Arc Length of a Smooth, Planar Curve and Distance Traveled", bcOnly: true }),
    ],
  },
  {
    id: "calc-bc-unit-9",
    courseTrack: "CALC_BC",
    unitNumber: 9,
    title: "Parametric Equations, Polar Coordinates, and Vector-Valued Functions",
    examWeight: "11-12% of BC multiple-choice section",
    estimatedClassPeriods: "~10-11 BC class periods",
    description: "Handle BC-only parametric, polar, and vector-valued functions for derivatives, integrals, motion, area, and arc length.",
    topics: [
      topic({ id: "calc-bc-9-1", unitNumber: 9, title: "Defining and Differentiating Parametric Equations", bcOnly: true }),
      topic({ id: "calc-bc-9-2", unitNumber: 9, title: "Second Derivatives of Parametric Equations", bcOnly: true }),
      topic({ id: "calc-bc-9-3", unitNumber: 9, title: "Finding Arc Lengths of Curves Given by Parametric Equations", bcOnly: true }),
      topic({ id: "calc-bc-9-4", unitNumber: 9, title: "Defining and Differentiating Vector-Valued Functions", bcOnly: true }),
      topic({ id: "calc-bc-9-5", unitNumber: 9, title: "Integrating Vector-Valued Functions", bcOnly: true }),
      topic({ id: "calc-bc-9-6", unitNumber: 9, title: "Solving Motion Problems Using Parametric and Vector-Valued Functions", bcOnly: true }),
      topic({ id: "calc-bc-9-7", unitNumber: 9, title: "Defining Polar Coordinates and Differentiating in Polar Form", bcOnly: true }),
      topic({ id: "calc-bc-9-8", unitNumber: 9, title: "Find the Area of a Polar Region or the Area Bounded by a Single Polar Curve", bcOnly: true }),
      topic({ id: "calc-bc-9-9", unitNumber: 9, title: "Finding the Area of the Region Bounded by Two Polar Curves", bcOnly: true }),
    ],
  },
  {
    id: "calc-bc-unit-10",
    courseTrack: "CALC_BC",
    unitNumber: 10,
    title: "Infinite Sequences and Series",
    examWeight: "17-18% of BC multiple-choice section",
    estimatedClassPeriods: "~17-18 BC class periods",
    description: "Study BC-only infinite series, convergence tests, Taylor polynomials, Maclaurin series, and power series intervals.",
    topics: [
      topic({ id: "calc-bc-10-1", unitNumber: 10, title: "Defining Convergent and Divergent Infinite Series", bcOnly: true }),
      topic({ id: "calc-bc-10-2", unitNumber: 10, title: "Working with Geometric Series", bcOnly: true }),
      topic({ id: "calc-bc-10-3", unitNumber: 10, title: "The nth Term Test for Divergence", bcOnly: true }),
      topic({ id: "calc-bc-10-4", unitNumber: 10, title: "Integral Test for Convergence", bcOnly: true }),
      topic({ id: "calc-bc-10-5", unitNumber: 10, title: "Harmonic Series and p-Series", bcOnly: true }),
      topic({ id: "calc-bc-10-6", unitNumber: 10, title: "Comparison Tests for Convergence", bcOnly: true }),
      topic({ id: "calc-bc-10-7", unitNumber: 10, title: "Alternating Series Test for Convergence", bcOnly: true }),
      topic({ id: "calc-bc-10-8", unitNumber: 10, title: "Ratio Test for Convergence", bcOnly: true }),
      topic({ id: "calc-bc-10-9", unitNumber: 10, title: "Determining Absolute or Conditional Convergence", bcOnly: true }),
      topic({ id: "calc-bc-10-10", unitNumber: 10, title: "Alternating Series Error Bound", bcOnly: true }),
      topic({ id: "calc-bc-10-11", unitNumber: 10, title: "Finding Taylor Polynomial Approximations of Functions", bcOnly: true }),
      topic({ id: "calc-bc-10-12", unitNumber: 10, title: "Lagrange Error Bound", bcOnly: true }),
      topic({ id: "calc-bc-10-13", unitNumber: 10, title: "Radius and Interval of Convergence of Power Series", bcOnly: true }),
      topic({ id: "calc-bc-10-14", unitNumber: 10, title: "Finding Taylor or Maclaurin Series for a Function", bcOnly: true }),
      topic({ id: "calc-bc-10-15", unitNumber: 10, title: "Representing Functions as Power Series", bcOnly: true }),
    ],
  },
];

export const allCalculusBCTopics = apCalculusBCUnits.flatMap((unit) => unit.topics);
