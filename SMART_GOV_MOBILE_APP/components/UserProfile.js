import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Alert,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Image,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as DocumentPicker from 'expo-document-picker';
import { useNavigation } from '@react-navigation/native';

const API_BASE = 'http://192.168.68.134:5000';

const UserProfile = () => {
  const navigation = useNavigation();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [editing, setEditing] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [idProof, setIdProof] = useState(null);
  const [eligibleSchemes, setEligibleSchemes] = useState([]);

  const fetchToken = async () => AsyncStorage.getItem('token');

  useEffect(() => {
    (async () => {
      try {
        const token = await fetchToken();
        const res = await axios.get(`${API_BASE}/api/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error(err);
        Alert.alert('Error', 'Unable to fetch profile.');
      }
    })();
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setUser((prev) => ({ ...prev, [field]: value }));
  }
    
    

  const pickFile = async (type) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'image/*',
        copyToCacheDirectory: true,
      });
      if (result.canceled) return;

      const file = {
        uri: result.assets[0].uri,
        name: result.assets[0].name,
        type: result.assets[0].mimeType || 'image/jpeg',
      };
      type === 'photo' ? setPhoto(file) : setIdProof(file);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'File selection failed.');
    }
  };

  const handleSubmit = async () => {
    try {
      const token = await fetchToken();
      const data = new FormData();
      Object.entries(formData).forEach(([k, v]) => data.append(k, v));
      if (photo) data.append('photo', photo);
      if (idProof) data.append('idProofImage', idProof);

      await axios.put(`${API_BASE}/api/user/update`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });
      Alert.alert('Success', 'Profile updated!');
      setEditing(false);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Update failed.');
    }
  };

  const fetchEligibleSchemes = async () => {
    try {
      const token = await fetchToken();
      const res = await axios.get(`${API_BASE}/api/user/eligible-schemes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEligibleSchemes(res.data);
      if (res.data.length === 0) {
        Alert.alert('No Schemes', 'No eligible schemes found.');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Could not fetch schemes.');
    }
  };

  if (!user)
    return <Text style={{ margin: 20, color: '#fff' }}>Loading…</Text>;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>User Profile</Text>

        {user.photo && (
          <Image
            source={{ uri: `${API_BASE}/uploads/${user.photo}` }}
            style={styles.profileImage}
          />
        )}

        {!editing ? (
          <>
            {[['Name', user.name],
              ['Age', user.age],
              ['Address', user.address],
              ['Income', user.income],
              ['Caste', user.caste],
              ['Community', user.community],
              ['Religion', user.religion],
              ['DOB', user.dob?.substring(0, 10)],
              ['Physically Challenged', user.isPhysicallyChallenged === 'true' ? 'Yes' : 'No'],
              ['Occupation', user.occupation],
              ['Email', user.email],
              ['Phone', user.phone],
            ].map(([label, val]) => (
              <Text key={label} style={styles.label}>
                {label}: {val}
              </Text>
            ))}

            <Text style={styles.label}>
              ID Proof:{' '}
              <Text
                style={styles.link}
                onPress={() =>
                  Linking.openURL(`${API_BASE}/uploads/${user.idProofImage}`)
                }>
                View
              </Text>
            </Text>

            <TouchableOpacity style={styles.button} onPress={() => setEditing(true)}>
              <Text style={styles.buttonText}>Edit Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.schemeBtn} onPress={fetchEligibleSchemes}>
              <Text style={styles.buttonText}>Search Eligible Schemes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => navigation.navigate('Login')}>
              <Text style={styles.buttonText}>Logout</Text>
            </TouchableOpacity>

            {eligibleSchemes.length > 0 && (
              <View style={styles.schemeList}>
                <Text style={styles.schemeTitle}>Eligible Schemes:</Text>
                {eligibleSchemes.map((scheme) => (
                    <View key={scheme._id} style={styles.schemeItem}>
                        <Text style={{ color: '#fff', fontSize: 16 }}>{scheme.schemeName}</Text>
                        {scheme.eligibility?.link_to_scheme ? (
                        <Text
                            style={styles.link}
                            onPress={() => Linking.openURL(scheme.eligibility.link_to_scheme)}
                        >
                            Open Link
                        </Text>
                        ) : (
                        <Text style={{ color: '#aaa' }}>No valid link available</Text>
                        )}
                    </View>
                    ))}

              </View>
            )}
          </>
        ) : (
          <>
            {[['name', 'Name'],
              ['age', 'Age'],
              ['address', 'Address'],
              ['income', 'Income'],
              ['caste', 'Caste'],
              ['community', 'Community'],
              ['religion', 'Religion'],
              ['dob', 'DOB'],
              ['occupation', 'Occupation'],
              ['phone', 'Phone'],
            ].map(([field, placeholder]) => (
              <TextInput
                key={field}
                placeholder={placeholder}
                value={formData[field]?.toString()}
                onChangeText={(val) => handleChange(field, val)}
                style={styles.input}
              />
            ))}

            <TouchableOpacity style={styles.uploadBtn} onPress={() => pickFile('photo')}>
              <Text style={styles.buttonText}>
                {photo ? 'Photo Selected ' : 'Upload New Photo'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.uploadBtn} onPress={() => pickFile('idProof')}>
              <Text style={styles.buttonText}>
                {idProof ? 'ID Proof Selected ' : 'Upload ID Proof'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Save Changes</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={() => setEditing(false)}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </View>
  );
};

/* ─────────────────────────── Styles ────────────────────────── */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  content: { padding: 20 },
  title: { fontSize: 24, color: '#fff', textAlign: 'center', marginBottom: 20 },
  label: { color: '#fff', marginBottom: 6, fontSize: 16 },
  input: {
    backgroundColor: '#333',
    color: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
  },
  link: { color: '#4FC3F7', textDecorationLine: 'underline' },
  button: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  schemeBtn: {
    backgroundColor: '#17a2b8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  logoutButton: {
    backgroundColor: '#dc3545',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  uploadBtn: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 6,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  schemeList: { marginTop: 18 },
  schemeTitle: { fontSize: 18, color: '#fff', marginBottom: 8 },
  schemeItemContainer: {
    backgroundColor: '#222',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  schemeName: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  schemeLink: {
    color: '#4FC3F7',
    textDecorationLine: 'underline',
    marginTop: 4,
    fontSize: 14,
  },
});

export default UserProfile;
