import { apCalculusBCUnits } from "@/data/apCalculusBCCurriculum";
import { apPrecalculusReadinessUnits } from "@/data/apPrecalculusReadiness";
import type { CourseTrack, PracticeItem, PracticeSource } from "@/types/ap";

const cbBcFrqUrl = "https://apcentral.collegeboard.org/courses/ap-calculus-bc/exam/past-exam-questions";
const cbAbFrqUrl = "https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions";
const cbSampleQuestionsUrl = "https://apcentral.collegeboard.org/media/pdf/sample-questions-ap-calculus-ab-and-bc-exams.pdf?course=ap-calculus-bc";
const flippedCalcUrl = "https://calculus.flippedmath.com/";
const flippedCalcUnit10Url = "https://calculus.flippedmath.com/unit-10.html";
const calcprepUrl = "https://calcprep.com/frq-finder";
const mathMedicUrl = "https://mathmedic.com/ap-calc-frq-search/";
const flippedPrecalcUrl = "https://precalculus.flippedmath.com/ap-precalc.html";
const flippedPrecalcFrqUrl = "https://precalculus.flippedmath.com/new-frq-unit.html";

function unitTopicIds(courseTrack: CourseTrack, unitNumber: number): string[] {
  const units = courseTrack === "CALC_BC" ? apCalculusBCUnits : apPrecalculusReadinessUnits;
  return units.find((unit) => unit.unitNumber === unitNumber)?.topics.map((topic) => topic.id) ?? [];
}

function practiceItem(input: PracticeItem): PracticeItem {
  return input;
}

const calcUnitPractice = apCalculusBCUnits.flatMap((unit): PracticeItem[] => {
  const topicTags = unitTopicIds("CALC_BC", unit.unitNumber);
  const bcOnly = unit.topics.some((topic) => topic.bcOnly);
  const flippedUrl = unit.unitNumber === 10 ? flippedCalcUnit10Url : flippedCalcUrl;

  return [
    practiceItem({
      id: `calc-bc-u${unit.unitNumber}-mcq-flipped`,
      title: `Unit ${unit.unitNumber} MCQ Practice: ${unit.title}`,
      courseTrack: "CALC_BC",
      type: "MCQ",
      source: "FLIPPED_MATH",
      sourceUrl: flippedUrl,
      unitTags: [unit.unitNumber],
      topicTags,
      skillTags: ["multiple choice", "unit practice", ...(bcOnly ? ["BC-only topics"] : [])],
      calculatorRequired: unit.unitNumber >= 6,
      answerAvailable: true,
      scoringGuidelinesAvailable: false,
      notes: "Use the linked FlippedMath unit materials and practice packets as the MCQ-style drill source for this unit.",
    }),
    practiceItem({
      id: `calc-bc-u${unit.unitNumber}-official-frq`,
      title: `Official FRQ Search: Unit ${unit.unitNumber} ${unit.title}`,
      courseTrack: "CALC_BC",
      type: "FRQ",
      source: "COLLEGE_BOARD_PAST_FRQ",
      sourceUrl: unit.unitNumber <= 8 ? cbAbFrqUrl : cbBcFrqUrl,
      unitTags: [unit.unitNumber],
      topicTags,
      skillTags: ["free response", "scoring guidelines", ...(bcOnly ? ["BC-only topics"] : [])],
      calculatorRequired: unit.unitNumber === 4 || unit.unitNumber === 6 || unit.unitNumber === 8 || unit.unitNumber === 9,
      answerAvailable: true,
      scoringGuidelinesAvailable: true,
      notes:
        unit.unitNumber <= 8
          ? "AB FRQs are useful for BC overlap topics; switch to BC past FRQs for BC-only topics and mixed exams."
          : "Use BC past FRQs for BC-only content and scoring guideline calibration.",
    }),
    practiceItem({
      id: `calc-bc-u${unit.unitNumber}-frq-finder`,
      title: `Topic FRQ Finder: Unit ${unit.unitNumber} ${unit.title}`,
      courseTrack: "CALC_BC",
      type: "FRQ",
      source: unit.unitNumber % 2 === 0 ? "CALCPREP" : "MATH_MEDIC",
      sourceUrl: unit.unitNumber % 2 === 0 ? calcprepUrl : mathMedicUrl,
      unitTags: [unit.unitNumber],
      topicTags,
      skillTags: ["targeted FRQ", "topic search", ...(bcOnly ? ["BC-only topics"] : [])],
      calculatorRequired: undefined,
      answerAvailable: true,
      scoringGuidelinesAvailable: true,
      notes: "Use this after completing the unit checklist to locate extra FRQs by topic.",
    }),
  ];
});

