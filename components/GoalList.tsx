/**
 * Task 2: Wire the Filters (~10 min)
 *
 * The tab buttons and goal cards render, but nothing is connected yet.
 * Follow the TODO comments to wire up filtering and search.
 */
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { GoalSummary, formatCurrency } from '../data/goal-helpers';

interface GoalListProps {
  goals: GoalSummary[];
}

const TABS = ['All', 'Active', 'Completed'] as const;

export default function GoalList({ goals }: GoalListProps) {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // TODO (2c): Replace this with real filter logic.
  // Chain the tab filter (All / Active / Completed) with the search filter
  // so both work together. "Active" means isCompleted === false,
  // "Completed" means isCompleted === true, "All" shows everything.
  // Search should match the goal name (case-insensitive).
  const filteredGoals = goals;

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Goals</Text>

      <View style={styles.tabRow}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            // TODO (2a): Add onPress to set the active tab.
            // Also apply styles.activeTab when this tab is selected.
            style={[styles.tab]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search goals..."
        placeholderTextColor="#8E8E93"
        value={searchQuery}
        // TODO (2b): Wire onChangeText to update searchQuery state.
      />

      {/* TODO (2d): Show the empty state when filteredGoals is empty.
          Render the emptyContainer View below instead of the FlatList. */}
      <FlatList
        data={filteredGoals}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.goalRow}>
            <Text style={styles.goalIcon}>{item.icon}</Text>
            <View style={styles.goalInfo}>
              <Text style={styles.goalName}>{item.name}</Text>
              <Text style={styles.goalCategory}>{item.category}</Text>
            </View>
            <View style={styles.goalRight}>
              <Text style={styles.goalAmount}>
                {formatCurrency(item.savedAmount)}
              </Text>
              <Text style={styles.goalTarget}>
                of {formatCurrency(item.targetAmount)}
              </Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />

      {/* Empty state — render this when there are no matching goals */}
      {/*
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No goals found</Text>
        <Text style={styles.emptySubtext}>
          Try a different search or filter
        </Text>
      </View>
      */}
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
    marginBottom: 12,
  },
  tabRow: {
    flexDirection: 'row',
    marginBottom: 12,
    gap: 8,
  },
  tab: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: '#F2F2F7',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#8E8E93',
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  searchInput: {
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#000',
    marginBottom: 12,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  goalIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  goalInfo: {
    flex: 1,
  },
  goalName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
  },
  goalCategory: {
    fontSize: 13,
    color: '#8E8E93',
    textTransform: 'capitalize',
    marginTop: 2,
  },
  goalRight: {
    alignItems: 'flex-end',
  },
  goalAmount: {
    fontSize: 15,
    fontWeight: '600',
    color: '#000',
  },
  goalTarget: {
    fontSize: 12,
    color: '#8E8E93',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E5EA',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
});
