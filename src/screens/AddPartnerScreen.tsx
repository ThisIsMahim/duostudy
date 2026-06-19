import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInRight } from 'react-native-reanimated';
import { theme } from '../theme/theme';

export default function AddPartnerScreen() {
  const navigation = useNavigation();
  const [partnerIdentifier, setPartnerIdentifier] = useState('');

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInRight.duration(600).springify()} style={styles.content}>
        <Text style={styles.title}>Add Your Partner</Text>
        <Text style={styles.subtitle}>
          Find your study partner by username or phone number, or invite them to DuoStudy.
        </Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Username or Phone Number"
            placeholderTextColor={theme.colors.muted}
            value={partnerIdentifier}
            onChangeText={setPartnerIdentifier}
            autoCapitalize="none"
          />
        </View>

        <TouchableOpacity style={styles.inviteButton} onPress={() => console.log('Invite via WhatsApp')}>
          <Text style={styles.inviteButtonText}>Send WhatsApp Invite</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.continueButton} 
          onPress={() => navigation.navigate('SessionRules' as never)}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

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
  inputContainer: {
    marginBottom: 24,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
    borderRadius: theme.layout.borderRadius.input,
    padding: 16,
    color: '#FFF',
    ...theme.typography.body,
  },
  inviteButton: {
    backgroundColor: 'transparent',
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.electric,
    padding: 16,
    borderRadius: theme.layout.borderRadius.pill,
    alignItems: 'center',
    marginBottom: 48,
  },
  inviteButtonText: {
    ...theme.typography.heading,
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
