import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: { 
    padding: 20, 
    backgroundColor: '#FFE5EC' // พื้นหลังสีชมพูอ่อน
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#D81159', // สีชมพูเข้มเพื่อให้เด่นชัด
    marginBottom: 20 
  },
  item: { 
    flexDirection: 'row', 
    alignItems: 'center',
    backgroundColor: '#FFF9C4', // กรอบเพลงสีเหลืองอ่อน
    borderRadius: 12,
    padding: 14, 
    marginBottom: 10, 
    borderLeftWidth: 4,
    borderColor: '#FFB3C1', // ขอบด้านซ้ายสีชมพูตัดกับเหลือง
    // เงาให้นุ่มนวล
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  emoji: { fontSize: 28, marginRight: 12 },
  info: { flex: 1 },
  songTitle: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#444' 
  },
  artist: { fontSize: 13, color: '#777', marginTop: 2 },
  duration: { fontSize: 13, color: '#777', marginRight: 8 },
  arrow: { fontSize: 14, color: '#FFB3C1' },

  screen: {
    flex: 1,
    backgroundColor: '#FFE5EC', // พื้นหลังหน้าหลักสีชมพู
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  artwork: {
    width: 200,
    height: 200,
    borderRadius: 24,
    backgroundColor: '#FFF9C4', // พื้นหลังรูปภาพสีเหลืองอ่อน
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  artworkEmoji: { fontSize: 80 },
  title2: { fontSize: 26, fontWeight: 'bold', color: '#D81159', marginBottom: 6 },
  artist2: { fontSize: 15, color: '#777', marginBottom: 32 },
  progressWrap: { width: '100%', marginBottom: 32 },
  progressBg: {
    height: 6,
    backgroundColor: '#FFC2D1', // แถบความคืบหน้าสีชมพูที่ยังไม่วิ่ง
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: { height: '100%', backgroundColor: '#FB5607', borderRadius: 3 }, // แถบวิ่งสีส้มเพื่อให้ตัดกับพื้นหลัง
  timeRow: { flexDirection: 'row', justifyContent: 'space-between' },
  time: { fontSize: 12, color: '#D81159' },
  playBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#D81159', // ปุ่ม Play สีชมพูเข้ม
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  playIcon: { fontSize: 28, color: '#FFF' },
  backBtn: { padding: 12 },
  backText: { fontSize: 15, color: '#D81159' },
});

export default styles;