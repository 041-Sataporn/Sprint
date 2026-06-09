import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView, Alert, Platform, Dimensions } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker'; 
import { LineChart } from 'react-native-chart-kit'; // 📈 นำเข้าคอมโพเนนต์กราฟ
import styles from '../styles/ChinaStyle'; 

export default function China({ navigation }) {
  const [baseAmount, setBaseAmount] = useState('');
  
  // ผลลัพธ์คำนวณของวันนี้ และวันที่เลือกย้อนหลัง
  const [resultToday, setResultToday] = useState('0.00');
  const [resultSelectedDate, setResultSelectedDate] = useState('0.00');

  // ตัวแปรควบคุมเกี่ยวกับวันที่
  const [selectedDate, setSelectedDate] = useState(new Date(Date.now() - 86400000)); // ค่าเริ่มต้นเป็นเมื่อวาน
  const [showDatePicker, setShowDatePicker] = useState(false); 

  // แยก State เก็บเรทของทั้งสองวัน
  const [ratesToday, setRatesToday] = useState(null);
  const [ratesSelectedDate, setRatesSelectedDate] = useState(null);
  
  const [loading, setLoading] = useState(true);
  const [calculating, setCalculating] = useState(false); 

  // สถิติส่วนต่าง %
  const [percentChange, setPercentChange] = useState('0.00');
  const [isRateUp, setIsRateUp] = useState(true);

  // 📊 State สำหรับเก็บข้อมูลกราฟ
  const [chartData, setChartData] = useState(null);
  const [loadingChart, setLoadingChart] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  // แปลง Date Object ให้เป็น string รูปแบบ YYYY-MM-DD เพื่อยิง API
  const formatDateString = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // ดึงข้อมูลเรทเริ่มต้นและข้อมูลกราฟพร้อมกัน
  const fetchInitialData = async () => {
    setLoading(true);
    setLoadingChart(true);
    try {
      const urlToday = 'https://api.fxratesapi.com/latest';
      const urlSelected = `https://api.fxratesapi.com/historical?date=${formatDateString(selectedDate)}`;

      const [resToday, resSelected] = await Promise.all([
        fetch(urlToday),
        fetch(urlSelected)
      ]);

      const dataToday = await resToday.json();
      const dataSelected = await resSelected.json();

      if (dataToday?.rates) setRatesToday(dataToday.rates);
      if (dataSelected?.rates) setRatesSelectedDate(dataSelected.rates);

      // โหลดข้อมูลสำหรับทำกราฟ 7 วันล่าสุด
      await fetchChartData();

    } catch (error) {
      console.error(error);
      Alert.alert("ล้มเหลว", "กรุณาเช็กการเชื่อมต่ออินเทอร์เน็ต");
    } finally {
      setLoading(false);
    }
  };

  // ฟังก์ชันดึงเรทย้อนหลัง 7 วันมาพล็อตลงกราฟ (THB ➔ CNY)
  const fetchChartData = async () => {
    try {
      const labels = [];
      const dataPoints = [];

      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - (i + 1));
        
        const dateStr = formatDateString(d);
        labels.push(`${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`);

        const res = await fetch(`https://api.fxratesapi.com/historical?date=${dateStr}`);
        const historicalData = await res.json();
        
        if (historicalData?.rates?.THB && historicalData?.rates?.CNY) {
          // คำนวณหาค่าเรทที่ 1 บาท แลกได้กี่หยวน (CNY / THB)
          const rateTHBtoCNY = historicalData.rates.CNY / historicalData.rates.THB;
          dataPoints.push(rateTHBtoCNY);
        } else {
          dataPoints.push(0);
        }
      }

      setChartData({
        labels: labels,
        datasets: [{ data: dataPoints }]
      });
    } catch (error) {
      console.error("Chart fetch error:", error);
    } finally {
      setLoadingChart(false);
    }
  };

  // โหลดเฉพาะเรทย้อนหลังใหม่ เมื่อผู้ใช้เปลี่ยนวันที่บนปฏิทิน
  const fetchNewHistoricalRate = async (chosenDate) => {
    setCalculating(true);
    try {
      const res = await fetch(`https://api.fxratesapi.com/historical?date=${formatDateString(chosenDate)}`);
      const data = await res.json();
      if (data?.rates) {
        setRatesSelectedDate(data.rates);
        setResultSelectedDate('0.00');
        setPercentChange('0.00');
      }
    } catch (error) {
      Alert.alert("ข้อผิดพลาด", "ไม่สามารถดึงข้อมูลเรทของวันที่เลือกได้");
    } finally {
      setCalculating(false);
    }
  };

  const onDateChange = (event, date) => {
    if (event.type === 'dismissed') {
      setShowDatePicker(false);
      return;
    }
    
    if (date) {
      if (date >= new Date().setHours(0,0,0,0)) {
        setShowDatePicker(false);
        Alert.alert("คำเตือน", "กรุณาเลือกวันที่ย้อนหลังในอดีตครับ");
        return;
      }
      setSelectedDate(date);
      setShowDatePicker(false); 
      fetchNewHistoricalRate(date);
    } else {
      setShowDatePicker(false);
    }
  };

  const handleCalculate = () => {
    if (!ratesToday || !ratesSelectedDate) {
      Alert.alert("คำเตือน", "ระบบยังโหลดข้อมูลเรทเงินไม่เสร็จสิ้น");
      return;
    }

    const inputNumber = parseFloat(baseAmount);
    if (!isNaN(inputNumber)) {
      const calcToday = inputNumber * (ratesToday.CNY / ratesToday.THB);
      setResultToday(calcToday.toFixed(2));

      const calcSelected = inputNumber * (ratesSelectedDate.CNY / ratesSelectedDate.THB);
      setResultSelectedDate(calcSelected.toFixed(2));

      const rateTodayTHBtoCNY = ratesToday.CNY / ratesToday.THB;
      const rateSelectedTHBtoCNY = ratesSelectedDate.CNY / ratesSelectedDate.THB;

      const diff = ((rateTodayTHBtoCNY - rateSelectedTHBtoCNY) / rateSelectedTHBtoCNY) * 100;
      
      setPercentChange(Math.abs(diff).toFixed(2));
      setIsRateUp(diff >= 0);
    } else {
      setResultToday('0.00');
      setResultSelectedDate('0.00');
      setPercentChange('0.00');
    }
  };

  return (
    <View style={styles.calcScreen}>
      <View style={styles.calcHeader}>
        <TouchableOpacity style={styles.circleBackBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backArrowText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.calcHeaderTitle}>เปรียบเทียบเรท THB ➔ CNY ตามวัน</Text>
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#DC2626" />
          <Text style={styles.loadingText}>กำลังโหลดข้อมูลเรทเงินล่าสุด...</Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          
          <View style={styles.inputCard}>
            <View style={styles.currencyRow}>
              <Text style={styles.flagIcon}>🇹🇭</Text>
              <Text style={styles.currencyLabel}>THB (บาทไทย)</Text>
            </View>
            <TextInput
              placeholder="0.00"
              placeholderTextColor="#94A3B8"
              value={baseAmount}
              onChangeText={setBaseAmount}
              keyboardType="numeric"
              style={styles.calcInput}
            />
          </View>

          {/* 📅 กล่องปุ่มปฏิทิน */}
          <View style={styles.datePickerCard}>
            <Text style={styles.datePickerLabel}>เลือกวันที่ต้องการนำมาเปรียบเทียบ:</Text>
            <TouchableOpacity 
              style={styles.datePickerBtn} 
              onPress={() => setShowDatePicker(true)}
            >
              <Text style={styles.datePickerBtnText}>
                📅 {selectedDate.toLocaleDateString('th-TH', { year: 'numeric', month: 'long', day: 'numeric' })}
              </Text>
            </TouchableOpacity>
            
            {showDatePicker && (
              <DateTimePicker
                value={selectedDate}
                mode="date"
                display="default"
                maximumDate={new Date(Date.now() - 86400000)} 
                onChange={onDateChange}
              />
            )}
            {showDatePicker && Platform.OS === 'ios' && (
              <TouchableOpacity style={styles.iosCloseBtn} onPress={() => setShowDatePicker(false)}>
                <Text style={styles.iosCloseBtnText}>เสร็จสิ้น</Text>
              </TouchableOpacity>
            )}
          </View>

          <TouchableOpacity style={styles.calcSubmitBtn} onPress={handleCalculate}>
            <Text style={styles.calcSubmitBtnText}>คำนวณอัตราแลกเปลี่ยน</Text>
          </TouchableOpacity>

          <View style={styles.resultCardChina}>
            <View style={styles.currencyRow}>
              <Text style={styles.flagIcon}>🇨🇳</Text>
              <Text style={styles.currencyLabel}>CNY (หยวนจีน) - เรทวันนี้</Text>
            </View>
            <View style={styles.resultValueContainer}>
              <Text style={styles.resultValueTextChina}>{resultToday}</Text>
              <Text style={styles.resultUnitTextChina}>หยวน</Text>
            </View>
          </View>

          {baseAmount !== '' && resultToday !== '0.00' && resultSelectedDate !== '0.00' && (
            <View style={[
              styles.rateStatusBadge, 
              { backgroundColor: isRateUp ? '#10B981' : '#EF4444' }
            ]}>
              <Text style={styles.rateStatusText}>
                {isRateUp 
                  ? `📈 เทียบกับวันดังกล่าว เรทวันนี้เพิ่มขึ้น +${percentChange}% (คุ้มกว่า)` 
                  : `📉 เทียบกับวันดังกล่าว เรทวันนี้ลดลง -${percentChange}% (น้อยกว่า)`
                }
              </Text>
            </View>
          )}

          <View style={styles.resultCardSelectedContainer} />

          <View style={[styles.resultCardChina, { opacity: 0.85 }]}> 
            <View style={styles.currencyRow}>
              <Text style={styles.flagIcon}>🇨🇳</Text>
              <Text style={styles.currencyLabel}>
                CNY - เรทวันที่ {selectedDate.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })}
              </Text>
            </View>
            
            {calculating ? (
              <ActivityIndicator size="small" color="#DC2626" style={styles.calculatingIndicator} />
            ) : (
              <View style={styles.resultValueContainer}>
                <Text style={styles.resultValueTextChina}>{resultSelectedDate}</Text>
                <Text style={styles.resultUnitTextChina}>หยวน</Text>
              </View>
            )}
          </View>

          {/* 📊 กราฟแนวโน้มอัตราแลกเปลี่ยน */}
          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>📈 แนวโน้มเรทเงิน THB ➔ CNY (7 วันล่าสุด)</Text>
            
            {loadingChart ? (
              <View style={styles.chartLoadingContainer}>
                <ActivityIndicator size="small" color="#DC2626" />
                <Text style={styles.chartLoadingText}>กำลังประมวลผลกราฟ...</Text>
              </View>
            ) : chartData ? (
              <LineChart
                data={chartData}
                width={Dimensions.get('window').width - 64} 
                height={180}
                yAxisInterval={1} 
                chartConfig={{
                  backgroundColor: '#FFFFFF',
                  backgroundGradientFrom: '#FFFFFF',
                  backgroundGradientTo: '#FEF2F2', // โทนแดงอ่อนละมุนแบบจีน
                  decimalPlaces: 4, 
                  color: (opacity = 1) => `rgba(220, 38, 38, ${opacity})`, // สีแดงสว่างสไตล์จีนหลัก (#DC2626)
                  labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
                  style: { borderRadius: 16 },
                  propsForDots: { r: '4', strokeWidth: '2', stroke: '#DC2626' }
                }}
                bezier 
                style={styles.chartStyle}
              />
            ) : (
              <Text style={styles.chartErrorText}>ไม่สามารถโหลดข้อมูลกราฟได้</Text>
            )}
          </View>

        </ScrollView>
      )}
    </View>
  );
}