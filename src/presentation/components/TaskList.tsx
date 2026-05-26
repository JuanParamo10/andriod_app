import React from 'react';
import { FlatList, StyleSheet, View, Text } from 'react-native';
import withObservables from '@nozbe/with-observables';
import TaskItem from './TaskItem';
import Task from '../../data/database/Task';

interface Props {
  tasks: Task[];
  onAttachPhoto: (task: Task) => void;
}

const TaskList = ({ tasks, onAttachPhoto }: Props) => {
  if (tasks.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No hay tareas para mostrar.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={tasks}
      keyExtractor={item => item.id}
      renderItem={({ item }) => <TaskItem task={item} onAttachPhoto={onAttachPhoto} />}
      contentContainerStyle={styles.listContent}
    />
  );
};

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 24,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});

const enhance = withObservables(['taskQuery'], ({ taskQuery }) => ({
  tasks: taskQuery.observe(),
}));

export default enhance(TaskList);
