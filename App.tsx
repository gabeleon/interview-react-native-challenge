import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  Platform,
  ScrollView,
} from 'react-native';
import GoalCard from './components/GoalCard';
import GoalList from './components/GoalList';
import AddContribution from './components/AddContribution';
import MilestoneList from './components/MilestoneList';
import GoalDetail from './components/GoalDetail';
import { getAllGoals, getGoalSummaries } from './data/goal-helpers';

const goals = getAllGoals();
const summaries = getGoalSummaries();
const firstGoal = goals[0];
const secondGoal = goals[1];

const TASKS = [
  { title: 'Task 1: Fix the Bugs', file: 'components/GoalCard.tsx', time: '~5 min' },
  { title: 'Task 2: Wire the Filters', file: 'components/GoalList.tsx', time: '~10 min' },
  { title: 'Task 3: Build the Form', file: 'components/AddContribution.tsx', time: '~10 min' },
  { title: 'Task 4: Build This Component', file: 'components/MilestoneList.tsx', time: '~5 min' },
  { title: 'Task 5: Review & Improve', file: 'components/GoalDetail.tsx', time: '~20 min' },
];

export default function App() {
  const [currentTask, setCurrentTask] = useState(0);

  const task = TASKS[currentTask];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Interview Challenge</Text>
          <Text style={styles.subtitle}>
            See README.md for instructions. Edit only files in components/
          </Text>
          <Text style={styles.progress}>
            Task {currentTask + 1} of {TASKS.length}
          </Text>
        </View>

        <View style={styles.taskHeader}>
          <Text style={styles.taskTitle}>{task.title}</Text>
          <Text style={styles.taskFile}>
            File: {task.file} ({task.time})
          </Text>
        </View>

        <View style={styles.nav}>
          <TouchableOpacity
            onPress={() => setCurrentTask(currentTask - 1)}
            disabled={currentTask === 0}
            style={[styles.navButton, currentTask === 0 && styles.navButtonDisabled]}
          >
            <Text style={[styles.navButtonText, currentTask === 0 && styles.navButtonTextDisabled]}>
              ← Previous
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setCurrentTask(currentTask + 1)}
            disabled={currentTask === TASKS.length - 1}
            style={[
              styles.navButton,
              currentTask === TASKS.length - 1 && styles.navButtonDisabled,
            ]}
          >
            <Text
              style={[
                styles.navButtonText,
                currentTask === TASKS.length - 1 && styles.navButtonTextDisabled,
              ]}
            >
              Next →
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.componentWrapper}>
          {currentTask === 0 && (
            <ScrollView>
              <GoalCard
                id={firstGoal.id}
                name={firstGoal.name}
                icon={firstGoal.icon}
                savedAmount={firstGoal.savedAmount}
                targetAmount={firstGoal.targetAmount}
                category={firstGoal.category}
                targetDate={firstGoal.targetDate}
                isCompleted={firstGoal.isCompleted}
              />
              <GoalCard
                id={secondGoal.id}
                name={secondGoal.name}
                icon={secondGoal.icon}
                savedAmount={secondGoal.savedAmount}
                targetAmount={secondGoal.targetAmount}
                category={secondGoal.category}
                targetDate={secondGoal.targetDate}
                isCompleted={secondGoal.isCompleted}
              />
            </ScrollView>
          )}

          {currentTask === 1 && <GoalList goals={summaries} />}

          {currentTask === 2 && (
            <AddContribution
              goalId={firstGoal.id}
              goalName={firstGoal.name}
            />
          )}

          {currentTask === 3 && (
            <MilestoneList
              milestones={firstGoal.milestones}
              currentProgress={Math.round(
                (firstGoal.savedAmount / firstGoal.targetAmount) * 100
              )}
            />
          )}

          {currentTask === 4 && <GoalDetail goal={firstGoal} />}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000',
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  progress: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4,
  },
  taskHeader: {
    marginBottom: 12,
  },
  taskTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  taskFile: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 2,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  navButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D1D6',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navButtonText: {
    fontSize: 15,
    color: '#007AFF',
    fontWeight: '500',
  },
  navButtonTextDisabled: {
    color: '#8E8E93',
  },
  componentWrapper: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
});
