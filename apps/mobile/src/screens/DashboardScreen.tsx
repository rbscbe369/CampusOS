import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar, AlertCircle, BookOpen, Clock, ChevronRight } from 'lucide-react-native';

export default function DashboardScreen() {
  const upcomingClasses = [
    { name: "Data Structures", time: "10:00 AM", room: "LT-1", type: "Lecture" },
    { name: "DBMS", time: "12:00 PM", room: "Lab-3", type: "Practical" },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning,</Text>
        <Text style={styles.name}>Aarav 👋</Text>
        <Text style={styles.subtitle}>B.Tech Computer Science • Sem 3</Text>
      </View>

      <View style={styles.alertCard}>
        <AlertCircle color="#f97316" size={24} />
        <View style={styles.alertContent}>
          <Text style={styles.alertTitle}>Tuition Fee Due</Text>
          <Text style={styles.alertText}>Your Sem 4 fee of ₹1,20,000 is due in 5 days.</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Calendar color="#4f46e5" size={20} />
          <Text style={styles.sectionTitle}>Today's Schedule</Text>
        </View>

        {upcomingClasses.map((cls, i) => (
          <TouchableOpacity key={i} style={styles.classCard}>
            <View style={styles.classIndicator} />
            <View style={styles.classInfo}>
              <Text style={styles.className}>{cls.name}</Text>
              <View style={styles.classMeta}>
                <Clock color="#666" size={14} />
                <Text style={styles.classTime}>{cls.time} • Room {cls.room}</Text>
              </View>
            </View>
            <ChevronRight color="#444" size={20} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.statsGrid}>
        <View style={[styles.statCard, { backgroundColor: '#4f46e5' }]}>
          <Text style={styles.statLabel}>Current CGPA</Text>
          <Text style={styles.statValue}>8.74</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#db2777' }]}>
          <Text style={styles.statLabel}>Attendance</Text>
          <Text style={styles.statValue}>92%</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 20 },
  header: { marginBottom: 24 },
  greeting: { fontSize: 16, color: '#888', fontWeight: 'bold' },
  name: { fontSize: 32, color: '#fff', fontWeight: '900', marginTop: 4 },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4, fontWeight: '600' },
  
  alertCard: { backgroundColor: '#431407', padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: '#7c2d12' },
  alertContent: { marginLeft: 12, flex: 1 },
  alertTitle: { color: '#fdba74', fontWeight: 'bold', fontSize: 16 },
  alertText: { color: '#fed7aa', fontSize: 13, marginTop: 4 },

  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginLeft: 8 },
  
  classCard: { backgroundColor: '#111', padding: 16, borderRadius: 16, flexDirection: 'row', alignItems: 'center', marginBottom: 12, borderWidth: 1, borderColor: '#222' },
  classIndicator: { width: 4, height: 32, backgroundColor: '#4f46e5', borderRadius: 4, marginRight: 12 },
  classInfo: { flex: 1 },
  className: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  classMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  classTime: { color: '#888', fontSize: 13, marginLeft: 6 },

  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 40 },
  statCard: { flex: 1, padding: 20, borderRadius: 20 },
  statLabel: { color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', fontSize: 14, marginBottom: 8 },
  statValue: { color: '#fff', fontSize: 32, fontWeight: '900' },
});
