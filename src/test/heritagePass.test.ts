import { describe, expect, it } from "vitest";

import { quizQuestions } from "@/data/heritageData";
import {
  conqueredCount,
  matchScore,
  rankFor,
  recordScore,
  speedPoints,
  totalScore,
  type PassState,
} from "@/lib/heritagePass";

const empty: PassState = { name: "", best: {} };

describe("Thẻ Di Sản scoring", () => {
  it("climbs the four titles in order as the total grows", () => {
    const titles = [0, 400].map(rankFor);
    expect(titles).toEqual(["Tân Binh Di Sản", "Bậc Thầy Cổ Kim"]);
    const ladder = Array.from({ length: 401 }, (_, total) => rankFor(total));
    expect([...new Set(ladder)]).toEqual([
      "Tân Binh Di Sản",
      "Nghệ Nhân Tập Sự",
      "Sứ Giả Giao Thoa",
      "Bậc Thầy Cổ Kim",
    ]);
  });

  it("adds up the best score of each mini-game and never lowers it", () => {
    let pass = recordScore(empty, "speed", 70);
    pass = recordScore(pass, "quiz", 90);
    pass = recordScore(pass, "speed", 40);
    expect(pass.best).toEqual({ speed: 70, quiz: 90 });
    expect(totalScore(pass)).toBe(160);
  });

  it("counts a mini-game as conquered from half of its points", () => {
    const pass: PassState = { name: "", best: { speed: 50, genre: 49, quiz: 100 } };
    expect(conqueredCount(pass)).toBe(2);
  });

  it("rewards speed and a winning streak in the speed challenge", () => {
    const slow = speedPoints({ secondsLeft: 0, limit: 15, combo: 1 });
    const fast = speedPoints({ secondsLeft: 15, limit: 15, combo: 1 });
    const streak = speedPoints({ secondsLeft: 15, limit: 15, combo: 4 });
    expect(fast).toBeGreaterThan(slow);
    expect(streak).toBeGreaterThan(fast);
  });

  it("scores a matching board lower for wrong pairs and for slow play", () => {
    const perfect = matchScore({ pairs: 5, mistakes: 0, seconds: 12 });
    expect(perfect).toBe(100);
    expect(matchScore({ pairs: 5, mistakes: 2, seconds: 12 })).toBeLessThan(perfect);
    expect(matchScore({ pairs: 5, mistakes: 0, seconds: 90 })).toBeLessThan(perfect);
  });

  it("has exactly 10 quiz questions, each with a valid answer", () => {
    expect(quizQuestions).toHaveLength(10);
    for (const q of quizQuestions) expect(q.options[q.answer]).toBeTruthy();
  });
});
