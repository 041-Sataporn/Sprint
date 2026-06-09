import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  profileScreen: {
    flex: 1,
    backgroundColor: '#F4F7FE',
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  profileHeaderCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  profileHeaderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 4,
  },
  profileHeaderSub: {
    fontSize: 14,
    color: '#64748B',
  },
  profileListTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 12,
    paddingLeft: 4,
  },
  profileScroll: {
    flex: 1,
  },
  profileScrollContent: {
    paddingBottom: 20,
  },
  profileMemberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderLeftWidth: 6, // ทำขอบหนาด้านซ้ายตามรหัสสีของแต่ละคน
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 2,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  profileNameContainer: {
    flex: 1,
  },
  profileNameText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  profileRoleText: {
    fontSize: 12,
    color: '#94A3B8',
  },
  profileArrowIcon: {
    fontSize: 24,
    color: '#CBD5E1',
    fontWeight: '300',
    paddingLeft: 8,
  },
  });
export default styles;