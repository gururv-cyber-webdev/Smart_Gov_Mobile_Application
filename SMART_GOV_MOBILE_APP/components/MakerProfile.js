import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, Button, Image, StyleSheet,
  ScrollView, Alert, Linking,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { Picker } from '@react-native-picker/picker';

const MakerProfile = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);

  const fetchToken = async () => await AsyncStorage.getItem('token');

  useEffect(() => {
    const fetchUser = async () => {
      const token = await fetchToken();
      try {
        const res = await axios.get('http://192.168.68.134:5000/api/maker/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
        Alert.alert("Error", "Unable to fetch profile.");
      }
    };
    fetchUser();
  }, []);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setUser(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const token = await fetchToken();
    try {
      await axios.put(`http://192.168.68.134:5000/api/maker/update/${user._id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      Alert.alert("Success", "Profile updated!");
      setEditing(false);
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Update failed.");
    }
  };

  if (!user) return <Text style={{ margin: 20, color: '#fff' }}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Maker Profile</Text>

        {user?.photo && (
          <Image
            source={{ uri: `http://192.168.68.134:5000/uploads/${user.photo}` }}
            style={styles.profileImage}
          />
        )}

        {!editing ? (
          <>
            <Text style={styles.label}>Name: {user.name}</Text>
            <Text style={styles.label}>Age: {user.age}</Text>
            <Text style={styles.label}>Address: {user.address}</Text>
            <Text style={styles.label}>Annual Income: {user.income}</Text>
            <Text style={styles.label}>Caste: {user.caste}</Text>
            <Text style={styles.label}>Community: {user.community}</Text>
            <Text style={styles.label}>Religion: {user.religion}</Text>
            <Text style={styles.label}>DOB: {user.dob?.substring(0, 10)}</Text>
            <Text style={styles.label}>Physically Challenged: {user.isPhysicallyChallenged === 'true' ? 'Yes' : 'No'}</Text>
            <Text style={styles.label}>Occupation: {user.occupation}</Text>
            <Text style={styles.label}>Email: {user.email}</Text>
            <Text style={styles.label}>Phone: {user.phone}</Text>
            <Text style={styles.label}>Gov Email: {user.govEmail}</Text>

            <Text style={styles.label}>
              ID Proof: {' '}
              <Text
                style={styles.link}
                onPress={() =>
                  Linking.openURL(`http://192.168.68.134:5000/uploads/${user.govIdCard}`)
                }>
                View
              </Text>
            </Text>

            <Button title="Edit Profile" onPress={() => setEditing(true)} />
            <Button title="Update New Scheme" onPress={() => navigation.navigate('MakerPage')} />
            <Button title="Logout" onPress={() => navigation.navigate('Login')} />
          </>
        ) : (
          <>
            <TextInput placeholder="Name" value={formData.name} onChangeText={(val) => handleChange('name', val)} style={styles.input} />
            <TextInput placeholder="Age" value={formData.age} onChangeText={(val) => handleChange('age', val)} style={styles.input} />
            <TextInput placeholder="Address" value={formData.address} onChangeText={(val) => handleChange('address', val)} style={styles.input} />
            <TextInput placeholder="Income" value={formData.income} onChangeText={(val) => handleChange('income', val)} style={styles.input} />
            <TextInput placeholder="Caste" value={formData.caste} onChangeText={(val) => handleChange('caste', val)} style={styles.input} />
            <TextInput placeholder="Community" value={formData.community} onChangeText={(val) => handleChange('community', val)} style={styles.input} />
            <TextInput placeholder="Religion" value={formData.religion} onChangeText={(val) => handleChange('religion', val)} style={styles.input} />
            <TextInput placeholder="DOB" value={formData.dob?.substring(0, 10)} onChangeText={(val) => handleChange('dob', val)} style={styles.input} />

            <Picker
              selectedValue={formData.isPhysicallyChallenged}
              onValueChange={(val) => handleChange('isPhysicallyChallenged', val)}
              style={styles.input}
            >
              <Picker.Item label="Physically Challenged?" value="" />
              <Picker.Item label="Yes" value="true" />
              <Picker.Item label="No" value="false" />
            </Picker>

            <TextInput placeholder="Occupation" value={formData.occupation} onChangeText={(val) => handleChange('occupation', val)} style={styles.input} />
            <TextInput placeholder="Phone" value={formData.phone} onChangeText={(val) => handleChange('phone', val)} style={styles.input} />
            <TextInput placeholder="Gov Email" value={formData.govEmail} onChangeText={(val) => handleChange('govEmail', val)} style={styles.input} />

            <Button title="Save Changes" onPress={handleSubmit} />
            <Button title="Cancel" onPress={() => setEditing(false)} />
          </>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
  },
  link: {
    color: '#4FC3F7',
    textDecorationLine: 'underline',
  },
});

export default MakerProfile;
