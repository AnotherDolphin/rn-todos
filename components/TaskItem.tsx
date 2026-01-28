import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';
import { Task } from '@/types/task';

interface TaskItemProps {
  item: Task;
}

export function TaskItem({ item }: TaskItemProps) {
  return (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{item.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
