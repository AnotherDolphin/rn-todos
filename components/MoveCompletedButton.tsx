import { Pressable, StyleSheet, Text } from 'react-native'
import { colors } from '@/constants/colors'

interface MoveCompletedButtonProps {
  onPress: () => void
}

export function MoveCompletedButton({ onPress }: MoveCompletedButtonProps) {
  return (
    <Pressable style={styles.floatingButton} onPress={onPress}>
      <Text style={styles.floatingButtonText}>Move completed to bottom</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingButtonText: {
    color: colors.primaryText,
    fontSize: 16,
    fontWeight: '600',
  },
})
