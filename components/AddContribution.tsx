/**
 * Task 3: Build the Form (~10 min)
 *
 * The form UI is here but the logic is incomplete. Follow the TODO comments
 * to add validation, status management, and proper form behavior.
 */
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { submitContribution } from '../data/contribution-helpers';

interface AddContributionProps {
  goalId: string;
  goalName: string;
}

export default function AddContribution({ goalId, goalName }: AddContributionProps) {
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async () => {
    // TODO (3a): Validate the amount before submitting.
    // It must be a positive number. If invalid, set status to 'error'
    // and return early. (The error feedback view below will show.)

    // TODO (3b): Set status to 'loading', then call submitContribution.
    // On success set status to 'success'. On failure set status to 'error'.
    try {
      await submitContribution(goalId, parseFloat(amount), note || undefined);
    } catch {
      // handle error
    }

    // TODO (3d): On success, clear the amount and note fields.
    // On error, keep the values so the user can retry.
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Add Contribution</Text>
      <Text style={styles.subheading}>Contributing to {goalName}</Text>

      <Text style={styles.label}>Amount ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="0.00"
        placeholderTextColor="#8E8E93"
        keyboardType="decimal-pad"
        value={amount}
        onChangeText={setAmount}
      />

      <Text style={styles.label}>Note (optional)</Text>
      <TextInput
        style={[styles.input, styles.noteInput]}
        placeholder="What's this for?"
        placeholderTextColor="#8E8E93"
        value={note}
        onChangeText={setNote}
        multiline
      />

      {/* TODO (3c): Disable this button when status is 'loading'. */}
      <TouchableOpacity
        style={styles.submitButton}
        onPress={handleSubmit}
      >
        <Text style={styles.submitButtonText}>Save Contribution</Text>
      </TouchableOpacity>

      {/* Feedback views — these are pre-styled, just need the right status */}
      {status === 'loading' && (
        <View style={styles.feedback}>
          <ActivityIndicator color="#007AFF" />
          <Text style={styles.feedbackText}>Saving...</Text>
        </View>
      )}

      {status === 'success' && (
        <View style={[styles.feedback, styles.successFeedback]}>
          <Text style={styles.successText}>Contribution saved!</Text>
        </View>
      )}

      {status === 'error' && (
        <View style={[styles.feedback, styles.errorFeedback]}>
          <Text style={styles.errorText}>
            Something went wrong. Check the amount and try again.
          </Text>
        </View>
      )}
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
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  noteInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 4,
  },
  submitButtonDisabled: {
    opacity: 0.5,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  feedback: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    padding: 12,
    borderRadius: 10,
    backgroundColor: '#F2F2F7',
    gap: 8,
  },
  feedbackText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  successFeedback: {
    backgroundColor: '#E8F5E9',
  },
  successText: {
    fontSize: 14,
    color: '#34C759',
    fontWeight: '500',
  },
  errorFeedback: {
    backgroundColor: '#FDECEA',
  },
  errorText: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '500',
  },
});
