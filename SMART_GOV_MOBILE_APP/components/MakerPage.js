import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const MakerPage = () => {
  const navigation = useNavigation();
  const [form, setForm] = useState({
    department: '',
    origin: '',
    schemeName: '',
    announcedDate: '',
    source: '',
    link_to_scheme: '',
  });

  const [token, setToken] = useState('');

  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await AsyncStorage.getItem('token');
      if (storedToken) setToken('Bearer ' + storedToken);
    };
    loadToken();
  }, []);

  const handleChange = (name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      await axios.post('http://192.168.68.134:5000/api/maker/submit-scheme', form, {
        headers: { Authorization: token },
      });
      Alert.alert('Success', 'Scheme submitted for review!');
      navigation.navigate('MakerProfile');
    } catch (err) {
      console.error(err);
      Alert.alert('Submission Failed', 'Please try again later.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Submit a New Scheme</Text>

      {renderInput('Department', 'department')}
      {renderInput('Origin', 'origin')}
      {renderInput('Scheme Name', 'schemeName')}
      {renderInput('Announced Date (YYYY-MM-DD)', 'announcedDate')}
      {renderInput('Source', 'source')}
      {renderInput('Link to Scheme', 'link_to_scheme', 'url')}

      <Button title="Submit Scheme" onPress={handleSubmit} />
    </ScrollView>
  );

  function renderInput(label, key, keyboardType = 'default') {
    return (
      <View style={styles.inputContainer}>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={styles.input}
          placeholder={label}
          value={form[key]}
          onChangeText={(value) => handleChange(key, value)}
          keyboardType={keyboardType}
        />
      </View>
    );
  }
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#111',
  },
  heading: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    color: '#fff',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#333',
    padding: 10,
    color: '#fff',
    borderRadius: 8,
  },
});

export default MakerPage;
