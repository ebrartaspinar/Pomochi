import { useTasksStore } from '../../store/tasksStore';

beforeEach(() => {
  localStorage.clear();
  useTasksStore.setState({ tasks: [] });
});

describe('tasksStore', () => {
  describe('addTask', () => {
    it('adds a task with correct structure', () => {
      useTasksStore.getState().addTask('Study React');
      const tasks = useTasksStore.getState().tasks;
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Study React');
      expect(tasks[0].completed).toBe(false);
      expect(tasks[0].id).toBeTruthy();
      expect(tasks[0].createdAt).toBeGreaterThan(0);
    });

    it('adds new tasks to the front', () => {
      useTasksStore.getState().addTask('First');
      useTasksStore.getState().addTask('Second');
      const tasks = useTasksStore.getState().tasks;
      expect(tasks[0].title).toBe('Second');
      expect(tasks[1].title).toBe('First');
    });

    it('trims whitespace from title', () => {
      useTasksStore.getState().addTask('  Study  ');
      expect(useTasksStore.getState().tasks[0].title).toBe('Study');
    });

    it('rejects empty title', () => {
      useTasksStore.getState().addTask('');
      expect(useTasksStore.getState().tasks).toHaveLength(0);
    });

    it('rejects whitespace-only title', () => {
      useTasksStore.getState().addTask('   ');
      expect(useTasksStore.getState().tasks).toHaveLength(0);
    });

    it('rejects title exceeding max length', () => {
      useTasksStore.getState().addTask('a'.repeat(101));
      expect(useTasksStore.getState().tasks).toHaveLength(0);
    });
  });

  describe('removeTask', () => {
    it('removes a task by id', () => {
      useTasksStore.getState().addTask('Task 1');
      useTasksStore.getState().addTask('Task 2');
      const id = useTasksStore.getState().tasks[0].id;
      useTasksStore.getState().removeTask(id);
      expect(useTasksStore.getState().tasks).toHaveLength(1);
    });

    it('does nothing when id does not exist', () => {
      useTasksStore.getState().addTask('Task 1');
      useTasksStore.getState().removeTask('nonexistent');
      expect(useTasksStore.getState().tasks).toHaveLength(1);
    });
  });

  describe('toggleTask', () => {
    it('toggles task completed to true', () => {
      useTasksStore.getState().addTask('Task');
      const id = useTasksStore.getState().tasks[0].id;
      useTasksStore.getState().toggleTask(id);
      expect(useTasksStore.getState().tasks[0].completed).toBe(true);
    });

    it('toggles task completed back to false', () => {
      useTasksStore.getState().addTask('Task');
      const id = useTasksStore.getState().tasks[0].id;
      useTasksStore.getState().toggleTask(id);
      useTasksStore.getState().toggleTask(id);
      expect(useTasksStore.getState().tasks[0].completed).toBe(false);
    });
  });

  describe('clearCompleted', () => {
    it('removes only completed tasks', () => {
      useTasksStore.getState().addTask('Active');
      useTasksStore.getState().addTask('Done');
      const doneId = useTasksStore.getState().tasks[0].id;
      useTasksStore.getState().toggleTask(doneId);
      useTasksStore.getState().clearCompleted();
      const tasks = useTasksStore.getState().tasks;
      expect(tasks).toHaveLength(1);
      expect(tasks[0].title).toBe('Active');
    });

    it('does nothing when no tasks are completed', () => {
      useTasksStore.getState().addTask('Task 1');
      useTasksStore.getState().addTask('Task 2');
      useTasksStore.getState().clearCompleted();
      expect(useTasksStore.getState().tasks).toHaveLength(2);
    });

    it('removes all tasks when all are completed', () => {
      useTasksStore.getState().addTask('Task 1');
      useTasksStore.getState().addTask('Task 2');
      useTasksStore.getState().tasks.forEach(t => {
        useTasksStore.getState().toggleTask(t.id);
      });
      useTasksStore.getState().clearCompleted();
      expect(useTasksStore.getState().tasks).toHaveLength(0);
    });
  });
});
