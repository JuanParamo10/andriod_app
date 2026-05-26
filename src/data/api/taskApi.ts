import { database } from '../database';
import Task from '../database/Task';

export interface DummyTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export const fetchAndSyncTasks = async () => {
  try {
    const response = await fetch('https://dummyjson.com/todos');
    const data = await response.json();
    const todos: DummyTodo[] = data.todos;

    await database.write(async () => {
      const taskCollection = database.get<Task>('tasks');
      
      for (const todo of todos) {
        // Simple insert (in a real app we'd use Watermelon sync API)
        await taskCollection.create(task => {
          task.title = todo.todo;
          task.completed = todo.completed;
        });
      }
    });
  } catch (error) {
    console.error('Failed to sync tasks from dummy API:', error);
  }
};

export const initializeDatabase = async () => {
  const taskCollection = database.get<Task>('tasks');
  const count = await taskCollection.query().fetchCount();
  
  if (count === 0) {
    console.log('Local DB empty. Fetching initial tasks...');
    await fetchAndSyncTasks();
  } else {
    console.log('Local DB has data. Skipping initial sync.');
  }
};

export const toggleTaskCompleted = async (task: Task) => {
  await database.write(async () => {
    await task.update(t => {
      t.completed = !t.completed;
    });
  });
};

export const updateTaskAttachment = async (task: Task, uri: string) => {
  await database.write(async () => {
    await task.update(t => {
      t.attachmentUri = uri;
    });
  });
};
