import { useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

type Match = {
  id: string;
  home: string;
  away: string;
  kickoff: string; // ISO o texto
};

const FIXTURES: Match[] = [
  { id: '1', home: 'América', away: 'Chivas',  kickoff: 'Hoy 20:00' },
  { id: '2', home: 'Pumas',   away: 'Cruz Azul', kickoff: 'Hoy 21:10' },
  { id: '3', home: 'Tigres',  away: 'Monterrey',  kickoff: 'Mañana 19:00' },
];

type Pick = 'H' | 'D' | 'A' | null; // Home / Draw / Away

export default function PicksScreen() {
  const [picks, setPicks] = useState<Record<string, Pick>>({});

  const setPick = (matchId: string, value: Pick) => {
    setPicks(prev => ({ ...prev, [matchId]: value }));
  };

  const submit = () => {
    const total = Object.values(picks).filter(Boolean).length;
    if (total === 0) {
      Alert.alert('Sin selecciones', 'Elige al menos un partido');
      return;
    }
    // Aquí luego enviaremos al backend/Firebase:
    Alert.alert('Picks enviados ✅', JSON.stringify(picks, null, 2));
  };

  const renderItem = ({ item }: { item: Match }) => {
    const current = picks[item.id] ?? null;
    return (
      <View style={styles.card}>
        <Text style={styles.kickoff}>{item.kickoff}</Text>
        <Text style={styles.teams}>{item.home} vs {item.away}</Text>

        <View style={styles.row}>
          <PickButton
            label="Local"
            active={current === 'H'}
            onPress={() => setPick(item.id, 'H')}
          />
          <PickButton
            label="Empate"
            active={current === 'D'}
            onPress={() => setPick(item.id, 'D')}
          />
          <PickButton
            label="Visita"
            active={current === 'A'}
            onPress={() => setPick(item.id, 'A')}
          />
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={FIXTURES}
        keyExtractor={(m) => m.id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 16, gap: 12 }}
      />

      <Pressable style={styles.submit} onPress={submit}>
        <Text style={styles.submitText}>
          Enviar picks ({Object.values(picks).filter(Boolean).length}/{FIXTURES.length})
        </Text>
      </Pressable>
    </View>
  );
}

function PickButton({
  label, active, onPress,
}: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.btn, active && styles.btnActive]}>
      <Text style={[styles.btnText, active && styles.btnTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0f2c' },
  card: {
    backgroundColor: '#111633',
    borderRadius: 12,
    padding: 16,
    gap: 8,
  },
  kickoff: { color: '#8aa4ff', fontSize: 12 },
  teams: { color: 'white', fontSize: 18, fontWeight: '600' },
  row: { flexDirection: 'row', gap: 8, marginTop: 8 },
  btn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#2a335e',
    alignItems: 'center',
  },
  btnActive: { backgroundColor: '#00ffcc22', borderColor: '#00ffcc' },
  btnText: { color: '#cfd5ff', fontWeight: '600' },
  btnTextActive: { color: '#00ffcc' },
  submit: {
    margin: 16,
    backgroundColor: '#00ffcc',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitText: { color: '#0a0f2c', fontWeight: '800', fontSize: 16 },
});
