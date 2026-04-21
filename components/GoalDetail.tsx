/**
 * Task 5: Review & Improve (~20 min)
 *
 * This detail screen works on the happy path, but has issues across three
 * categories: performance, accessibility, and error handling.
 *
 * Review the code, identify problems, and fix as many as you can.
 * There are no TODO comments — finding the issues is part of the task.
 */
import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {
  SavingsGoal,
  Contribution,
  formatCurrency,
  formatDate,
} from '../data/goal-helpers';
import { submitContribution } from '../data/contribution-helpers';

const COLORS = {
  primary: '#007AFF',
  success: '#34C759',
  error: '#FF3B30',
  background: '#F2F2F7',
  border: '#E5E5EA',
  secondaryText: '#8E8E93',
  text: '#000000',
  white: '#FFFFFF',
};

interface GoalDetailProps {
  goal: SavingsGoal;
}

export default function GoalDetail({ goal }: GoalDetailProps) {
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [quickAmount, setQuickAmount] = useState('');
  const [quickNote, setQuickNote] = useState('');

  const progress = Math.min(
    (goal.savedAmount / goal.targetAmount) * 100,
    100
  );

  useEffect(() => {
    setContributions(goal.contributions);
  }, []);

  const handleQuickAdd = async () => {
    const parsed = parseFloat(quickAmount);
    if (isNaN(parsed) || parsed <= 0) return;

    const result = await submitContribution(goal.id, parsed, quickNote || undefined);

    const newContribution: Contribution = {
      id: result.contributionId,
      amount: parsed,
      date: new Date().toISOString().split('T')[0],
      note: quickNote || undefined,
    };

    setContributions([newContribution, ...contributions]);
    setQuickAmount('');
    setQuickNote('');
  };

  const renderContribution = ({ item, index }: { item: Contribution; index: number }) => {
    return (
      <View style={{ padding: 12, borderBottomWidth: 1, borderBottomColor: '#E5E5EA' }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#000000' }}>
            {formatCurrency(item.amount)}
          </Text>
          <Text style={{ fontSize: 13, color: '#8E8E93' }}>
            {formatDate(item.date)}
          </Text>
        </View>
        {item.note && (
          <Text style={{ fontSize: 13, color: '#8E8E93', marginTop: 4 }}>
            {item.note}
          </Text>
        )}
      </View>
    );
  };

  return (
    <FlatList
      data={contributions}
      keyExtractor={(_, index) => String(index)}
      renderItem={renderContribution}
      ListHeaderComponent={
        <View>
          {/* Progress Ring Section */}
          <View style={styles.progressSection}>
            <View style={styles.progressRing}>
              <Text style={styles.progressPercent}>
                {Math.round(progress)}%
              </Text>
            </View>
            <Text style={styles.progressLabel}>saved</Text>
          </View>

          {/* Goal Info */}
          <View style={styles.infoSection}>
            <Text style={styles.goalName}>
              {goal.icon} {goal.name}
            </Text>
            <Text style={styles.goalAmounts}>
              {formatCurrency(goal.savedAmount)} of{' '}
              {formatCurrency(goal.targetAmount)}
            </Text>
            <Text style={{ fontSize: 13, color: '#8E8E93', marginTop: 4 }}>
              Target: {formatDate(goal.targetDate)}
            </Text>
          </View>

          {/* Quick Add Form */}
          <View style={styles.quickAddSection}>
            <Text style={styles.sectionTitle}>Quick Add</Text>
            <TextInput
              style={styles.quickInput}
              placeholder="Amount"
              placeholderTextColor="#8E8E93"
              keyboardType="decimal-pad"
              value={quickAmount}
              onChangeText={setQuickAmount}
            />
            <TextInput
              style={styles.quickInput}
              placeholder="Note (optional)"
              placeholderTextColor="#8E8E93"
              value={quickNote}
              onChangeText={setQuickNote}
            />
            <View
              onTouchEnd={handleQuickAdd}
              style={styles.quickAddButton}
            >
              <Text style={styles.quickAddButtonText}>Add</Text>
            </View>
          </View>

          {/* Milestones */}
          <View style={styles.milestonesSection}>
            <Text style={styles.sectionTitle}>Milestones</Text>
            {goal.milestones.map((ms) => (
              <View key={ms.id} style={styles.milestoneRow}>
                <Text style={styles.milestoneIcon}>
                  {ms.reached ? '✓' : '○'}
                </Text>
                <Text
                  style={[
                    styles.milestoneName,
                    ms.reached && { color: '#34C759' },
                  ]}
                >
                  {ms.name}
                </Text>
                <Text style={{ fontSize: 13, color: '#8E8E93' }}>
                  {ms.percentage}%
                </Text>
              </View>
            ))}
          </View>

          {/* Contributions Header */}
          <Text style={[styles.sectionTitle, { marginHorizontal: 16, marginTop: 16 }]}>
            Contribution History
          </Text>
        </View>
      }
      ListEmptyComponent={
        <View style={styles.emptyContributions}>
          <Text style={styles.emptyText}>No contributions yet</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  progressSection: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  progressRing: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 6,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  progressPercent: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
  },
  progressLabel: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 6,
  },
  infoSection: {
    alignItems: 'center',
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    marginHorizontal: 16,
  },
  goalName: {
    fontSize: 22,
    fontWeight: '700',
    color: COLORS.text,
  },
  goalAmounts: {
    fontSize: 16,
    color: COLORS.secondaryText,
    marginTop: 4,
  },
  quickAddSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 10,
  },
  quickInput: {
    backgroundColor: COLORS.background,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  quickAddButton: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  quickAddButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: '600',
  },
  milestonesSection: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 8,
  },
  milestoneIcon: {
    fontSize: 16,
    width: 24,
    textAlign: 'center',
  },
  milestoneName: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  emptyContributions: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.secondaryText,
  },
});
