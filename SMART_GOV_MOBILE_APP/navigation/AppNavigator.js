// navigation/AppNavigator.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens
import Home from '../components/Home';
import Login from '../components/Login';
import RoleSelection from '../components/RoleSelection';
import RegisterUser from '../components/RegisterUser';
import RegisterChecker from '../components/RegisterChecker';
import RegisterMaker from '../components/RegisterMaker';
import UserProfile from '../components/UserProfile';
import CheckerProfile from '../components/CheckerProfile';
import MakerProfile from '../components/MakerProfile';
import CheckerPage from '../components/CheckerPage';
import MakerPage from '../components/MakerPage';
import AdminPanel from '../components/AdminPanel';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="RoleSelection" component={RoleSelection} />
        <Stack.Screen name="RegisterUser" component={RegisterUser} />
        <Stack.Screen name="RegisterChecker" component={RegisterChecker} />
        <Stack.Screen name="RegisterMaker" component={RegisterMaker} />
        <Stack.Screen name="UserProfile" component={UserProfile} />
        <Stack.Screen name="CheckerProfile" component={CheckerProfile} />
        <Stack.Screen name="MakerProfile" component={MakerProfile} />
        <Stack.Screen name="CheckerPage" component={CheckerPage} />
        <Stack.Screen name="MakerPage" component={MakerPage} />
        <Stack.Screen name="AdminPanel" component={AdminPanel} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}


