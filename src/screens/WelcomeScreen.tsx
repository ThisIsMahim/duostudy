import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { RootStackParamList } from '../navigation/RootNavigator';
import { theme } from '../theme/theme';
import { supabase } from '../lib/supabase';
import { useAuthStore } from '../store/useAuthStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setSession = useAuthStore(state => state.setSession);

  const handleAuth = async (isSignUp: boolean) => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    setLoading(true);
    try {
      const { data, error } = isSignUp 
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) throw error;
      
      if (data.session) {
        setSession(data.session);
        navigation.navigate('Permissions');
      } else if (isSignUp) {
        Alert.alert('Success', 'Check your email for the confirmation link');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View entering={FadeInDown.duration(800).springify()} style={styles.header}>
        <Text style={styles.title}>DuoStudy</Text>
        <Text style={styles.subtitle}>Accountability through shared focus.</Text>
      </Animated.View>

      <Animated.View entering={FadeInUp.duration(800).delay(300).springify()} style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor={theme.colors.muted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor={theme.colors.muted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.primaryButton]} 
            onPress={() => handleAuth(false)}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.primaryButtonText}>Log In</Text>}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.secondaryButton]} 
            onPress={() => handleAuth(true)}
            disabled={loading}
          >
            <Text style={styles.secondaryButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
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
  header: {
    marginBottom: 48,
    alignItems: 'center',
  },
  title: {
    ...theme.typography.display,
    color: theme.colors.electric,
    marginBottom: 8,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.secondary,
    textAlign: 'center',
  },
  form: {
    gap: 16,
  },
  input: {
    backgroundColor: theme.colors.surface,
    borderWidth: theme.layout.borderWidth,
    borderColor: theme.colors.border,
    borderRadius: theme.layout.borderRadius.card,
    padding: 16,
    color: '#FFF',
    ...theme.typography.body,
  },
  buttonContainer: {
    marginTop: 24,
    gap: 16,
  },
  button: {
    padding: 16,
    borderRadius: theme.layout.borderRadius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: theme.layout.borderWidth,
  },
  primaryButton: {
    backgroundColor: theme.colors.electric,
    borderColor: theme.colors.electric,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderColor: theme.colors.border,
  },
  primaryButtonText: {
    ...theme.typography.heading,
    color: theme.colors.void,
  },
  secondaryButtonText: {
    ...theme.typography.heading,
    color: theme.colors.secondary,
  },
});
