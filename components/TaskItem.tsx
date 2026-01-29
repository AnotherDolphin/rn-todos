import { StyleSheet, Text, View, Image, Pressable } from 'react-native'
import { colors } from '@/constants/colors'
import { Task } from '@/types/task'
import { Checkbox } from './Checkbox'

interface TaskItemProps {
  item: Task
  markAsComplete: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskItem({ item, markAsComplete, onDelete }: TaskItemProps) {
  return (
    <View style={[styles.taskItem, item.completed && styles.taskItemCompleted]}>
      <Checkbox
        checked={item.completed}
        onToggle={() => markAsComplete(item.id)}
      />
      <Text
        style={[styles.taskText, item.completed && styles.taskTextCompleted]}
      >
        {item.description}
      </Text>
      <Pressable onPress={() => onDelete(item.id)} >
        <Image
          source={require('@/assets/images/delete.png')}
          style={styles.deleteIcon}
        />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  taskItemCompleted: {
    backgroundColor: colors.background,
    borderColor: colors.borderLight,
    opacity: 0.7,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    opacity: 0.6,
    color: colors.textSecondary,
  },
  deleteIcon: {
    width: 24,
    height: 24,
    opacity: 0.6,
  },
})
