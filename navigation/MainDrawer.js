import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import TabNavigator  from './TabNavigator';
import Tab from '../screens/Tab';
import Other     from '../screens/Other';
import About   from '../screens/About';
import Profile   from '../screens/Profile';


const Drawer = createDrawerNavigator();

export default function MainDrawer() {
  return (
    <Drawer.Navigator
      useLegacyImplementation   // ← เพิ่มบรรทัดนี้บรรทัดเดียว
    >
      <Drawer.Screen name="Main"    component={TabNavigator}
        options={{ headerShown: false }} />
      <Drawer.Screen name="Tab" component={Tab}
        options={{ title: '🔘 หมวดหมู่' }} />
      <Drawer.Screen name="Other" component={Other}
        options={{ title: '💲 เพิ่มเติม' }} />
      <Drawer.Screen name="About" component={About}
        options={{ title: '🔎 เกี่ยวกับ' }} />
      <Drawer.Screen name="Profile" component={Profile}
        options={{ title: '👤 โปรไฟล์' }} />
    </Drawer.Navigator>
  );
}
