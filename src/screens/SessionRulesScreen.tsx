import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { theme } from '../theme/theme';

const GRACE_PERIODS = [15, 30, 60];

export default function SessionRulesScreen() {
  const navigation = useNavigation();
  const [selectedGracePeriod, setSelectedGracePeriod] = useState(30);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInRight.duration(600).springify()}>
          <Text style={styles.title}>Session Rules</Text>
          <Text style={styles.subtitle}>
            To keep you accountable, DuoStudy enforces strict rules during active sessions.
          </Text>

          <View style={styles.rulesList}>
            <RuleItem 
              title="Breaches" 
              description="Opening a distracting app will trigger a breach alert to your partner."
              icon="!"
              delay={200}
            />
            <RuleItem 
              title="Breaks" 
              description="You must request a break. Your partner has to approve it before you can leave the session."
              icon="॥"
              delay={400}
            />
          </View>

          <Animated.View entering={FadeInRight.duration(600).delay(600).springify()} style={styles.gracePeriodSection}>
            <Text style={styles.sectionTitle}>Grace Period</Text>
            <Text style={styles.sectionDescription}>
              How long do you have to return to your work before a breach is recorded?
            </Text>
            <View style={styles.gracePeriodOptions}>
              {GRACE_PERIODS.map((period) => (
                <TouchableOpacity
                  key={period}
                  style={[
                    styles.gracePeriodOption,
                    selectedGracePeriod === period && styles.gracePeriodOptionSelected
                  ]}
                  onPress={() => setSelectedGracePeriod(period)}
                >
                  <Text style={[
                    styles.gracePeriodText,
                    selectedGracePeriod === period && styles.gracePeriodTextSelected
                  ]}>
                    {period}s
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        </Animated.View>
      </ScrollView>

      <TouchableOpacity 
        style={styles.continueButton} 
        onPress={() => navigation.navigate('Home' as never)}
      >
        <Text style={styles.continueButtonText}>I Understand</Text>
      </TouchableOpacity>
    </View>
  );
}

const RuleItem = ({ title, description, icon, delay }: { title: string; description: string; icon: string, delay: number }) => (
  <Animated.View entering={FadeInRight.duration(600).delay(delay).springify()} style={styles.ruleCard}>
    <View style={styles.ruleIconContainer}>
      <Text style={styles.ruleIcon}>{icon}</Text>
    </View>
    <View style={styles.ruleInfo}>
      <Text style={styles.ruleTitle}>{title}</Text>
      <Text style={styles.ruleDescription}>{description}</Text>
    </View>
  </Animated.View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.void,
    padding: 24,
  },
  scrollContent: {
    paddingTop: 40,
    paddingBottom: 100, // Space for continue button
  },
  title: {
    ...theme.typography.display,
    color: '#FFF',
    marginBottom: 12,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.secondary,
    marginBottom: 40,
    lineHeight: 22,
  },
  rulesList: {
    gap: 16,
    marginBottom: 40,
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: theme.colors.surface,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
    borderRadius: theme.layout.borderRadius.card,
    padding: 16,
  },
  ruleIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 59, 48, 0.1)', // Breach Red tint
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  ruleIcon: {
    color: theme.colors.breach,
    fontSize: 20,
    fontWeight: 'bold',
  },
  ruleInfo: {
    flex: 1,
  },
  ruleTitle: {
    ...theme.typography.heading,
    color: '#FFF',
    marginBottom: 4,
  },
  ruleDescription: {
    ...theme.typography.body,
    color: theme.colors.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  gracePeriodSection: {
    backgroundColor: theme.colors.surface,
    padding: 20,
    borderRadius: theme.layout.borderRadius.card,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
  },
  sectionTitle: {
    ...theme.typography.heading,
    color: '#FFF',
    marginBottom: 8,
  },
  sectionDescription: {
    ...theme.typography.body,
    color: theme.colors.muted,
    fontSize: 14,
    marginBottom: 16,
  },
  gracePeriodOptions: {
    flexDirection: 'row',
    gap: 12,
  },
  gracePeriodOption: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: theme.layout.borderRadius.input,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.void,
  },
  gracePeriodOptionSelected: {
    borderColor: theme.colors.electric,
    backgroundColor: 'rgba(200, 241, 53, 0.1)',
  },
  gracePeriodText: {
    ...theme.typography.label,
    color: theme.colors.secondary,
  },
  gracePeriodTextSelected: {
    color: theme.colors.electric,
  },
  continueButton: {
    backgroundColor: theme.colors.electric,
    padding: 16,
    borderRadius: theme.layout.borderRadius.pill,
    alignItems: 'center',
    position: 'absolute',
    bottom: 40,
    left: 24,
    right: 24,
  },
  continueButtonText: {
    ...theme.typography.heading,
    color: theme.colors.void,
  },
});
