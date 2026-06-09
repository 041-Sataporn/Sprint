import React from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native';
import Data from '../data/data';
import styles from '../styles/ProfileStyle';

export default function Profile({ route, navigation }) {
  // รับ id จากหน้าจอรายชื่อมาดึงข้อมูลรายบุคคล
  const { id } = route.params;
  
  // ป้องกันบั๊กกรณีค้นหาจาก id (Array ลำดับอาจจะไม่ตรงกับ ID แนะนำให้เช็กค้นหาแบบหาวัตถุในอาร์เรย์)
  const data = Data.find(item => item.id === id) || Data[id];

  return (
    <View style={styles.detailScreen}>
      
      {/* ScrollView สำหรับการเลื่อนดูเนื้อหา */}
      <ScrollView 
        contentContainerStyle={styles.detailScrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* บล็อกจัดแสดงรูปภาพ (Artwork Header) */}
        <View style={[styles.detailArtworkContainer, { backgroundColor: data.color || '#6184D8' }]}>
          <Image style={styles.detailAvatarImg} source={data.pic} />
        </View>

        {/* กล่องข้อมูลรายละเอียดประวัติ (Info Card) */}
        <View style={styles.detailInfoCard}>
          <Text style={styles.detailNameText}>{data.title}</Text>
          <View style={styles.detailDivider} />
          
          <Text style={styles.detailSubTitle}>📝 ข้อมูลส่วนตัว / หน้าที่รับผิดชอบ</Text>
          <Text style={styles.detailBodyText}>{data.detail || 'ไม่มีข้อมูลรายละเอียดเพิ่มเติม'}</Text>
        </View>
        
      </ScrollView>

      {/* ปุ่มกดกลับแบบลอยตัว (Floating Circular Back Button) อยู่มุมบนสุด */}
      <TouchableOpacity
        style={styles.floatingBackBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.floatingBackArrow}>‹</Text>
      </TouchableOpacity>
      
    </View>
  );
}