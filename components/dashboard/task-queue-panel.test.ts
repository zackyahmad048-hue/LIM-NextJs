import { describe, expect, it } from "vitest";
import { taskStatusVariant } from "./task-queue-panel";

describe("taskStatusVariant", () => {
  it("maps review states to info", () => {
    expect(taskStatusVariant("REVIEW")).toBe("info");
    expect(taskStatusVariant("PENDING_REVIEW")).toBe("info");
    expect(taskStatusVariant("Pending Review (VIDEO)")).toBe("info");
  });

  it("maps approved letters to success", () => {
    expect(taskStatusVariant("APPROVED")).toBe("success");
  });

  it("maps pending approval and severity to warning or danger", () => {
    expect(taskStatusVariant("Pending Approval")).toBe("warning");
    expect(taskStatusVariant("Evaluasi SEDANG")).toBe("warning");
    expect(taskStatusVariant("Evaluasi BERAT")).toBe("danger");
  });

  it("falls back to neutral for unknown statuses", () => {
    expect(taskStatusVariant("STATUS_BARU")).toBe("neutral");
  });
});
