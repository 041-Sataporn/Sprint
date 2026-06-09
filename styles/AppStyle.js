import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  menuBtn:  { position:'absolute', top:16, left:16, padding:8 },
  menuIcon: { fontSize:24, color:'#fff' },
  title:     { fontSize:24, fontWeight:'bold', marginBottom:24 },
  text:     { fontSize:16, fontWeight:'bold', },
  screen: { flex:1, alignItems:'center', justifyContent:'center', backgroundColor:'#FFD9D1', },
  img: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  container: {paddingHorizontal: 75, backgroundColor:'#FFFFFF',borderRadius: 12,height: 150,alignItems:'center',justifyContent:'center', },
  container2: { flex:1, alignItems:'center',margin: 15, backgroundColor:'#FFD9D1', },
  container3: { flex:1, alignItems:'center'},
  containerw: { flex:1, alignItems:'center', margin: 5,  },
  end: { flex:1,margin: 15, justifyContent:'flex-end', },
  item: { flexDirection: 'row', alignItems:'center',
        backgroundColor: '#9bb5fa', borderRadius: 12,
        padding: 14, marginBottom: 10, borderLeftWidth: 4, 
        paddingHorizontal: 75, },
  scrollContent: {
    flexDirection: 'col',
    alignItems: 'center',
    padding: 12,
    gap: 10,
  },
  scrollWrap: {
    borderRadius: 12,
  },
  btnGreen: {
    backgroundColor: '#22C55E',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  number: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    fontSize: 18,
  },
  pic: {
    width: 100,
    height: 100,
    borderRadius: 10,
    justifyContent:'flex-end',
  },
  backBtn: { padding: 12 },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor:'#FFD9D1',
},
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F96167',
  },
  m: {
    fontSize: 16,
    color: '#1E2761',
    marginBottom: 5,
    alignItems: 'left',
    margin: 15,
  },
  artwork: {
    width: 200,
    height: 200,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  });
export default styles;