import { runAudit } from "../app/lib/auditEngine";

describe("runAudit", () => {

  test("ChatGPT Team with small seats suggests downgrade", () => {
    const result = runAudit(
      "ChatGPT",
      "Team",
      100,
      2,
      2
    );

    expect(result.monthlySavings).toBeGreaterThan(0);
  });

  test("Enterprise plan for small team suggests savings", () => {
    const result = runAudit(
      "ChatGPT",
      "Enterprise",
      1000,
      3,
      5
    );

    expect(result.monthlySavings).toBe(300);
  });

  test("Optimized setup gives zero savings", () => {
    const result = runAudit(
      "ChatGPT",
      "Team",
      500,
      10,
      20
    );

    expect(result.monthlySavings).toBe(0);
  });

});