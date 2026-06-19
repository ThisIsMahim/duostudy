import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { theme } from '../theme/theme';

export default function PermissionsScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInRight.duration(600).springify()} style={styles.content}>
        <Text style={styles.title}>Enable Access</Text>
        <Text style={styles.subtitle}>
          DuoStudy requires these permissions to enforce accountability and enable video sessions.
        </Text>

        <View style={styles.permissionsList}>
          <PermissionItem 
            title="Camera" 
            description="Required for your study partner to see you." 
            delay={200}
          />
          <PermissionItem 
            title="Microphone" 
            description="Required to communicate during sessions." 
            delay={400}
          />
          <PermissionItem 
            title="App Tracking (Android)" 
            description="Required to detect when you open distracting apps." 
            delay={600}
          />
        </View>

        <TouchableOpacity style={styles.continueButton} onPress={() => navigation.navigate('AddPartner' as never)}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const PermissionItem = ({ title, description, delay }: { title: string; description: string; delay: number }) => (
  <Animated.View entering={FadeInRight.duration(600).delay(delay).springify()} style={styles.permissionCard}>
    <View style={styles.permissionInfo}>
      <Text style={styles.permissionTitle}>{title}</Text>
      <Text style={styles.permissionDescription}>{description}</Text>
    </View>
    <TouchableOpacity style={styles.grantButton}>
      <Text style={styles.grantButtonText}>Grant</Text>
    </TouchableOpacity>
  </Animated.View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.void,
    padding: 24,
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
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
  permissionsList: {
    gap: 16,
    marginBottom: 48,
  },
  permissionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
    borderRadius: theme.layout.borderRadius.card,
    padding: 16,
  },
  permissionInfo: {
    flex: 1,
    paddingRight: 16,
  },
  permissionTitle: {
    ...theme.typography.heading,
    color: '#FFF',
    marginBottom: 4,
  },
  permissionDescription: {
    ...theme.typography.body,
    color: theme.colors.muted,
    fontSize: 12,
  },
  grantButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: theme.layout.borderRadius.pill,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.electric,
  },
  grantButtonText: {
    ...theme.typography.label,
    color: theme.colors.electric,
  },
  continueButton: {
    backgroundColor: theme.colors.electric,
    padding: 16,
    borderRadius: theme.layout.borderRadius.pill,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 40,
  },
  continueButtonText: {
    ...theme.typography.heading,
    color: theme.colors.void,
  },
});
