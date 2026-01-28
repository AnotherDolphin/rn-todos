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

interface Task {
  id: string
  description: string
  createdAt: number
  completed: boolean
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [inputValue, setInputValue] = useState<string>('')

  const handleAddTask = () => {
    const trimmedValue = inputValue.trim()

    if (!trimmedValue) {
      return
    }

    const newTask: Task = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      description: trimmedValue,
      createdAt: Date.now(),
      completed: false,
    }

    setTasks(prev => [newTask, ...prev])
    setInputValue('')
    Keyboard.dismiss()
  }

  const renderTask = ({ item }: { item: Task }) => (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{item.description}</Text>
    </View>
  )

  const renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <Text style={styles.emptyStateText}>No tasks yet</Text>
      <Text style={styles.emptyStateSubtext}>
        Add your first task above to get started!
      </Text>
    </View>
  )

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
        renderEmptyState()
      ) : (
        <FlatList
          data={tasks}
          renderItem={renderTask}
          keyExtractor={item => item.id}
          style={styles.taskList}
        />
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
  taskItem: {
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  taskText: {
    fontSize: 16,
    color: colors.text,
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: colors.textTertiary,
    textAlign: 'center',
  },
})
