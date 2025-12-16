# Farm Gate Control App

A simple React Native Expo app for managing farms and controlling farm gates.

## Features

- **Farm List Screen**: Add and view multiple farms
- **Map Screen**: View all gates for a selected farm in a list with coordinates
- **Gate Control Screen**: Open/close gates and view their status
- **Local State Management**: All data stored in React state (no backend required)
- **Google Maps Integration**: Tap 📍 icon to open gate location in Google Maps

## Project Structure

```
.
├── App.js                 # Main app component with navigation setup
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── index.js              # Entry point
└── screens/
    ├── FarmListScreen.js      # Farm list with add/edit functionality
    ├── MapScreen.js           # Gate list view with map integration
    └── GateControlScreen.js   # Gate control interface
```

## Installation & Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the app**:
   ```bash
   npx expo start
   ```

3. **Run on device/emulator**:
   - Scan QR code with Expo Go app on physical device (iOS/Android)
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web version

## Usage

### Farm List Screen
- Tap the **+** button to add a new farm
- Tap **View Map** to see all gates for a farm
- Tap **Add Gate** to add a new gate with coordinates

### Map Screen
- View all gates for the selected farm in a list
- Tap **📍** icon to open gate location in Google Maps
- Tap any gate card to go to the Gate Control screen

### Gate Control Screen
- View gate status (OPEN/CLOSED)
- Tap **OPEN** button (green) to open the gate
- Tap **CLOSE** button (red) to close the gate
- Status updates reflect immediately across all screens

## Default Data

The app comes pre-populated with sample farms and gates:

**North Farm**
- North Gate: 40.7128, -74.0060 (Status: CLOSED)
- East Gate: 40.7138, -74.0000 (Status: CLOSED)

**South Farm**
- South Gate: 40.7000, -74.0060 (Status: OPEN)

## Technologies Used

- **React Native**: Cross-platform mobile development
- **Expo**: Development and deployment platform
- **React Navigation**: Screen navigation (Stack Navigator)
- **Linking**: Opens gate location in Google Maps
- **Local State**: React useState for data management

## Customization

- Modify initial farms in `App.js` state
- Change colors in screen component styles
- Add more fields to gate/farm data structure as needed
- Integrate with actual Google Maps API if needed

## Notes

- Works on iOS, Android, and Web platforms
- Uses local state only - add backend integration as needed
- Gate locations can be opened in Google Maps via the 📍 button

