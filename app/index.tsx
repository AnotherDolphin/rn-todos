import { colors } from '@/constants/colors'
import { useState } from 'react'
import {
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { TaskItem } from '@/components/TaskItem'
import { EmptyState } from '@/components/EmptyState'
import { MoveCompletedButton } from '@/components/MoveCompletedButton'
import { Task } from '@/types/task'

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputValue, setInputValue] = useState<string>('')

  const newTask = (description: string): Task => ({
    id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    description,
    createdAt: Date.now(),
    completed: false,
  })

  const handleAddTask = () => {
    const trimmedValue = inputValue.trim()
    if (!trimmedValue) return

    setTasks(prev => [newTask(trimmedValue), ...prev])
    setInputValue('')
    Keyboard.dismiss()
  }

  const handleTaskComplete = (taskId: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === taskId
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
  }

  const handleMoveCompletedToBottom = () => {
    setTasks(prev => {
      const incomplete = prev.filter(task => !task.completed)
      const completed = prev.filter(task => task.completed)
      return [...incomplete, ...completed]
    })
  }

  const needsReordering = tasks.some((task, index) => {
    // only if there's completed tasks above any uncomplete task
    return !task.completed && tasks.slice(0, index).some(t => t.completed)
  })

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tasks</Text>
      </View>

      <View style={styles.inputSection}>
        <TextInput
          style={styles.input}
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={handleAddTask}
          returnKeyType='done'
          blurOnSubmit={true}
          placeholder='What needs to be done?'
          placeholderTextColor={colors.textTertiary}
        />
        <Pressable style={styles.addButton} onPress={handleAddTask}>
          <Text style={styles.addButtonText}>Add Task</Text>
        </Pressable>
      </View>

      {tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={tasks}
          renderItem={({ item }) => <TaskItem item={item} markAsComplete={handleTaskComplete} onDelete={handleDeleteTask} />}
          keyExtractor={item => item.id}
          style={styles.taskList}
        />
      )}

      {needsReordering && (
        <MoveCompletedButton onPress={handleMoveCompletedToBottom} />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  inputSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    height: 48,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.text,
  },
  addButton: {
    height: 48,
    paddingHorizontal: 20,
    backgroundColor: colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.primaryText,
    fontSize: 16,
    fontWeight: '600',
  },
  taskList: {
    flex: 1,
  },
})
