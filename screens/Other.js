import React, { useState, useEffect } from 'react';
import { View, ScrollView, ActivityIndicator, Text } from 'react-native';
import styles from '../styles/OtherStyle';

export default function HomeScreen({ navigation }) {
  const [rates, setRates] = useState(null); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('https://api.fxratesapi.com/latest');
      const data = await res.json();

      if (data && data.rates) {
        setRates(data.rates);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.dashboardCenterContainer}>
        <ActivityIndicator size="large" color="#6184D8" />
        <Text style={styles.loadingText}>กำลังอัปเดตอัตราแลกเปลี่ยนล่าสุด...</Text>
      </View>
    );
  }

  return (
    <View style={styles.dashboardScreen}>
      
      {/* ส่วนหัวแสดงข้อมูลสกุลเงินหลัก */}
      <View style={styles.dashboardHeaderCard}>
        <Text style={styles.dashboardHeaderSub}>Base Currency</Text>
        <Text style={styles.dashboardHeaderTitle}>🇺🇸 1 ดอลลาร์สหรัฐ (USD)</Text>
        <Text style={styles.dashboardHeaderDesc}>เปรียบเทียบอัตราแลกเปลี่ยนในสกุลเงินอื่น</Text>
      </View>

      <Text style={styles.sectionTitle}>💰 อัตราแลกเปลี่ยนวันนี้</Text>

      {/* รายการแสดงผลลัพธ์แต่ละสกุลเงินแบบ ScrollView */}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.rateListScroll}>
        
        {/* ประเทศไทย */}
        <View style={styles.rateRowCard}>
          <View style={styles.rateRowLeft}>
            <Text style={styles.rateFlag}>🇹🇭</Text>
            <Text style={styles.rateCurrencyName}>บาทไทย (THB)</Text>
          </View>
          <Text style={styles.rateValueText}>
            {rates && rates.THB ? `${rates.THB.toFixed(2)}` : '—'}
          </Text>
        </View>

        {/* ประเทศจีน */}
        <View style={styles.rateRowCard}>
          <View style={styles.rateRowLeft}>
            <Text style={styles.rateFlag}>🇨🇳</Text>
            <Text style={styles.rateCurrencyName}>หยวนจีน (CNY)</Text>
          </View>
          <Text style={styles.rateValueText}>
            {rates && rates.CNY ? `${rates.CNY.toFixed(2)}` : '—'}
          </Text>
        </View>

        {/* ประเทศไต้หวัน */}
        <View style={styles.rateRowCard}>
          <View style={styles.rateRowLeft}>
            <Text style={styles.rateFlag}>🇹🇼</Text>
            <Text style={styles.rateCurrencyName}>ดอลลาร์ไต้หวัน (TWD)</Text>
          </View>
          <Text style={styles.rateValueText}>
            {rates && rates.TWD ? `${rates.TWD.toFixed(2)}` : '—'}
          </Text>
        </View>

        {/* ประเทศญี่ปุ่น */}
        <View style={styles.rateRowCard}>
          <View style={styles.rateRowLeft}>
            <Text style={styles.rateFlag}>🇯🇵</Text>
            <Text style={styles.rateCurrencyName}>เยนญี่ปุ่น (JPY)</Text>
          </View>
          <Text style={styles.rateValueText}>
            {rates && rates.JPY ? `${rates.JPY.toFixed(2)}` : '—'}
          </Text>
        </View>

        {/* ประเทศเกาหลีใต้ */}
        <View style={styles.rateRowCard}>
          <View style={styles.rateRowLeft}>
            <Text style={styles.rateFlag}>🇰🇷</Text>
            <Text style={styles.rateCurrencyName}>วอนเกาหลีใต้ (KRW)</Text>
          </View>
          <Text style={styles.rateValueText}>
            {rates && rates.KRW ? `${rates.KRW.toFixed(2)}` : '—'}
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}