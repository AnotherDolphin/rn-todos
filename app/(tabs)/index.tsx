import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useColorScheme } from '@/hooks/use-color-scheme'
import { useThemeColor } from '@/hooks/use-theme-color'
import { useState } from 'react'
import {
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  TextInput,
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
  const colorScheme = useColorScheme()

  const textColor = useThemeColor({}, 'text')
  const iconColor = useThemeColor({}, 'icon')
  const tintColor = useThemeColor({}, 'tint')
  const backgroundColor = useThemeColor({}, 'background')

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
    <ThemedView style={styles.taskItem}>
      <ThemedText>{item.description}</ThemedText>
    </ThemedView>
  )

  const renderEmptyState = () => (
    <ThemedView style={styles.emptyStateContainer}>
      <ThemedText type='subtitle' style={styles.emptyStateText}>
        No tasks yet
      </ThemedText>
      <ThemedText style={styles.emptyStateSubtext}>
        Add your first task above to get started!
      </ThemedText>
    </ThemedView>
  )

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText type='title'>My Tasks</ThemedText>
      </ThemedView>

      <ThemedView style={styles.inputSection}>
        <TextInput
          style={[
            styles.input,
            {
              color: textColor,
              borderColor: iconColor,
              backgroundColor: backgroundColor,
            },
          ]}
          value={inputValue}
          onChangeText={setInputValue}
          onSubmitEditing={handleAddTask}
          returnKeyType='done'
          blurOnSubmit={true}
          placeholder='What needs to be done?'
          placeholderTextColor={iconColor}
        />
        <Pressable
          style={[
            styles.addButton,
            { backgroundColor: tintColor, borderColor: tintColor },
          ]}
          onPress={handleAddTask}
        >
          <ThemedText
            style={[
              styles.addButtonText,
              { color: colorScheme === 'dark' ? '#11181C' : '#fff' },
            ]}
          >
            Add Task
          </ThemedText>
        </Pressable>
      </ThemedView>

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
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  inputSection: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  addButton: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  taskList: {
    flex: 1,
  },
  taskItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyStateText: {
    marginBottom: 8,
    opacity: 0.6,
  },
  emptyStateSubtext: {
    opacity: 0.5,
    textAlign: 'center',
  },
})
