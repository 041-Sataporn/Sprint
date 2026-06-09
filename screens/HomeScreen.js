import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import styles from '../styles/HomeStyle';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.screen}> 
      
      {/* ส่วนหัวและปุ่มเปิด Drawer */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.menuBtn}
          onPress={() => navigation.openDrawer()}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      {/* ส่วนเนื้อหาหลักกลางจอ */}
      <View style={styles.mainContent}>
        <Image source={require('../assets/Logo.png')} style={styles.img} />
        
        <Text style={styles.mainTitle}>สมบัติเมทะนี</Text> 
        <Text style={styles.subTitle}>คำนวณการแลกเปลี่ยนสกุลเงิน</Text>
      </View>

      {/* ส่วนปุ่มกดด้านล่าง */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => navigation.navigate('Tab')}
        >
          <Text style={styles.buttonText}>เริ่มต้น</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}