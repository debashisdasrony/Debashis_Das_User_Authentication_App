import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import { AuthContext } from '../context/AuthContext';
import { validateEmail } from '../utils/validators';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  const onLogin = async () => {
    setError(null);
    if (!validateEmail(email)) return setError('Invalid email format');
    if (!password) return setError('Password required');
    const res = await login({ email, password });
    if (!res.ok) setError(res.error || 'Login failed');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>

      <FormInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={styles.input}
      />

      <FormInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        toggleable
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <PrimaryButton title="Login" onPress={onLogin} />

      <View style={styles.row}>
        <Text>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={styles.link}>Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center' },
  title: { fontSize: 28, marginBottom: 20, fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: 16 },
  link: { color: '#2e78b7' },
  error: { color: 'red', marginVertical: 8 },

  // 🟢 New style for rounded border inputs
  input: {
    borderWidth: 1,
    borderColor: 'hsla(0, 5%, 23%, 1.00)',
    // borderColor: 'red',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
});
