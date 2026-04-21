/**
 * Data helpers for the Savings Goal Planner.
 * In production, these would be API calls. For this exercise,
 * they read from the local JSON file.
 */
import goalsData from './goals.json';

export interface Milestone {
  id: string;
  name: string;
  percentage: number;
  reached: boolean;
}

export interface Contribution {
  id: string;
  amount: number;
  date: string;
  note?: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  category: 'emergency' | 'travel' | 'retirement' | 'home' | 'other';
  icon: string;
  createdAt: string;
  targetDate: string;
  isCompleted: boolean;
  contributions: Contribution[];
  milestones: Milestone[];
}

export interface GoalSummary {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  category: string;
  icon: string;
  targetDate: string;
  isCompleted: boolean;
}

export function getAllGoals(): SavingsGoal[] {
  return goalsData.goals as SavingsGoal[];
}

export function getGoalSummaries(): GoalSummary[] {
  return getAllGoals().map((g) => ({
    id: g.id,
    name: g.name,
    targetAmount: g.targetAmount,
    savedAmount: g.savedAmount,
    category: g.category,
    icon: g.icon,
    targetDate: g.targetDate,
    isCompleted: g.isCompleted,
  }));
}

export function getGoalById(id: string): SavingsGoal | undefined {
  return getAllGoals().find((g) => g.id === id);
}

/**
 * Formats a number as USD currency: 8750 → "$8,750"
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats an ISO date string: "2025-06-15" → "Jun 15, 2025"
 */
export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
