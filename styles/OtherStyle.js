import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

dashboardScreen: {
    flex: 1,
    backgroundColor: '#F4F7FE',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  dashboardCenterContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F4F7FE',
  },
  loadingText: {
    marginTop: 14,
    fontSize: 15,
    color: '#64748B',
  },
  dashboardHeaderCard: {
    backgroundColor: '#1E3A8A', // กล่องสีน้ำเงินเข้มหรูหราแบบแอปธนาคาร
    borderRadius: 20,
    padding: 22,
    marginBottom: 24,
    shadowColor: '#1E3A8A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  dashboardHeaderSub: {
    color: '#93C5FD',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  dashboardHeaderTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  dashboardHeaderDesc: {
    color: '#E0F2FE',
    fontSize: 14,
    opacity: 0.8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 14,
  },
  rateListScroll: {
    flex: 1,
  },
  rateRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 18,
    marginBottom: 12,
    // มิติเงาละมุน
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  rateRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rateFlag: {
    fontSize: 24,
    marginRight: 14,
  },
  rateCurrencyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  rateValueText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#10B981', // แสดงตัวเลขอัตราแลกเปลี่ยนด้วยสีเขียวเข้มสบายตา
  },
  });
export default styles;