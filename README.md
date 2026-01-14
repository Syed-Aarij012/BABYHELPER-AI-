# BabyHelper AI - Frontend

A professional and attractive React Native mobile application for comprehensive infant care assistance.

## Features

### 🎤 Cry Analysis Module
- Real-time audio recording and analysis
- AI-powered cry classification (Hunger, Discomfort, Sleepiness)
- Confidence scoring and actionable recommendations
- Historical cry pattern insights
- Weekly cry type distribution

### 📈 Growth Tracking Module
- Weight, height, and head circumference monitoring
- WHO-compliant growth charts
- Percentile calculations
- Developmental milestone tracking
- Growth velocity analysis
- Visual progress charts

### 🍎 Nutrition Guide Module
- Personalized meal planning
- Age-appropriate food recommendations
- Pakistani cuisine integration
- Allergy tracking and management
- Daily calorie and nutrient monitoring
- Recipe database with preparation time

### 😴 Sleep Monitoring Module
- Sleep session tracking
- Night sleep and nap analysis
- Weekly sleep trend visualization
- Environmental factor monitoring
- Sleep quality assessment
- Personalized sleep tips

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your device:
- For iOS: `npm run ios`
- For Android: `npm run android`
- For Web: `npm run web`

## Tech Stack

- **React Native** - Cross-platform mobile framework
- **Expo** - Development platform
- **React Navigation** - Navigation library
- **React Native Chart Kit** - Data visualization
- **Expo Linear Gradient** - Gradient components
- **Expo Vector Icons** - Icon library

## Project Structure

```
babyhelper-ai/
├── src/
│   ├── components/
│   │   ├── Card.js
│   │   └── Header.js
│   ├── screens/
│   │   ├── HomeScreen.js
│   │   ├── CryAnalysisScreen.js
│   │   ├── GrowthTrackingScreen.js
│   │   ├── NutritionGuideScreen.js
│   │   ├── SleepMonitoringScreen.js
│   │   └── ProfileScreen.js
│   └── theme/
│       └── colors.js
├── App.js
├── package.json
└── README.md
```

## Design Features

- Modern and intuitive UI/UX
- Consistent color scheme with pink primary color
- Card-based layout for better organization
- Smooth animations and transitions
- Professional typography and spacing
- Responsive design for various screen sizes
- Cultural sensitivity for Pakistani users

## Color Palette

- Primary: #FF6B9D (Pink)
- Secondary: #4ECDC4 (Teal)
- Accent: #FFE66D (Yellow)
- Success: #2ECC71 (Green)
- Warning: #F39C12 (Orange)
- Danger: #E74C3C (Red)
- Info: #3498DB (Blue)
- Purple: #9B59B6

## Future Enhancements

- Backend integration with PHP/MySQL
- TensorFlow Lite model integration for cry analysis
- Firebase authentication
- Push notifications
- Multi-language support (Urdu)
- Offline mode
- Data export functionality
- Healthcare provider sharing

## License

Copyright © 2024 BabyHelper AI. All rights reserved.
