import { describe, expect, it } from "vitest";

import { instruments, stations } from "@/data/heritageData";
import { extractYouTubeId } from "@/lib/youtube";

describe("extractYouTubeId", () => {
  it("reads the id from a watch link", () => {
    expect(extractYouTubeId("http://www.youtube.com/watch?v=CL13X-8o4h0")).toBe("CL13X-8o4h0");
  });
  it("reads the id from short and embed links", () => {
    expect(extractYouTubeId("https://youtu.be/-SsMkMso9eY?t=3")).toBe("-SsMkMso9eY");
    expect(extractYouTubeId("https://www.youtube.com/embed/mEo5iHQifts")).toBe("mEo5iHQifts");
  });
  it("returns null for a link without a video", () => {
    expect(extractYouTubeId("https://www.youtube.com/")).toBeNull();
  });
  it("finds a video id for all 22 heritage entries", () => {
    const all = [...stations, ...instruments];
    expect(all).toHaveLength(22);
    for (const item of all) expect(extractYouTubeId(item.youtube), item.name).not.toBeNull();
  });
});
