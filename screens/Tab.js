import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/TabStyle';

export default function TabScreen({ navigation }) {
  return (
    <View style={styles.categoryScreen}>
      {/* ส่วนหัวของหน้าจอ */}
      <Text style={styles.categoryMainTitle}>🔘 หมวดหมู่การคำนวณ</Text>
      
      {/* ส่วนรายการหมวดหมู่แบบ ScrollView */}
      <ScrollView 
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryScrollContent}
        showsVerticalScrollIndicator={false} // ซ่อนแถบเลื่อนแนวตั้งเพื่อความสะอาดตา
      >
        
        {/* การ์ด: ไทย -> ญี่ปุ่น */}
        <TouchableOpacity style={styles.cardItem} onPress={() => navigation.navigate('Japan')}>
          <View style={styles.cardIconBg}>
            <Text style={styles.cardIcon}>⛩️</Text>
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>ไทย ➔ ญี่ปุ่น</Text>
            <Text style={styles.cardSubText}>คำนวณเงินบาท เป็น เงินเยน (JPY)</Text>
          </View>
          <Text style={styles.arrowIcon}>›</Text>
        </TouchableOpacity>

        {/* การ์ด: ไทย -> อังกฤษ */}
        <TouchableOpacity style={styles.cardItem} onPress={() => navigation.navigate('USA')}>
          <View style={styles.cardIconBg}>
            <Text style={styles.cardIcon}>🦅</Text>
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>ไทย ➔ สหรัฐอเมริกา</Text>
            <Text style={styles.cardSubText}>คำนวณเงินบาท เป็น ดอลลาร์ (USD)</Text>
          </View>
          <Text style={styles.arrowIcon}>›</Text>
        </TouchableOpacity>

        {/* การ์ด: ไทย -> จีน */}
        <TouchableOpacity style={styles.cardItem} onPress={() => navigation.navigate('China')}>
          <View style={styles.cardIconBg}>
            <Text style={styles.cardIcon}>🐼</Text>
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitle}>ไทย ➔ จีน</Text>
            <Text style={styles.cardSubText}>คำนวณเงินบาท เป็น หยวน (CNY)</Text>
          </View>
          <Text style={styles.arrowIcon}>›</Text>
        </TouchableOpacity>

        {/* การ์ด: เกี่ยวกับ */}
        <TouchableOpacity style={styles.cardItemAbout} onPress={() => navigation.navigate('About')}>
          <View style={styles.cardIconBgAbout}>
            <Text style={styles.cardIcon}>🔎</Text>
          </View>
          <View style={styles.cardTextContainer}>
            <Text style={styles.cardTitleAbout}>เกี่ยวกับเรา</Text>
            <Text style={styles.cardSubText}>ข้อมูลแอปพลิเคชันและเวอร์ชัน</Text>
          </View>
          <Text style={styles.arrowIconAbout}>›</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}