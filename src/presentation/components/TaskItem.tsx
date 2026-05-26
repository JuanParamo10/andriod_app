import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import withObservables from '@nozbe/with-observables';
import Task from '../../data/database/Task';
import { toggleTaskCompleted } from '../../data/api/taskApi';

interface Props {
  task: Task;
  onAttachPhoto: (task: Task) => void;
}

const TaskItem = ({ task, onAttachPhoto }: Props) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.checkboxContainer} 
        onPress={() => toggleTaskCompleted(task)}
        activeOpacity={0.7}
      >
        <View style={[styles.checkbox, task.completed && styles.checkboxCompleted]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={[styles.title, task.completed && styles.titleCompleted]}>
          {task.title}
        </Text>
      </TouchableOpacity>
      
      <View style={styles.rightActions}>
        {task.attachmentUri ? (
          <Image source={{ uri: task.attachmentUri }} style={styles.thumbnail} />
        ) : (
          <TouchableOpacity 
            style={styles.photoButton} 
            onPress={() => onAttachPhoto(task)}
          >
            <Text style={styles.photoButtonText}>📷</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#6366f1',
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#6366f1',
  },
  checkmark: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  title: {
    fontSize: 16,
    color: '#333',
    flexShrink: 1,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  rightActions: {
    marginLeft: 12,
  },
  photoButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoButtonText: {
    fontSize: 16,
  },
  thumbnail: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
});

const enhance = withObservables(['task'], ({ task }: { task: Task }) => ({
  task,
}));

export default enhance(TaskItem);
