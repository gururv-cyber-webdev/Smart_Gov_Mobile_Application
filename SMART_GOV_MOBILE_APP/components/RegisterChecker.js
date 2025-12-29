import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import axios from 'axios';
import * as DocumentPicker from 'expo-document-picker';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';

const RegisterChecker = () => {
  const navigation = useNavigation();

  const [formData, setFormData] = useState({
    name: '', age: '', address: '', income: '', caste: '', community: '',
    religion: '', dob: '', physicallyChallenged: '', occupation: '', email: '',
    phone: '', password: '', govEmail: '', joiningDate: '', department: ''
  });

  const [photo, setPhoto] = useState(null);
  const [govIdCard, setGovIdCard] = useState(null);

  const handleChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  const pickFile = async (type) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'image/*',
        multiple: false,
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets[0];
      const fileData = {
        uri: file.uri,
        name: file.name,
        type: file.mimeType || 'image/jpeg',
      };

      if (type === 'photo') setPhoto(fileData);
      else setGovIdCard(fileData);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'File selection failed');
    }
  };

  const handleSubmit = async () => {
    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      data.append(key, formData[key]);
    });
    data.append('role', 'checker');

    if (photo) {
      data.append('photo', photo);
    }

    if (govIdCard) {
      data.append('govIdCard', govIdCard);
    }

    try {
      await axios.post('http://192.168.68.134:5000/api/auth/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      Alert.alert('Success', 'Checker registration submitted for approval!');
      navigation.navigate('Login');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Registration failed!');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.overlay}>
        <Text style={styles.title}>Register as Checker</Text>

        {[
          'name', 'age', 'address', 'income', 'caste', 'occupation',
          'email', 'govEmail', 'phone', 'password', 'joiningDate', 'department'
        ].map((field) => (
          <TextInput
            key={field}
            style={styles.input}
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            secureTextEntry={field === 'password'}
            onChangeText={(val) => handleChange(field, val)}
          />
        ))}

        <TextInput
          style={styles.input}
          placeholder="Date of Birth (YYYY-MM-DD)"
          onChangeText={(val) => handleChange('dob', val)}
        />

        <Picker
          selectedValue={formData.community}
          onValueChange={(val) => handleChange('community', val)}
          style={styles.input}
        >
          <Picker.Item label="Select Community" value="" />
          <Picker.Item label="BC" value="BC" />
          <Picker.Item label="MBC" value="MBC" />
          <Picker.Item label="OC" value="OC" />
          <Picker.Item label="SC" value="SC" />
          <Picker.Item label="ST" value="ST" />
        </Picker>

        <Picker
          selectedValue={formData.religion}
          onValueChange={(val) => handleChange('religion', val)}
          style={styles.input}
        >
          <Picker.Item label="Select Religion" value="" />
          <Picker.Item label="Hindu" value="Hindu" />
          <Picker.Item label="Muslim" value="Muslim" />
          <Picker.Item label="Christian" value="Christian" />
        </Picker>

        <Picker
          selectedValue={formData.physicallyChallenged}
          onValueChange={(val) => handleChange('physicallyChallenged', val)}
          style={styles.input}
        >
          <Picker.Item label="Physically Challenged?" value="" />
          <Picker.Item label="Yes" value="Yes" />
          <Picker.Item label="No" value="No" />
        </Picker>

        <TouchableOpacity style={styles.fileButton} onPress={() => pickFile('photo')}>
          <Text style={styles.buttonText}>{photo ? ` ${photo.name}` : 'Upload Photo'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.fileButton} onPress={() => pickFile('govIdCard')}>
          <Text style={styles.buttonText}>{govIdCard ? ` ${govIdCard.name}` : 'Upload Govt ID Card'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={{ color: '#ccc', marginTop: 10, textAlign: 'center' }}>
            Back to Home
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  overlay: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  fileButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default RegisterChecker;
