import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function LanguageSelectScreen() {
  const router = useRouter();

  // Get OTP from params
  // If you use expo-router, use useLocalSearchParams
  // If not, adjust accordingly
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { useLocalSearchParams } = require('expo-router');
  const params = useLocalSearchParams();
  const otp = typeof params.otp === 'string' ? params.otp : '';

  // Mapping OTPs to routes for Tamil selection
  const tamilOtpRoutes: Record<string, string> = {
  '123456': `/tamil-men`,
  '234567': `/tamil-women`,
  };

  const handleSelect = (lang: 'tamil' | 'english') => {
    if (lang === 'tamil') {
      const route = tamilOtpRoutes[otp];
      if (route === '/tamil-men' || route === '/tamil-women') {
        router.replace(route);
      } else {
        alert('Invalid OTP for Tamil selection');
      }
    } else {
      alert('English selected. Implement navigation as needed.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Language</Text>
      <TouchableOpacity style={styles.button} onPress={() => handleSelect('tamil')}>
        <Text style={styles.buttonText}>தமிழ்</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => handleSelect('english')}>
        <Text style={styles.buttonText}>English</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    color: '#006dab',
  },
  button: {
    backgroundColor: '#006dab',
    paddingVertical: 18,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginVertical: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
  },
});
