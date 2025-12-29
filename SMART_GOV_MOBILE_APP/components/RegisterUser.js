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
import * as DocumentPicker from 'expo-document-picker';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';

const RegisterUser = () => {
  const navigation = useNavigation();

  const [form, setForm] = useState({
    name: '', email: '', password: '', dob: '', age: '', address: '',
    caste: '', religion: '', community: '', income: '', occupation: '',
    phone: '', idProofType: '', isPhysicallyChallenged: 'no',
  });

  const [photo, setPhoto] = useState(null);
  const [idProof, setIdProof] = useState(null);

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const pickDocument = async (type) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'image/*',
        multiple: false,
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = {
        uri: result.assets[0].uri,
        name: result.assets[0].name,
        type: result.assets[0].mimeType || 'image/jpeg',
      };

      if (type === 'photo') setPhoto(file);
      else setIdProof(file);
    } catch (err) {
      console.error(err);
      Alert.alert('Error picking file');
    }
  };

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password) {
      Alert.alert('Missing Fields', 'Please fill in all required fields.');
      return;
    }

    const data = new FormData();
    Object.entries(form).forEach(([key, val]) => data.append(key, val));
    data.append('role', 'user');

    if (photo) data.append('photo', photo);
    if (idProof) data.append('idProofImage', idProof);

    try {
      await axios.post('http://192.168.68.134:5000/api/auth/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      Alert.alert('Success', 'Registration Successful!');
      navigation.navigate('Login');
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Registration failed.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.overlay}>
        <Text style={styles.title}>User Registration</Text>

        <TextInput value={form.name} style={styles.input} placeholder="Name" onChangeText={(val) => handleChange('name', val)} />
        <TextInput value={form.email} style={styles.input} placeholder="Email" onChangeText={(val) => handleChange('email', val)} />
        <TextInput value={form.password} style={styles.input} placeholder="Password" secureTextEntry onChangeText={(val) => handleChange('password', val)} />
        <TextInput value={form.dob} style={styles.input} placeholder="Date of Birth (YYYY-MM-DD)" onChangeText={(val) => handleChange('dob', val)} />
        <TextInput value={form.age} style={styles.input} placeholder="Age" onChangeText={(val) => handleChange('age', val)} />
        <TextInput value={form.address} style={styles.input} placeholder="Address" onChangeText={(val) => handleChange('address', val)} />
        <TextInput value={form.caste} style={styles.input} placeholder="Caste" onChangeText={(val) => handleChange('caste', val)} />

        <Picker selectedValue={form.religion} onValueChange={(val) => handleChange('religion', val)} style={styles.input}>
          <Picker.Item label="--Select Religion--" value="" />
          <Picker.Item label="HINDU" value="HINDU" />
          <Picker.Item label="MUSLIM" value="MUSLIM" />
          <Picker.Item label="CHRISTIAN" value="CHRISTIAN" />
        </Picker>

        <Picker selectedValue={form.community} onValueChange={(val) => handleChange('community', val)} style={styles.input}>
          <Picker.Item label="--Select Community--" value="" />
          <Picker.Item label="BC" value="BC" />
          <Picker.Item label="MBC" value="MBC" />
          <Picker.Item label="OC" value="OC" />
          <Picker.Item label="SC" value="SC" />
          <Picker.Item label="ST" value="ST" />
        </Picker>

        <TextInput value={form.income} style={styles.input} placeholder="Annual Income" onChangeText={(val) => handleChange('income', val)} />
        <TextInput value={form.occupation} style={styles.input} placeholder="Occupation" onChangeText={(val) => handleChange('occupation', val)} />
        <TextInput value={form.phone} style={styles.input} placeholder="Phone" onChangeText={(val) => handleChange('phone', val)} />
        <TextInput value={form.idProofType} style={styles.input} placeholder="ID Proof Type" onChangeText={(val) => handleChange('idProofType', val)} />

        <TouchableOpacity onPress={() => pickDocument('idProof')} style={styles.fileButton}>
          <Text style={styles.buttonText}>{idProof ? ` ${idProof.name}` : 'Upload ID Proof'}</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => pickDocument('photo')} style={styles.fileButton}>
          <Text style={styles.buttonText}>{photo ? ` ${photo.name}` : 'Upload Photo'}</Text>
        </TouchableOpacity>

        <Picker selectedValue={form.isPhysicallyChallenged} onValueChange={(val) => handleChange('isPhysicallyChallenged', val)} style={styles.input}>
          <Picker.Item label="Physically Challenged?" />
          <Picker.Item label="No" value="no" />
          <Picker.Item label="Yes" value="yes" />
        </Picker>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Home')}>
          <Text style={{ color: '#ccc', marginTop: 10, textAlign: 'center' }}>Back to Home</Text>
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
  submitButton: {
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

export default RegisterUser;
