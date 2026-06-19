import { StyleSheet, View, StatusBar } from 'react-native'
import React, { useEffect, useState } from 'react'
import GameScreen from './screens/GameScreen'
import SplashScreen from './screens/SplashScreen'
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from "react-native-responsive-screen";
import { SafeAreaProvider } from 'react-native-safe-area-context'
import BootSplash from "react-native-bootsplash";

const App = () => {

  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const startApp = async () => {
      await BootSplash.hide({ fade: false });

      setTimeout(() => {
        setShowSplash(false);
      }, 5000);
    };

    startApp();
  }, []);

  return (
    <SafeAreaProvider style={{ flex: 1 }}>
      <StatusBar backgroundColor={"#292A1A"} barStyle={"light-content"} />
      <View style={{ height: showSplash ? 0 : hp("100%") }}>
        <GameScreen />
      </View>
      {showSplash && <SplashScreen />}
    </SafeAreaProvider>
  )
}

export default App

const styles = StyleSheet.create({})
