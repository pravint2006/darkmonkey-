import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

export default function GateControlScreen({ route, updateGateStatus }) {
  const { gate, farm } = route.params;

  const handleOpenGate = () => {
    updateGateStatus(farm.id, gate.id, 'OPEN');
  };

  const handleCloseGate = () => {
    updateGateStatus(farm.id, gate.id, 'CLOSED');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.gateName}>{gate.name}</Text>
        <Text style={styles.farmName}>{farm.name}</Text>

        <View style={styles.coordinatesContainer}>
          <Text style={styles.coordinatesLabel}>Location</Text>
          <Text style={styles.coordinates}>
            {gate.latitude.toFixed(4)}, {gate.longitude.toFixed(4)}
          </Text>
        </View>

        <View style={styles.statusContainer}>
          <Text style={styles.statusLabel}>Status</Text>
          <Text
            style={[
              styles.statusText,
              gate.status === 'OPEN'
                ? styles.statusOpen
                : styles.statusClosed,
            ]}
          >
            {gate.status}
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.openButton]}
            onPress={handleOpenGate}
          >
            <Text style={styles.buttonText}>OPEN</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.closeButton]}
            onPress={handleCloseGate}
          >
            <Text style={styles.buttonText}>CLOSE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
  },
  gateName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  farmName: {
    fontSize: 16,
    color: '#666',
    marginBottom: 25,
  },
  coordinatesContainer: {
    marginBottom: 25,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  coordinatesLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  coordinates: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'Courier',
  },
  statusContainer: {
    marginBottom: 30,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  statusLabel: {
    fontSize: 12,
    color: '#999',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  statusText: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  statusOpen: {
    color: '#34C759',
  },
  statusClosed: {
    color: '#FF3B30',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 15,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  openButton: {
    backgroundColor: '#34C759',
  },
  closeButton: {
    backgroundColor: '#FF3B30',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
