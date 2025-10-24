import React, { useState, useEffect } from 'react';
import { View, Image, StyleSheet, Text, Dimensions, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type ProgressScreenProps = NativeStackScreenProps<RootStackParamList, 'UploadProgress'>;

const { width } = Dimensions.get('window');

const ProgressScreen: React.FC<ProgressScreenProps> = ({ navigation, route }) => {
  const [progress, setProgress] = useState(0.1); 

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prevProgress => {
        if (prevProgress >= 1) {
          clearInterval(interval);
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
        source={require('../../assets/success.png')}
        style={styles.headerImage} 
        resizeMode="contain" 
      />
    <View style={styles.progressBarTextContainer}>
      <Text style={styles.progressText}>Selfie captured perfectly! </Text>
      <Text style={styles.progressText}>Let's build your own fashion avatar.</Text>
    </View>
      

      <View style={styles.progressBarContainer}> 
        <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        padding: 20,
        gap: 20,
    },
    headerImage: {
        width: width * 0.4,
        height: width * 0.4,
        marginBottom: 20,
    },
    uploadedImagePreview: {
        width: 150,
        height: 150,
        borderRadius: 75,
        marginBottom: 30,
        borderWidth: 3,
        borderColor: '#007AFF',
    },
    progressText: {
        fontSize: 18,
        marginBottom: 5,
        fontWeight: '300',
        textAlign: 'left',
        marginLeft: 30,
    },
    progressBarTextContainer: {
        width: '90%',
        marginBottom: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    progressBarContainer: {
        height: 10,
        width: '90%',
        backgroundColor: '#e0e0e0',
        borderRadius: 5,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        width: width/2,
        backgroundColor: 'black',
    },
    percentageText: {
        marginTop: 5,
        fontSize: 14,
        color: '#666',
    }
});

export default ProgressScreen;