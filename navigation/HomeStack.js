import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen   from '../screens/HomeScreen';
import Tab   from '../screens/Tab';
import Japan   from '../screens/Japan';
import USA   from '../screens/USA';
import China   from '../screens/China';
import About   from '../screens/About';
import Other     from '../screens/Other';


const Stack = createStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home"   component={HomeScreen}
        options={{ title: 'หน้าแรก' }} />
      <Stack.Screen name="Tab"   component={Tab}
        options={{ title: 'หมวดหมู่' }} />
      <Stack.Screen name="Japan"   component={Japan}
        options={{ title: 'ญี่ปุ่น' }} />
      <Stack.Screen name="USA"   component={USA}
        options={{ title: 'อังกฤษ' }} />
      <Stack.Screen name="China"   component={China}
        options={{ title: 'จีน' }} />
      <Stack.Screen name="About"   component={About}
        options={{ title: 'เกี่ยวกับ' }} />
      <Stack.Screen name="Other"   component={Other}
        options={{ title: 'เพิ่มเติม' }} />
    </Stack.Navigator>
  );
}