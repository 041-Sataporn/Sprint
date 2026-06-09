import { StyleSheet, Dimensions, Platform } from 'react-native';

const { width } = Dimensions.get('window');

export default StyleSheet.create({
  // 🏢 โครงสร้างหน้าจอหลักและส่วนหัว (Header)
  calcScreen: {
    flex: 1,
    backgroundColor: '#F8FAFC', 
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
  },
  calcHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingVertical: 10,
  },
  circleBackBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backArrowText: {
    fontSize: 28,
    color: '#1E293B',
    fontWeight: '300',
    lineHeight: 32,
  },
  calcHeaderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginLeft: 16,
  },

  // ⏳ สถานะโหลดข้อมูลหลัก (Main Loading)
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },

  // 📥 การ์ดกรอกจำนวนเงิน (Input Card)
  inputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  currencyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  flagIcon: {
    fontSize: 22,
    marginRight: 8,
  },
  currencyLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  calcInput: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
    backgroundColor: '#F8FAFC',
  },

  // 📅 ส่วนเลือกวันที่ (DatePicker)
  datePickerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  datePickerLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 8,
  },
  datePickerBtn: {
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  datePickerBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
  },
  iosCloseBtn: {
    alignItems: 'flex-end',
    padding: 8,
    marginTop: 4,
  },
  iosCloseBtnText: {
    color: '#DC2626', // สีแดงมังกรจีนหลักสำหรับปุ่ม iOS
    fontWeight: '600',
  },

  // 🚀 ปุ่มคำนวณสไตล์ธีมสีแดงจีน (#DC2626)
  calcSubmitBtn: {
    backgroundColor: '#DC2626',
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#DC2626',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  calcSubmitBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  // 🎯 กล่องแสดงผลลัพธ์การคำนวณเงินหยวน (Result Cards)
  resultCardChina: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  resultCardYesterday: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    opacity: 0.85, // รวมสไตล์ความโปร่งใสของเรทย้อนหลังเข้ามาไว้ที่นี่
  },
  resultCardSelectedContainer: {
    height: 12, // คุมระยะห่างระหว่างการ์ดแทนการใช้ margin เปล่าๆ ด้านนอก
  },
  resultValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  resultValueTextChina: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0F172A',
  },
  resultUnitTextChina: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  calculatingIndicator: {
    marginVertical: 12,
  },

  // แถบแจ้งเปอร์เซ็นต์ส่วนต่างเรทเงิน (Rate Status Badge)
  rateStatusBadge: {
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 14,
  },
  rateStatusText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },

  // 📊 กล่องแสดงผลกราฟ (Chart Container)
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    marginBottom: 24,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 12,
  },
  chartLoadingContainer: {
    height: 180,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chartLoadingText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
  },
  chartErrorText: {
    textAlign: 'center',
    color: '#EF4444',
    fontSize: 12,
    marginVertical: 20,
  },
  chartStyle: {
    marginVertical: 8,
    borderRadius: 16,
  },

  // 🎨 Object โครงสร้างสไตล์สำหรับคอมโพเนนต์ LineChart ดึงค่าจากที่นี่ไปโยนใส่ props ได้โดยตรง
  lineChartConfig: {
    backgroundColor: '#FFFFFF',
    backgroundGradientFrom: '#FFFFFF',
    backgroundGradientTo: '#FEF2F2', // โทนแดงอ่อนละมุนแบบจีน
    decimalPlaces: 4, 
    color: (opacity = 1) => `rgba(220, 38, 38, ${opacity})`, 
    labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`,
    style: { borderRadius: 16 },
    propsForDots: { r: '4', strokeWidth: '2', stroke: '#DC2626' }
  }
});