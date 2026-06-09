import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
categoryScreen: {
    flex: 1,
    backgroundColor: '#F4F7FE', // พื้นหลังสีสว่างสบายตาตัดกับการ์ด
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  categoryMainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 20,
  },
  categoryScroll: {
    flex: 1,
  },
  categoryScrollContent: {
    paddingBottom: 30, // เว้นระยะด้านล่างสุดไม่ให้ติดขอบจอ
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#6184D8', // ขลิบเส้นสีฟ้าด้านซ้ายให้ดูมีดีเทล
    // สไตล์ทำเงา (Shadow) ให้กับการ์ดลอยขึ้นมา
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIconBg: {
    width: 46,
    height: 46,
    backgroundColor: '#E8EFFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardIcon: {
    fontSize: 22,
  },
  cardTextContainer: {
    flex: 1, // ดันให้ลูกศรไปอยู่ขวาสุด
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 4,
  },
  cardSubText: {
    fontSize: 13,
    color: '#7F8C8D',
  },
  arrowIcon: {
    fontSize: 24,
    color: '#BDC3C7',
    fontWeight: '300',
    paddingLeft: 8,
  },
  
  // สไตล์พิเศษแยกเฉพาะของการ์ด "เกี่ยวกับ" เพื่อให้ดูต่างจากหมวดหมู่เงิน
  cardItemAbout: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginTop: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#95A5A6', 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  cardIconBgAbout: {
    width: 46,
    height: 46,
    backgroundColor: '#F0F3F4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTitleAbout: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7F8C8D',
    marginBottom: 4,
  },
  arrowIconAbout: {
    fontSize: 24,
    color: '#BDC3C7',
    paddingLeft: 8,
  },
});
export default styles;