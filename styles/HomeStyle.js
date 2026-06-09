import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#D2E0FB', // เปลี่ยนเป็นสีฟ้าพาสเทลนุ่มๆ ตามดีไซน์ใหม่
    paddingHorizontal: 20,
  },
  headerRow: {
    marginTop: 50, // เผื่อพื้นที่หลบแถบสถานะ (StatusBar) ของมือถือ
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuBtn: {
    width: 44,
    height: 44,
    backgroundColor: '#A1Bbf7', // พื้นหลังปุ่มเมนูวงกลม
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    // ทำเงาให้ปุ่มเมนู
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
  },
  menuIcon: {
    fontSize: 22,
    color: '#1E3A8A', // สีน้ำเงินเข้ม
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60, // ดันเนื้อหาขึ้นบนเล็กน้อยเพื่อความสมดุล
  },
  img: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: 24,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 12,
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 18,
    color: '#3B82F6',
    textAlign: 'center',
    fontWeight: '500',
  },
  bottomContainer: {
    paddingBottom: 40, // เว้นระยะจาก Bottom Tab ด้านล่าง
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#6184D8', // สีปุ่มเริ่มต้นแนวสีฟ้า-น้ำเงิน
    width: '80%',
    paddingVertical: 14,
    borderRadius: 16, // ปรับให้โค้งมนดูพรีเมียมขึ้น
    alignItems: 'center',
    justifyContent: 'center',
    // เพิ่มมิติเงา (Shadow) หนาๆ นุ่มๆ แบบในภาพตัวอย่าง
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
export default styles;