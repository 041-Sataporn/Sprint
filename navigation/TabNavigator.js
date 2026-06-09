import React from 'react';
import { Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeStack     from './HomeStack';
import Tap     from '../screens/Tab';
import Other     from '../screens/Other';
import About   from '../screens/About';
import Profile   from '../screens/Profile';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="หน้าแรก" component={HomeStack}
        options={{ tabBarLabel: 'หน้าแรก',
                   tabBarIcon: () => <Text>🏠</Text> }} />
      <Tab.Screen name="หมวดหมู่" component={Tap}
        options={{ tabBarLabel: 'หมวดหมู่',
                   tabBarIcon: () => <Text>🔘</Text>,
                   headerShown: true, }} />
      <Tab.Screen name="เพิ่มเติม" component={Other}
        options={{ tabBarLabel: 'เพิ่มเติม',
                   tabBarIcon: () => <Text>💲</Text>,
                   headerShown: true, }} />
      <Tab.Screen name="เกี่ยวกับ" component={About}
        options={{ tabBarLabel: 'เกี่ยวกับ',
                   tabBarIcon: () => <Text>🔎</Text>,
                   headerShown: true, }} />
      <Tab.Screen name="โปรไฟล์" component={Profile}
        options={{ tabBarLabel: 'โปรไฟล์',
                   tabBarIcon: () => <Text>👤</Text>,
                   headerShown: true, }} />
    </Tab.Navigator>
  );
}
