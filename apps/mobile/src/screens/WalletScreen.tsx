import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Fingerprint, ShieldCheck, GraduationCap, CheckCircle2 } from 'lucide-react-native';

export default function WalletScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Fingerprint color="#4f46e5" size={40} />
        <Text style={styles.title}>Digital Wallet</Text>
        <Text style={styles.subtitle}>Govt. Verified Identity</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>DigiLocker Auth</Text>
          <View style={styles.badge}>
            <CheckCircle2 color="#10b981" size={14} />
            <Text style={styles.badgeText}>SYNCED</Text>
          </View>
        </View>

        <View style={styles.docRow}>
          <View style={styles.docIcon}>
            <ShieldCheck color="#3b82f6" size={24} />
          </View>
          <View>
            <Text style={styles.docName}>Aadhaar Card</Text>
            <Text style={styles.docMeta}>UIDAI • Verified Oct 2024</Text>
          </View>
        </View>

        <View style={styles.docRow}>
          <View style={styles.docIcon}>
            <ShieldCheck color="#3b82f6" size={24} />
          </View>
          <View>
            <Text style={styles.docName}>Class XII Marksheet</Text>
            <Text style={styles.docMeta}>CBSE • Verified Oct 2024</Text>
          </View>
        </View>
      </View>

      <View style={[styles.card, { marginTop: 24 }]}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Academic Bank of Credits</Text>
          <View style={styles.badge}>
            <CheckCircle2 color="#10b981" size={14} />
            <Text style={styles.badgeText}>ACTIVE</Text>
          </View>
        </View>

        <View style={styles.creditsContainer}>
          <View style={styles.creditsIcon}>
            <GraduationCap color="#9333ea" size={48} />
          </View>
          <Text style={styles.creditsLabel}>TOTAL CREDITS</Text>
          <Text style={styles.creditsValue}>120</Text>
          
          <View style={styles.abcIdBox}>
            <Text style={styles.abcIdText}>ABC ID: 492-918-384-012</Text>
          </View>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a', padding: 20 },
  header: { alignItems: 'center', marginBottom: 32, marginTop: 12 },
  title: { fontSize: 28, color: '#fff', fontWeight: '900', marginTop: 12 },
  subtitle: { fontSize: 14, color: '#888', marginTop: 4, fontWeight: '600' },
  
  card: { backgroundColor: '#111', borderRadius: 24, padding: 20, borderWidth: 1, borderColor: '#222' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: '#222' },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  badge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#064e3b', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: '#34d399', fontSize: 10, fontWeight: 'bold', marginLeft: 4 },

  docRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  docIcon: { width: 48, height: 48, backgroundColor: '#172554', borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 16 },
  docName: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  docMeta: { color: '#888', fontSize: 13, marginTop: 2 },

  creditsContainer: { alignItems: 'center', paddingVertical: 12 },
  creditsIcon: { width: 80, height: 80, backgroundColor: '#3b0764', borderRadius: 40, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  creditsLabel: { color: '#888', fontSize: 12, fontWeight: 'bold', letterSpacing: 1 },
  creditsValue: { color: '#fff', fontSize: 56, fontWeight: '900', marginVertical: 8 },
  abcIdBox: { backgroundColor: '#000', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 12, borderWidth: 1, borderColor: '#333' },
  abcIdText: { color: '#ccc', fontFamily: 'monospace', fontWeight: 'bold' },
});
