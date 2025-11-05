import React, { useState, useContext } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import PrimaryButton from '../components/PrimaryButton';

export default function SignupScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = email => /\S+@\S+\.\S+/.test(email);

  const onSignup = async () => {
    console.log('Signup button pressed'); // debug log
    if (isSubmitting) return; // 🧠 Prevent double press
    setIsSubmitting(true);

    setError(null);
    setSuccess(null);

    if (!name || !email || !password) {
      setError('Please fill all fields');
      setIsSubmitting(false);
      return;
    }

    if (!validateEmail(email)) {
      setError('Invalid email format');
      setIsSubmitting(false);
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long');
      setIsSubmitting(false);
      return;
    }

    const res = await signup({ name, email, password });

    if (!res.ok) {
      setError(res.error || 'Signup failed');
      setIsSubmitting(false);
      return;
    }

    setSuccess('Signup successful! Redirecting...');
    // setTimeout(() => {
    //   navigation.replace('Home');
    // }, 1000);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up</Text>

      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      {error && <Text style={styles.error}>{error}</Text>}
      {success && <Text style={styles.success}>{success}</Text>}

      <PrimaryButton title="Sign Up" onPress={onSignup} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 10 },
  error: { color: 'red', textAlign: 'center', marginVertical: 5 },
  success: { color: 'green', textAlign: 'center', marginVertical: 5 },
});
