import { FlatList, StyleSheet } from 'react-native'
import { TaskItem } from './TaskItem'
import { MoveCompletedButton } from './MoveCompletedButton'
import { Task } from '@/types/task'

interface TaskListProps {
  tasks: Task[]
  onMarkComplete: (id: string) => void
  onDelete: (id: string) => void
  onMoveToBottom: () => void
}

export function TaskList({ tasks, onMarkComplete, onDelete, onMoveToBottom }: TaskListProps) {
  const needsReordering = tasks.some((task, index) => {
    // only if there's completed tasks above any uncomplete task
    return !task.completed && tasks.slice(0, index).some(t => t.completed)
  })

  return (
    <>
      <FlatList
        data={tasks}
        renderItem={({ item }) => (
          <TaskItem
            item={item}
            markAsComplete={onMarkComplete}
            onDelete={onDelete}
          />
        )}
        keyExtractor={item => item.id}
        style={styles.taskList}
      />

      {needsReordering && (
        <MoveCompletedButton onPress={onMoveToBottom} />
      )}
    </>
  )
}

const styles = StyleSheet.create({
  taskList: {
    flex: 1,
  },
})
