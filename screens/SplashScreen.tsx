import { StyleSheet, Image, StatusBar } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const SplashScreen = () => {

  return (
    <SafeAreaView style={styles.bgStyle}>
      <StatusBar backgroundColor={"#292A1A"} barStyle={"light-content"} />
      <Image
        source={require('../assets/splash_image.jpg')}
        style={styles.image}
        resizeMode="contain"
      />
    </SafeAreaView>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  bgStyle: {
    flex: 1,
    backgroundColor: '#292A1A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
  }
})
