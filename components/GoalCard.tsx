/**
 * Task 1: Fix the Bugs (~5 min)
 *
 * This savings goal card has 3 bugs. Look at the rendered cards on screen,
 * compare what you see to what the code should produce, and fix each bug.
 *
 * Hints:
 *  - 1a: The progress bar width looks wrong
 *  - 1b: Two labels are showing each other's data
 *  - 1c: A badge appears when it shouldn't
 */
import { View, Text, StyleSheet } from 'react-native';
import { formatCurrency, formatDate } from '../data/goal-helpers';

interface GoalCardProps {
  id: string;
  name: string;
  icon: string;
  savedAmount: number;
  targetAmount: number;
  category: string;
  targetDate: string;
  isCompleted: boolean;
}

export default function GoalCard({
  name,
  icon,
  savedAmount,
  targetAmount,
  category,
  targetDate,
  isCompleted,
}: GoalCardProps) {
  {/* Bug 1a: progress calculation is inverted */}
  const progress = Math.min((targetAmount / savedAmount) * 100, 100);

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <Text style={styles.icon}>{icon}</Text>
        <View style={styles.nameColumn}>
          <Text style={styles.name}>{name}</Text>
          {/* Bug 1b: category and targetDate are swapped */}
          <Text style={styles.category}>{formatDate(targetDate)}</Text>
        </View>
      </View>

      <View style={styles.progressBarBackground}>
        <View style={[styles.progressBarFill, { width: `${progress}%` }]} />
      </View>

      <View style={styles.amountRow}>
        <Text style={styles.savedAmount}>{formatCurrency(savedAmount)}</Text>
        <Text style={styles.targetAmount}>of {formatCurrency(targetAmount)}</Text>
        <Text style={styles.percentText}>{Math.round(progress)}%</Text>
      </View>

      {/* Bug 1b (continued): this shows category instead of formatted date */}
      <Text style={styles.targetDate}>Target: {category}</Text>

      {/* Bug 1c: completed badge always shows — missing conditional */}
      <View style={styles.completedBadge}>
        <Text style={styles.completedText}>Completed ✓</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 32,
    marginRight: 12,
  },
  nameColumn: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  category: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
    textTransform: 'capitalize',
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 4,
  },
  savedAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  targetAmount: {
    fontSize: 14,
    color: '#8E8E93',
    marginLeft: 4,
  },
  percentText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginLeft: 'auto',
  },
  targetDate: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4,
  },
  completedBadge: {
    marginTop: 8,
    backgroundColor: '#34C759',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
  },
  completedText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
});
