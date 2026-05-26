import React, { useEffect, useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ActivityIndicator, NativeModules } from 'react-native';
import { AvatarView } from '../components/AvatarView';
import { useTaskStore } from '../store/taskStore';
import TaskList from '../components/TaskList';
import { database } from '../../data/database';
import Task from '../../data/database/Task';
import { Q } from '@nozbe/watermelondb';
import { initializeDatabase, fetchAndSyncTasks, updateTaskAttachment } from '../../data/api/taskApi';

const FILTERS = ['Todas', 'Pendientes', 'Completadas'] as const;

export default function HomeScreen() {
  const { filter, setFilter } = useTaskStore();
  const [initializing, setInitializing] = useState(true);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    const init = async () => {
      await initializeDatabase();
      setInitializing(false);
    };
    init();
  }, []);

  const handleRefresh = async () => {
    setSyncing(true);
    await fetchAndSyncTasks();
    setSyncing(false);
  };

  const taskQuery = useMemo(() => {
    const tasks = database.get<Task>('tasks');
    switch (filter) {
      case 'Completadas':
        return tasks.query(Q.where('completed', true));
      case 'Pendientes':
        return tasks.query(Q.where('completed', false));
      case 'Todas':
      default:
        return tasks.query();
    }
  }, [filter]);

  const handleAttachPhoto = async (task: Task) => {
    try {
      const uri = await NativeModules.CameraModule.takePhoto();
      if (uri) {
        await updateTaskAttachment(task, uri);
      }
    } catch (e) {
      console.log('Camera cancelled or error:', e);
    }
  };

  if (initializing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={styles.loadingText}>Inicializando Base de Datos...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Mis Tareas</Text>
          <Text style={styles.headerSubtitle}>Offline-First</Text>
        </View>
        <View style={styles.avatarPlaceholder}>
          <AvatarView name="Juan Paramo" style={{ width: 44, height: 44 }} />
        </View>
      </View>

      <View style={styles.filtersContainer}>
        {FILTERS.map(f => (
          <TouchableOpacity 
            key={f}
            style={[styles.filterButton, filter === f && styles.filterButtonActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.refreshContainer}>
        <TouchableOpacity style={styles.refreshButton} onPress={handleRefresh} disabled={syncing}>
          <Text style={styles.refreshText}>{syncing ? 'Sincronizando...' : 'Pull to Refresh (Simulado)'}</Text>
        </TouchableOpacity>
      </View>

      <TaskList taskQuery={taskQuery} onAttachPhoto={handleAttachPhoto} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 16,
    color: '#64748b',
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '500',
    marginTop: 2,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6366f1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    backgroundColor: '#e2e8f0',
  },
  filterButtonActive: {
    backgroundColor: '#0f172a',
  },
  filterText: {
    color: '#475569',
    fontWeight: '600',
    fontSize: 14,
  },
  filterTextActive: {
    color: '#fff',
  },
  refreshContainer: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  refreshButton: {
    paddingVertical: 6,
  },
  refreshText: {
    color: '#6366f1',
    fontWeight: '600',
    fontSize: 14,
  },
});
