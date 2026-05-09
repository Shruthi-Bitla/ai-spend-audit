export function runAudit(
  tool: string,
  plan: string,
  monthlySpend: number,
  seats: number,
  teamSize: number
) {
  let recommendation = "";
  let savings = 0;

  // CHATGPT
  if (tool === "ChatGPT") {

    if (plan === "Enterprise" && teamSize < 20) {
      recommendation =
        "ChatGPT Enterprise may be excessive for your team size. Team plan could significantly reduce costs.";

      savings = 300;
    }

    else if (plan === "Team" && seats <= 2) {
      recommendation =
        "ChatGPT Plus may provide enough functionality for a small team.";

      savings = 50;
    }

    else if (monthlySpend > 500 && seats < 10) {
      recommendation =
        "Your ChatGPT spending appears high relative to seat count. Consider reviewing API or enterprise usage.";

      savings = 120;
    }

    else {
      recommendation =
        "Your ChatGPT setup appears reasonably optimized for your current team size.";
    }
  }

  // CLAUDE
  else if (tool === "Claude") {

    if (plan === "Team" && teamSize < 5) {
      recommendation =
        "Claude Pro may offer enough capability without requiring Team pricing.";

      savings = 40;
    }

    else if (monthlySpend > 400) {
      recommendation =
        "Your Claude spending is relatively high. API optimization or usage limits may reduce costs.";

      savings = 90;
    }

    else {
      recommendation =
        "Claude usage appears cost-efficient for your current requirements.";
    }
  }

  // CURSOR
  else if (tool === "Cursor") {

    if (plan === "Business" && seats < 5) {
      recommendation =
        "Cursor Pro may be sufficient instead of Business for smaller engineering teams.";

      savings = 60;
    }

    else if (monthlySpend > 300) {
      recommendation =
        "Cursor spend is above expected range for your seat count. Review unused seats or premium usage.";

      savings = 80;
    }

    else {
      recommendation =
        "Cursor configuration appears reasonably optimized.";
    }
  }

  // GITHUB COPILOT
  else if (tool === "GitHub Copilot") {

    if (plan === "Enterprise" && teamSize < 15) {
      recommendation =
        "GitHub Copilot Business may provide adequate functionality at lower cost.";

      savings = 100;
    }

    else {
      recommendation =
        "Your GitHub Copilot configuration appears efficient.";
    }
  }

  // GEMINI
  else if (tool === "Gemini") {

    if (monthlySpend > 200) {
      recommendation =
        "Comparing Gemini usage against ChatGPT Team or Claude Pro pricing may uncover savings opportunities.";

      savings = 70;
    }

    else {
      recommendation =
        "Gemini usage appears reasonably optimized.";
    }
  }

  return {
    recommendation,
    monthlySavings: savings,
    annualSavings: savings * 12,
  };
}