const heavyUnitReview: PracticeItem[] = [6, 9, 10].map((unitNumber) => {
  const unit = apCalculusBCUnits.find((item) => item.unitNumber === unitNumber);
  return practiceItem({
    id: `calc-bc-u${unitNumber}-exam-review`,
    title: `High-Weight Review Block: Unit ${unitNumber} ${unit?.title ?? ""}`.trim(),
    courseTrack: "CALC_BC",
    type: "EXAM_REVIEW",
    source: unitNumber === 10 ? "FLIPPED_MATH" : "TURKVIDS",
    sourceUrl: unitNumber === 10 ? flippedCalcUnit10Url : "https://turksmathstuff.com/",
    unitTags: [unitNumber],
    topicTags: unitTopicIds("CALC_BC", unitNumber),
    skillTags: ["weighted review", "FRQ", "MCQ", "mixed practice", "BC-only topics"],
    calculatorRequired: unitNumber !== 10,
    answerAvailable: true,
    scoringGuidelinesAvailable: unitNumber === 10,
    notes: "Heavy review unit in the generated calendar because AP Calculus BC commonly rewards durable fluency here.",
  });
});

const mixedReview: PracticeItem[] = [
  practiceItem({
    id: "calc-bc-mixed-final-mcq",
    title: "Final Two-Week Mixed MCQ Set",
    courseTrack: "CALC_BC",
    type: "PRACTICE_SET",
    source: "PDF_SAMPLE",
    sourceUrl: cbSampleQuestionsUrl,
    unitTags: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    topicTags: apCalculusBCUnits.flatMap((unit) => unit.topics.map((topic) => topic.id)),
    skillTags: ["mixed MCQ", "timing", "full-course review"],
    calculatorRequired: false,
    answerAvailable: true,
    scoringGuidelinesAvailable: true,
    notes: "Use the official College Board AB/BC sample questions PDF for released sample MCQ and FRQ format practice.",
  }),
  practiceItem({
    id: "calc-bc-mixed-final-frq",
    title: "Final Two-Week Mixed FRQ Set",
    courseTrack: "CALC_BC",
    type: "FRQ",
    source: "COLLEGE_BOARD_PAST_FRQ",
    sourceUrl: cbBcFrqUrl,
    unitTags: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    topicTags: apCalculusBCUnits.flatMap((unit) => unit.topics.map((topic) => topic.id)),
    skillTags: ["mixed FRQ", "timing", "scoring guidelines"],
    calculatorRequired: true,
    answerAvailable: true,
    scoringGuidelinesAvailable: true,
    notes: "Use official BC FRQs and score them with published scoring guidelines.",
  }),
];

const readinessPractice = apPrecalculusReadinessUnits.flatMap((unit): PracticeItem[] => [
  practiceItem({
    id: `precalc-readiness-u${unit.unitNumber}-practice`,
    title: `AP Precalculus Readiness Practice: Unit ${unit.unitNumber} ${unit.title}`,
    courseTrack: "PRECALC_READINESS",
    type: "PRACTICE_SET",
    source: "FLIPPED_MATH",
    sourceUrl: unit.unitNumber === 1 ? "https://precalculus.flippedmath.com/unit-1a-review.html" : flippedPrecalcUrl,
    unitTags: [unit.unitNumber],
    topicTags: unitTopicIds("PRECALC_READINESS", unit.unitNumber),
    skillTags: ["readiness", "AP Precalculus", unit.assessedOnExam === false ? "not assessed on AP Precalculus exam" : "assessed on AP Precalculus exam"],
    calculatorRequired: unit.unitNumber >= 3,
    answerAvailable: true,
    scoringGuidelinesAvailable: false,
    notes:
      unit.assessedOnExam === false
        ? "Not assessed on the AP Precalculus exam, but useful before AP Calculus BC Unit 9."
        : "Use this to close prerequisite gaps before starting or while studying AP Calculus BC.",
  }),
  practiceItem({
    id: `precalc-readiness-u${unit.unitNumber}-frq`,
    title: `AP Precalculus FRQ Practice: Unit ${unit.unitNumber} ${unit.title}`,
    courseTrack: "PRECALC_READINESS",
    type: "FRQ",
    source: "FLIPPED_MATH",
    sourceUrl: flippedPrecalcFrqUrl,
    unitTags: [unit.unitNumber],
    topicTags: unitTopicIds("PRECALC_READINESS", unit.unitNumber),
    skillTags: ["readiness", "FRQ", "modeling"],
    calculatorRequired: unit.unitNumber >= 3,
    answerAvailable: true,
    scoringGuidelinesAvailable: false,
    notes: "Use AP Precalculus FRQ-style modeling practice to strengthen BC readiness.",
  }),
]);

export const apCalculusBCPractice: PracticeItem[] = [
  ...calcUnitPractice,
  ...heavyUnitReview,
  ...mixedReview,
  ...readinessPractice,
];

export function practiceForUnit(courseTrack: CourseTrack, unitNumber: number): PracticeItem[] {
  return apCalculusBCPractice.filter(
    (item) => item.courseTrack === courseTrack && item.unitTags.includes(unitNumber),
  );
}
