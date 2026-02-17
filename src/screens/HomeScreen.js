
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AudioRecord from 'react-native-audio-record';
import RNFS from 'react-native-fs';

import Features from '../components/Features';

const HomeScreen = () => {
  const [messages, setMessages] = useState([]);
  const [recording, setRecording] = useState(false);

  const scrollViewRef = useRef(null);

  // 🎤 Permission
  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  // 🎧 Init Audio
  useEffect(() => {
    AudioRecord.init({
      sampleRate: 16000,
      channels: 1,
      bitsPerSample: 16,
      wavFile: 'voice_record.wav',
    });
  }, []);

  // 🎙 Start Recording
  const startRecording = async () => {
    const ok = await requestPermission();
    if (!ok) return;

    setRecording(true);
    AudioRecord.start();
  };

  // ⏹ Stop Recording

  //
  const stopRecording = async () => {
    const audioPath = await AudioRecord.stop();
    setRecording(false);
    convertSpeechToText(audioPath);
  . ;
z
  // 🔥 SPEECH TO TEXT (REAL)
  const convertSpeechToText = async filePath => {
    try {
      const base64Audio = await RNFS.readFile(filePath, 'base64');

      const response = await fetch(
        'https://speech.googleapis.com/v1/speech:recognize?key=YOUR_GOOGLE_API_KEY',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            config: {
              encoding: 'LINEAR16',
              sampleRateHertz: 16000,
              languageCode: 'en-US',
            },
            audio: {
              content: base64Audio,
            },
          }),
        }
      );

      const data = await response.json();

      if (!data.results) {
        addMessage('assistant', 'I could not hear you, please try again.');
        return;
      }

      const spokenText =
        data.results[0].alternatives[0].transcript;

      addMessage('user', spokenText);
      addMessage('assistant', 'Speech converted successfully ✅');
    } catch (error) {
      console.log(error);
      addMessage('assistant', 'Speech recognition failed ❌');
    }
  };

  const addMessage = (role, content) => {
    setMessages(prev => [...prev, { role, content }]);
    updateScrollView();
  };

  const updateScrollView = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 200);
  };

  const clear = () => setMessages([]);

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <Image source={require('../assets/ChatGPT.png')} style={styles.image} />

        {messages.length > 0 ? (
          <View>
            <Text style={styles.headerText}>Assistant</Text>
            <View style={styles.cardcontainer}>
              <ScrollView ref={scrollViewRef}>
                {messages.map((m, i) => (
                  <View
                    key={i}
                    style={
                      m.role === 'assistant'
                        ? styles.returncardcontainer
                        : styles.returncard
                    }>
                    <Text>{m.content}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
        ) : (
          <Features />
        )}

        <View style={styles.controlswrapper}>
          {!recording ? (
            <TouchableOpacity onPress={startRecording}>
              <Image
                source={require('../assets/recording.png')}
                style={styles.recordingimage}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={stopRecording}>
              <Image
                source={require('../assets/red icon.png')}
                style={styles.recordingimage}
              />
            </TouchableOpacity>
          )}

          {messages.length > 0 && (
            <TouchableOpacity onPress={clear} style={styles.buttoncontainer}>
              <Text>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 12,
  },

  image: {
    width: 100,
    height: 100,
    marginBottom: 6,
    alignSelf: 'center',
  },

  headerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },

  cardcontainer: {
    height: 400,
    backgroundColor: '#E5E7EB',
    borderRadius: 20,
    padding: 10,
  },

  returntext: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: 8,
  },

  returncard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    maxWidth: '75%',
  },

  returncardcontainer: {
    backgroundColor: '#b6f5d0',
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    alignSelf: 'flex-start',
    maxWidth: '75%',
  },

  imgcontainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    marginBottom: 10,
  },

  imagestyle: {
    width: 220,
    height: 160,
    borderRadius: 14,
    marginTop: 10,
  },
  controlswrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 24,
    marginTop: 24,
  },

  recording: {
    width: 70,
    height: 70,
    borderRadius: 35,
    // backgroundColor: '#22c55e', // green circle
    alignItems: 'center',
    justifyContent: 'center',
    // elevation: 5, // Android shadow
    marginBottom: 15,
    marginLeft:15,
  },

  recordingimage: {
    width: 60,
    height: 60,
    // tintColor: '#fff', // white mic icon
  },

  stopbuttoncontainer: {
    backgroundColor: '#ef4444',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
  },

  stopcontainer: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  buttoncontainer: {
    backgroundColor: '#d1d5db',
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 20,
    marginRight: 40,
    marginBottom: 20,
  },

  textcontainer: {
    color: '#4b5563',
    fontSize: 14,
    fontWeight: '600',
  },



});
    