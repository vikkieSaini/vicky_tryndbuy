import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type IntroScreenProps = NativeStackScreenProps<RootStackParamList, 'Intro'>;

const { width, height } = Dimensions.get('window');

const IntroScreen: React.FC<IntroScreenProps> = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/IntroScreen.png')}
        style={styles.topImage}
        resizeMode="contain"
      />

      <View style={styles.textBox}>
        <Text style={styles.text}>
          Hi, I am your fashion advisor. Let’s get you started with creating your
          mix & match fashion avatar.
        </Text>

        <TouchableOpacity
          style={styles.arrowContainer}
          onPress={() => navigation.navigate('FaceUpload')}
        >
          <Image
            source={require('../../assets/Arrow right-circle.png')}
            style={styles.arrowIcon}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default IntroScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topImage: {
    width: width * 0.9,
    height: height * 0.5,
    marginBottom: 0,
  },
  textBox: {
    width: width * 0.85,
    borderWidth: 0.5,
    borderColor: '#000',
    padding: 10,
    paddingBottom: 55,
    position: 'relative',
    justifyContent: 'center',
  },
  text: {
    fontSize: 22,
    color: '#000',
    letterSpacing: 1,
    textAlign: 'left',
    lineHeight: 30,
  },
  arrowContainer: {
    position: 'absolute',
    bottom: 15,
    right: 15,
  },
  arrowIcon: {
    width: 55,
    height: 55,
  },
});
