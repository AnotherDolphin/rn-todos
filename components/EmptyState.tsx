import { StyleSheet, Text, View } from 'react-native';
import { colors } from '@/constants/colors';

export function EmptyState() {
  return (
    <View style={styles.emptyStateContainer}>
      <Text style={styles.emptyStateText}>No tasks yet</Text>
      <Text style={styles.emptyStateSubtext}>
        Add your first task above to get started!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
});
