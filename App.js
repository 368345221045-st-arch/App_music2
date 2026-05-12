import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './screens/HomeScreen';
import PlayerScreen from './screens/PlayerScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'รายการเพลง' }} 
        />
        <Stack.Screen 
          name="Player" 
          component={PlayerScreen} 
          options={{ title: 'กำลังเล่น' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}