import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { theme } from '../theme/theme';
import { useAuthStore } from '../store/useAuthStore';

export default function HomeScreen() {
  const { user } = useAuthStore();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <Animated.View entering={FadeInUp.duration(600).springify()} style={styles.header}>
          <View>
            <Text style={styles.greeting}>Ready to focus,</Text>
            <Text style={styles.username}>@{user?.user_metadata?.username || 'user'}</Text>
          </View>
          <View style={styles.streakBadge}>
            <Text style={styles.streakIcon}>🔥</Text>
            <Text style={styles.streakCount}>0 Days</Text>
          </View>
        </Animated.View>

        {/* Primary CTA */}
        <Animated.View entering={FadeInUp.duration(600).delay(200).springify()} style={styles.ctaContainer}>
          <TouchableOpacity style={styles.startButton}>
            <Text style={styles.startButtonText}>START SESSION</Text>
          </TouchableOpacity>
          <Text style={styles.partnerStatus}>Waiting for partner...</Text>
        </Animated.View>

        {/* Recent Activity */}
        <Animated.View entering={FadeInUp.duration(600).delay(400).springify()} style={styles.activitySection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No sessions yet.</Text>
            <Text style={styles.emptyStateSubtext}>Start your first session to build your streak!</Text>
          </View>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.void,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 48,
  },
  greeting: {
    ...theme.typography.body,
    color: theme.colors.secondary,
  },
  username: {
    ...theme.typography.display,
    color: '#FFF',
    fontSize: 28,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: theme.layout.borderRadius.pill,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
  },
  streakIcon: {
    fontSize: 16,
    marginRight: 4,
  },
  streakCount: {
    ...theme.typography.label,
    color: theme.colors.electric,
  },
  ctaContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  startButton: {
    backgroundColor: theme.colors.electric,
    width: '100%',
    aspectRatio: 1, // Make it a circle
    maxHeight: 250,
    borderRadius: 125,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.colors.electric,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    marginBottom: 16,
  },
  startButtonText: {
    ...theme.typography.display,
    color: theme.colors.void,
    fontSize: 32,
    letterSpacing: 1,
  },
  partnerStatus: {
    ...theme.typography.body,
    color: theme.colors.muted,
  },
  activitySection: {
    flex: 1,
  },
  sectionTitle: {
    ...theme.typography.heading,
    color: '#FFF',
    marginBottom: 16,
  },
  emptyState: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.layout.borderRadius.card,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    ...theme.typography.heading,
    color: theme.colors.secondary,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    ...theme.typography.body,
    color: theme.colors.muted,
    textAlign: 'center',
  },
});
