import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import LoginScreen from './screens/LoginScreen';
import FarmListScreen from './screens/FarmListScreen';
import AddFarmMapScreen from './screens/AddFarmMapScreen';
import GateManagementScreen from './screens/GateManagementScreen';
import GateControlScreen from './screens/GateControlScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function MainAppTabs({ farms, handleLogout, deleteFarm, addFarm, addGate, removeGate, updateGateStatus }) {
  return (
    <Tab.Navigator>
      <Tab.Screen name="My Farms">
        {(props) => (
          <FarmListScreen
            {...props}
            farms={farms}
            onLogout={handleLogout}
            deleteFarm={deleteFarm}
          />
        )}
      </Tab.Screen>
      <Tab.Screen name="Add Farm">
        {(props) => (
          <AddFarmMapScreen
            {...props}
            addFarm={addFarm}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [farms, setFarms] = useState([]);

  const handleLogin = (user) => {
    if (user && user.email) {
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setFarms([]);
  };

  const updateGateStatus = (farmId, gateId, status) => {
    setFarms(
      farms.map((farm) =>
        farm.id === farmId
          ? {
              ...farm,
              gates: farm.gates.map((gate) =>
                gate.id === gateId ? { ...gate, status } : gate
              ),
            }
          : farm
      )
    );
  };

  const addFarm = (farmData) => {
    const newFarm = {
      id: Math.max(...farms.map((f) => f.id), 0) + 1,
      name: farmData.name,
      latitude: farmData.latitude,
      longitude: farmData.longitude,
      latitudeDelta: farmData.latitudeDelta || 0.05,
      longitudeDelta: farmData.longitudeDelta || 0.05,
      gates: [],
    };
    setFarms([...farms, newFarm]);
    return newFarm.id;
  };

  const addGate = (farmId, gateData) => {
    setFarms(
      farms.map((farm) =>
        farm.id === farmId
          ? {
              ...farm,
              gates: [
                ...farm.gates,
                {
                  id: `gate-${Date.now()}`,
                  name: gateData.name,
                  latitude: gateData.latitude,
                  longitude: gateData.longitude,
                  status: 'CLOSED',
                },
              ],
            }
          : farm
      )
    );
  };

  const removeGate = (farmId, gateId) => {
    setFarms(
      farms.map((farm) =>
        farm.id === farmId
          ? {
              ...farm,
              gates: farm.gates.filter((gate) => gate.id !== gateId),
            }
          : farm
      )
    );
  };

  const deleteFarm = (farmId) => {
    setFarms(farms.filter((farm) => farm.id !== farmId));
  };

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!isLoggedIn ? (
          <Stack.Screen
            name="Login"
            options={{ headerShown: false }}
          >
            {(props) => (
              <LoginScreen {...props} onLogin={handleLogin} />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen
              name="MainApp"
              options={{ headerShown: false }}
            >
              {(props) => (
                <MainAppTabs
                  {...props}
                  farms={farms}
                  handleLogout={handleLogout}
                  deleteFarm={deleteFarm}
                  addFarm={addFarm}
                  addGate={addGate}
                  removeGate={removeGate}
                  updateGateStatus={updateGateStatus}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="GateManagement"
              options={({ route }) => ({ title: `${route.params.farm.name} - Gates` })}
            >
              {(props) => (
                <GateManagementScreen
                  {...props}
                  addGate={addGate}
                  removeGate={removeGate}
                  updateGateStatus={updateGateStatus}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="GateControl"
              options={({ route }) => ({ title: route.params.gate.name })}
            >
              {(props) => (
                <GateControlScreen
                  {...props}
                  updateGateStatus={updateGateStatus}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
