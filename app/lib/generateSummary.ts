export function generateSummary(
  tool: string,
  recommendation: string,
  monthlySavings: number,
  annualSavings: number
) {
  if (monthlySavings > 0) {
    return `Your ${tool} configuration shows potential cost optimization opportunities. Based on the current setup, implementing the recommended changes could save approximately $${monthlySavings} per month and $${annualSavings} annually. ${recommendation}`;
  }

  return `Your current ${tool} setup appears reasonably optimized for your existing team size and usage patterns. At this time, there are no major cost-saving opportunities identified.`;
}