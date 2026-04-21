/**
 * Task 4: Build From Scratch (~5 min)
 *
 * Build a milestone tracker. The props, types, and styles are already defined.
 * Implement the rendering logic using the TODO comments as a guide.
 */
import { View, Text, StyleSheet } from 'react-native';
import { Milestone } from '../data/goal-helpers';

interface MilestoneListProps {
  milestones: Milestone[];
  currentProgress: number; // 0–100
}

export default function MilestoneList({ milestones, currentProgress }: MilestoneListProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Milestones</Text>
      <Text style={styles.subheading}>Progress: {currentProgress}%</Text>

      {/* TODO (4a): Render each milestone as a row.
          - Reached milestones: show "✓" icon, green text, use styles.rowReached
          - The next unreached milestone (first where reached === false):
            highlight it with styles.rowHighlighted
          - Remaining unreached milestones: show "🔒" icon, dimmed text, use styles.unreached
          Use the pre-defined styles below: row, milestoneIcon, milestoneInfo,
          milestoneName, milestonePercent, etc. */}

      {/* TODO (4b): Handle the empty state — if milestones array is empty,
          show a message using styles.empty and styles.emptyText. */}

      <Text style={styles.placeholder}>Build the milestone list here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  subheading: {
    fontSize: 14,
    color: '#8E8E93',
    marginBottom: 16,
  },
  placeholder: {
    fontSize: 14,
    color: '#8E8E93',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  rowHighlighted: {
    backgroundColor: '#EBF5FF',
    borderColor: '#007AFF',
  },
  rowReached: {
    backgroundColor: '#E8F5E9',
    borderColor: '#34C759',
  },
  milestoneIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 28,
    textAlign: 'center',
  },
  milestoneInfo: {
    flex: 1,
  },
  milestoneName: {
    fontSize: 15,
    fontWeight: '500',
    color: '#000',
  },
  milestonePercent: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  unreached: {
    opacity: 0.5,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 15,
    color: '#8E8E93',
  },
});
