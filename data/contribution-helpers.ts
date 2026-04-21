/**
 * Simulates an API for saving contributions.
 *
 * - Most goals accept contributions after a ~1s delay.
 * - Contributing to "goal-travel-02" (Budget Bali Trip) always fails,
 *   simulating a server error. Use this to test error handling.
 */

export function submitContribution(
  goalId: string,
  amount: number,
  note?: string
): Promise<{ success: boolean; contributionId: string }> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (goalId === 'goal-travel-02') {
        reject(new Error('Server error: unable to save contribution'));
      } else {
        resolve({
          success: true,
          contributionId: `contrib-${Date.now()}`,
        });
      }
    }, 1000 + Math.random() * 500);
  });
}
