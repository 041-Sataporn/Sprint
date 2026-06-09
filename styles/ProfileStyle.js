import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  detailScreen: {
    flex: 1,
    backgroundColor: '#F4F7FE', // สีพื้นหลังภาพรวมของแอป
  },
  detailScrollContent: {
    paddingBottom: 40,
  },
  detailArtworkContainer: {
    width: '100%',
    height: 320, // ความสูงของพื้นที่แสดงภาพและสีพื้นหลังประจำตัว
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomLeftRadius: 32, // ปรับขอบโค้งมนด้านล่างเพื่อความนุ่มนวล
    borderBottomRightRadius: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  detailAvatarImg: {
    width: 160,
    height: 160,
    borderRadius: 80, // ปรับรูปภาพโปรไฟล์ให้เป็นวงกลมสมบูรณ์
    borderWidth: 5,
    borderColor: '#FFFFFF', // ตัดขอบสีขาวให้รูปดูเด้งออกมา
    resizeMode: 'cover',
  },
  detailInfoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 20,
    marginTop: -30, // ดันการ์ดข้อมูลขึ้นไปทับสเกลภาพด้านบนเล็กน้อยให้มีเลเยอร์ซ้อนกัน
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  detailNameText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 14,
  },
  detailDivider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    width: '100%',
    marginBottom: 16,
  },
  detailSubTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
  },
  detailBodyText: {
    fontSize: 15,
    color: '#64748B',
    lineHeight: 24, // เพิ่มความห่างระหว่างบรรทัดให้อ่านข้อมูลประวัติได้ง่ายไม่ติดกันเกินไป
  },
  floatingBackBtn: {
    position: 'absolute', // ล็อกตำแหน่งลอยไว้ด้านบนสุดของหน้าจอ
    top: 50,
    left: 20,
    width: 42,
    height: 42,
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // ขาวโปร่งแสงละมุน
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  floatingBackArrow: {
    fontSize: 30,
    color: '#1E3A8A',
    lineHeight: 32,
    fontWeight: '300',
  },
  });
export default styles;