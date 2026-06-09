import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import styles from '../styles/AboutStyle';
import Data from '../data/data'; // ข้อมูลรายชื่อผู้จัดทำ เช่น [{id: 1, title: 'ชื่อ-นามสกุล', color: '#6184D8'}]

export default function AboutScreen({ navigation }) {
  return (
    <View style={styles.profileScreen}>
      
      {/* ส่วนหัวแสดงประเภทข้อมูล */}
      <View style={styles.profileHeaderCard}>
        <Text style={styles.profileHeaderTitle}>👤 คณะผู้จัดทำ</Text>
        <Text style={styles.profileHeaderSub}>แอปพลิเคชันคำนวณการแลกเปลี่ยนสกุลเงิน</Text>
      </View>

      <Text style={styles.profileListTitle}>สมาชิกในกลุ่ม</Text>

      {/* ลิสต์รายชื่อแบบเลื่อน ScrollView */}
      <ScrollView 
        style={styles.profileScroll}
        contentContainerStyle={styles.profileScrollContent}
        showsVerticalScrollIndicator={false}
      >
        {Data.map((data) => (
          <TouchableOpacity
            key={data.id}
            // ใช้สีจาก data.color มาทำเป็นเส้นขอบฝั่งซ้ายแบบไดนามิกเหมือนเดิม
            style={[styles.profileMemberCard, { borderLeftColor: data.color || '#6184D8' }]}
            onPress={() => navigation.navigate('Profile', { id: data.id })}
          >
            {/* วงกลมสัญลักษณ์แทนรูปโปรไฟล์ผู้จัดทำ */}
            <View style={[styles.avatarCircle, { backgroundColor: (data.color || '#6184D8') + '20' }]}>
              <Text style={[styles.avatarText, { color: data.color || '#6184D8' }]}>
                {data.title ? data.title.charAt(0) : 'P'}
              </Text>
            </View>

            {/* ส่วนแสดงข้อความชื่อ */}
            <View style={styles.profileNameContainer}>
              <Text style={styles.profileNameText}>{data.title}</Text>
              <Text style={styles.profileRoleText}>คลิกเพื่อดูประวัติส่วนตัว</Text>
            </View>

            {/* ไอคอนลูกศรบอกสถานะว่ากดเข้าไปต่อได้ */}
            <Text style={styles.profileArrowIcon}>›</Text>

          </TouchableOpacity>
        ))}
      </ScrollView>

    </View>
  );
}