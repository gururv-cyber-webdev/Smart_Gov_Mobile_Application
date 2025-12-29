import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet, ScrollView, Image, Alert, Linking
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const CheckerProfile = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);

  const BASE_URL = 'http://192.168.68.134:5000';

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        const res = await axios.get(`${BASE_URL}/api/checker/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'Failed to fetch profile');
      }
    };
    fetchUser();
  }, []);

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const updatedData = {
        ...formData,
        isPhysicallyChallenged:
          formData.isPhysicallyChallenged === 'true' ||
          formData.isPhysicallyChallenged === true ||
          formData.isPhysicallyChallenged === 'Yes'
      };

      await axios.put(`${BASE_URL}/api/checker/update/${user._id}`, updatedData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Alert.alert('Success', 'Profile updated');
      setEditing(false);
    } catch (err) {
      console.error(err);
      Alert.alert('Update failed');
    }
  };

  const handleOpenGovId = () => {
    Linking.openURL(`${BASE_URL}/uploads/${user.govIdCard}`);
  };

  if (!user) return <Text style={styles.loading}>Loading...</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image
        source={{ uri: `${BASE_URL}/uploads/${user.photo}` }}
        style={styles.image}
      />

      {renderField('Name', 'name')}
      {renderField('Age', 'age')}
      {renderField('Address', 'address')}
      {renderField('Annual Income', 'income')}
      {renderField('Caste', 'caste')}
      {renderField('Community', 'community')}
      {renderField('Religion', 'religion')}
      {renderField('DOB', 'dob', true)}
      {renderPicker('Physically Challenged', 'isPhysicallyChallenged')}
      {renderField('Occupation', 'occupation')}
      {renderField('Phone', 'phone')}
      {renderField('Gov Email', 'govEmail')}
      {renderField('Joining Date', 'joiningDate', true)}
      {renderField('Department', 'department')}

      <View style={styles.linkBox}>
        <Text style={styles.linkLabel}>Gov ID Proof:</Text>
        <Text onPress={handleOpenGovId} style={styles.link}>View Document</Text>
      </View>

      <View style={styles.buttonRow}>
        {editing ? (
          <>
            <Button title="Save" onPress={handleSubmit} />
            <Button title="Cancel" onPress={() => setEditing(false)} />
          </>
        ) : (
          <Button title="Edit Profile" onPress={() => setEditing(true)} />
        )}
        <View style={{ marginTop: 10 }}>
          
         
           <Button title="Update New Scheme" onPress={() => navigation.navigate('CheckerPage')} />
        </View>
        
        <View style={{ marginTop: 10 }}>
          
         
          <Button title="Go Back" onPress={() => navigation.navigate('Login')} />
        </View>
      </View>
    </ScrollView>
  );

  function renderField(label, key, isDate = false) {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}:</Text>
        {editing ? (
          <TextInput
            style={styles.input}
            value={formData[key]?.toString()}
            onChangeText={(value) => handleChange(key, value)}
            placeholder={label}
          />
        ) : (
          <Text style={styles.value}>
            {formData[key]?.toString().substring(0, isDate ? 10 : undefined)}
          </Text>
        )}
      </View>
    );
  }

  function renderPicker(label, key) {
    const value = formData[key] === true || formData[key] === 'true' ? 'Yes' : 'No';
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}:</Text>
        {editing ? (
          <TextInput
            style={styles.input}
            value={value}
            onChangeText={(val) => handleChange(key, val === 'Yes' ? 'true' : 'false')}
            placeholder="Yes or No"
          />
        ) : (
          <Text style={styles.value}>{value}</Text>
        )}
      </View>
    );
  }
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  loading: {
    textAlign: 'center',
    marginTop: 100,
    fontSize: 18,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
  },
  field: {
    marginBottom: 12,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
  value: {
    color: '#555',
    fontSize: 16,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 6,
    backgroundColor: '#f9f9f9',
    marginTop: 4,
  },
  linkBox: {
    marginVertical: 15,
  },
  linkLabel: {
    fontWeight: 'bold',
  },
  link: {
    color: '#007bff',
    textDecorationLine: 'underline',
    marginTop: 4,
  },
  buttonRow: {
    marginTop: 20,
  },
});

export default CheckerProfile;
