import { describe, expect, it } from "vitest";

import {
  getChapters,
  getInstrumentClues,
  getInstrumentFamilies,
  getInstruments,
  getMilestones,
  getQuizQuestions,
  getStationClues,
  getStations,
} from "@/data/heritageTranslations";
import { rankFor } from "@/lib/heritagePass";
import { LOCALES, UI_COPY } from "@/lib/i18n";

describe("Multilingual support (VI / EN / FR)", () => {
  it("provides complete localized heritage data for every locale", () => {
    for (const locale of LOCALES) {
      expect(getChapters(locale)).toHaveLength(4);
      expect(getStations(locale)).toHaveLength(11);
      expect(getInstrumentFamilies(locale)).toHaveLength(3);
      expect(getInstruments(locale)).toHaveLength(11);
      expect(getMilestones(locale)).toHaveLength(7);

      const instClues = getInstrumentClues(locale);
      for (const inst of getInstruments(locale)) {
        expect(instClues[inst.id]?.build).toBeTruthy();
        expect(instClues[inst.id]?.tone).toBeTruthy();
      }

      const stClues = getStationClues(locale);
      for (const st of getStations(locale)) {
        expect(stClues[st.id]).toBeTruthy();
      }

      const questions = getQuizQuestions(locale);
      expect(questions).toHaveLength(10);
      for (const q of questions) {
        expect(q.options).toHaveLength(4);
        expect(q.options[q.answer]).toBeTruthy();
        expect(q.explain).toBeTruthy();
      }
    }
  });

  it("returns localized rank titles for VI, EN, and FR", () => {
    expect(rankFor(0, "vi")).toBe(UI_COPY.vi.pass.ranks[0]);
    expect(rankFor(400, "en")).toBe(UI_COPY.en.pass.ranks[3]);
    expect(rankFor(400, "fr")).toBe(UI_COPY.fr.pass.ranks[3]);
  });
});
