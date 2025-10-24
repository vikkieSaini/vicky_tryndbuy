import React, { useEffect, useState } from 'react';
import { View, Image, StyleSheet, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { Text } from 'react-native';

type SplashScreenProps = NativeStackScreenProps<RootStackParamList, 'Splash'>;
const { width, height } = Dimensions.get('window');

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {

  const [progress, setProgress] = useState(0.1); 

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prevProgress => {
        if (prevProgress >= 1) {
          clearInterval(interval);
            navigation.replace('Intro');
          return 1;
        }
        return prevProgress + 0.05; 
      });
    }, 150); 

    return () => clearInterval(interval); 
  }, [navigation, progress]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/splashScreen.png')}
        style={styles.image}
        resizeMode="contain"
      />
      <Text style={styles.loadingText}>Loading Brands...</Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
      </View>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  image: {
    maxWidth: width/2,
    maxHeight: height/2,
    alignContent: 'flex-end',
    justifyContent: 'flex-end',
  },
  loadingText: {
    fontSize: 18,
    color: 'black',
    fontFamily: 'bold',
    fontWeight: '600',
  },
   progressBarContainer: {
        height: 10,
        width: '60%',
        backgroundColor: '#e0e0e0',
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        width: width/2,
        backgroundColor: 'black',
    },
});

export default SplashScreen;