import React from 'react';
import {
  View,
  Image,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Alert,
} from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
  ImagePickerResponse,
  MediaType,
} from 'react-native-image-picker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type FaceUploadScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'FaceUpload'
>;

const { width, height } = Dimensions.get('window');

const FaceUploadScreen: React.FC<FaceUploadScreenProps> = ({ navigation }) => {
  const [imageUri, setImageUri] = React.useState<string | null>(null);

  const handleResponse = (response: ImagePickerResponse) => {
    if (response.didCancel) {
      console.log('User cancelled image picker');
    } else if (response.errorMessage) {
      Alert.alert('Error', 'Image picker failed: ' + response.errorMessage);
    } else if (response.assets && response.assets.length > 0) {
      const uri = response.assets[0].uri;
      setImageUri(uri || null);
    }
  };

  const handleUpload = () => {
    if (imageUri) {
      navigation.navigate('UploadProgress', { imageUri });
    } else {
      Alert.alert('No Image', 'Please select or capture an image first.');
    }
  }

  const handleImagePick = (fromCamera: boolean) => {
    const options = {
      mediaType: 'photo' as MediaType,
      quality: 1,
      includeBase64: false,
      maxHeight: 400,
      maxWidth: 400,
    };

    if (fromCamera) {
      launchCamera(options, handleResponse);
    } else {
      launchImageLibrary(options, handleResponse);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.subTitle}>FACIAL ATTRIBUTES</Text>
        <Text style={styles.title}>Let's add a Photo</Text>
        <View style={styles.separator} />
      </View>

      <View style={styles.imageContainer}>
        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.uploadedImagePreview}
            resizeMode="cover"
          />
        ) : (
          <Image
            source={require('../../assets/faceUpload1.png')}
            style={styles.headerImage}
            resizeMode="contain"
          />
        )}
      </View>

      {!imageUri ?
      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => handleImagePick(false)}
        >
          <Image
            source={require('../../assets/photo.png')}
            style={styles.icon}
          />
          <Text style={styles.buttonText}>From Gallery</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handleImagePick(true)}
        >
          <Image
            source={require('../../assets/Camera.png')}
            style={styles.icon}
          />
          <Text style={styles.buttonText}>Take a Selfie</Text>
        </TouchableOpacity>
      </View> :
      <TouchableOpacity style={styles.uploadBottomButton} onPress={() => handleUpload()}>
        <Text style={styles.uploadBottomButtonText}>UPLOAD</Text>
      </TouchableOpacity> }

    </View>
  );
};

export default FaceUploadScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingVertical: 50,
  },
  header: {
    width: '100%',
    alignSelf: 'flex-start',
  },
  subTitle: {
    fontSize: 14,
    opacity: 0.6,
    color: 'grey',
    marginBottom: 8,
    fontWeight: '300',
    textAlign: 'left',
    marginLeft: 30,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: 'grey',
    opacity: 0.8,
    marginBottom: 16,
    textAlign: 'left',
    marginLeft: 30,
  },
  separator: {
    height: 1,
    backgroundColor: '#ccc',
    width: '100%',
    marginBottom: 30,
  },

  imageContainer: {
    width: width * 0.9,
    height: width * 0.9,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 60,
    flex:1
  },

  headerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  uploadedImagePreview: {
    width: width * 0.55,
    height: width * 0.55,
    borderRadius: width * 0.28,
    borderWidth: 2,
  },

  buttonWrapper: {
    width: '80%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    width: 36,
    height: 36,
    resizeMode: 'contain',
    marginBottom: 6,
  },
  buttonText: {
    color: 'black',
    fontWeight: '500',
    fontSize: 15,
  },
  uploadBottomButton: {
    position: 'absolute',
    bottom: 40,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#000000',
    paddingVertical: 14,
    elevation: 3,
  },

  uploadBottomButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'light',
  },

});
