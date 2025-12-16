import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';

export default function MapScreen({ route, navigation }) {
  const { farm } = route.params;

  const handleGatePress = (gate) => {
    navigation.navigate('GateControl', {
      gate,
      farm,
    });
  };

  const handleOpenInMaps = (gate) => {
    const url = `https://maps.google.com/?q=${gate.latitude},${gate.longitude}`;
    Linking.openURL(url).catch(() => {
      // Fallback if Google Maps is not available
      alert(`Gate location: ${gate.latitude}, ${gate.longitude}`);
    });
  };

  const renderGateItem = ({ item }) => (
    <TouchableOpacity
      style={styles.gateCard}
      onPress={() => handleGatePress(item)}
    >
      <View style={styles.gateInfo}>
        <Text style={styles.gateName}>{item.name}</Text>
        <Text style={styles.coordinates}>
          {item.latitude.toFixed(4)}, {item.longitude.toFixed(4)}
        </Text>
        <Text
          style={[
            styles.status,
            item.status === 'OPEN' ? styles.statusOpen : styles.statusClosed,
          ]}
        >
          {item.status}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.mapButton}
        onPress={() => handleOpenInMaps(item)}
      >
        <Text style={styles.mapButtonText}>📍</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{farm.name}</Text>
        <Text style={styles.headerSubtitle}>
          {farm.gates.length} gate{farm.gates.length !== 1 ? 's' : ''}
        </Text>
      </View>

      {farm.gates.length > 0 ? (
        <FlatList
          data={farm.gates}
          renderItem={renderGateItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No gates added yet</Text>
          <Text style={styles.emptySubtext}>
            Go back and add gates to this farm
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 5,
  },
  listContent: {
    padding: 10,
  },
  gateCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  gateInfo: {
    flex: 1,
  },
  gateName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  coordinates: {
    fontSize: 12,
    color: '#666',
    fontFamily: 'Courier',
    marginBottom: 8,
  },
  status: {
    fontSize: 12,
    fontWeight: 'bold',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  statusOpen: {
    color: '#34C759',
    backgroundColor: '#E8F5E9',
  },
  statusClosed: {
    color: '#FF3B30',
    backgroundColor: '#FFEBEE',
  },
  mapButton: {
    marginLeft: 10,
    padding: 10,
  },
  mapButtonText: {
    fontSize: 24,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    fontWeight: 'bold',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 10,
  },
});
