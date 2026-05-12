import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import ProfileSetupScreen from './screens/ProfileSetupScreen';
import MainTabsScreen from './screens/MainTabsScreen';
import { colors } from './theme/colors';

type Screen = 'splash' | 'login' | 'onboarding' | 'profile' | 'dashboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');

  const handleSplashComplete = () => {
    setCurrentScreen('login');
  };

  const handleLogin = () => {
    setCurrentScreen('onboarding');
  };

  const handleRegister = () => {
    setCurrentScreen('profile');
  };

  const handleSkipLogin = () => {
    setCurrentScreen('onboarding');
  };

  const handleOnboardingNext = () => {
    setCurrentScreen('profile');
  };

  const handleOnboardingSkip = () => {
    setCurrentScreen('dashboard');
  };

  const handleProfileBack = () => {
    setCurrentScreen('onboarding');
  };

  const handleProfileComplete = () => {
    setCurrentScreen('dashboard');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={handleSplashComplete} />;
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onRegister={handleRegister}
            onSkip={handleSkipLogin}
          />
        );
      case 'onboarding':
        return (
          <OnboardingScreen
            onNext={handleOnboardingNext}
            onSkip={handleOnboardingSkip}
          />
        );
      case 'profile':
        return (
          <ProfileSetupScreen
            onBack={handleProfileBack}
            onComplete={handleProfileComplete}
          />
        );
      case 'dashboard':
        return <MainTabsScreen />;
      default:
        return <SplashScreen onComplete={handleSplashComplete} />;
    }
  };

  return <View style={styles.container}>{renderScreen()}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.purple.soft,
  },
});
