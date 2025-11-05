import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import { AuthContext } from '../context/AuthContext';


const Stack = createNativeStackNavigator();


export default function RootNavigator() {
const { user, loading } = useContext(AuthContext);


if (loading) return null; // or a Splash screen


return (
<Stack.Navigator>
{user ? (
<Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }} />
) : (
<>
<Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Login' }} />
<Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Signup' }} />
</>
)}
</Stack.Navigator>
);
}