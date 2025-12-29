import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';
import { useNavigation } from '@react-navigation/native';

const CheckerPage = () => {
  const navigation = useNavigation();
  const [pendingSchemes, setPendingSchemes] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [minAge, setMinAge] = useState('');
  const [maxAge, setMaxAge] = useState('');
  const [income, setIncome] = useState('');
  const [caste, setCaste] = useState('');
  const [community, setCommunity] = useState('');
  const [religion, setReligion] = useState('');
  const [isPhysicallyChallenged, setIsPhysicallyChallenged] = useState('');
  const [linkToScheme, setLinkToScheme] = useState('');

  const BASE_URL = 'http://192.168.68.134:5000';

  const fetchPendingSchemes = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${BASE_URL}/api/checker/pending-schemes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPendingSchemes(res.data);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to fetch schemes');
    }
  };

  useEffect(() => {
    fetchPendingSchemes();
  }, []);

  const handleApprove = async () => {
    if (!minAge || !maxAge || !income || !caste || !community || !religion || !linkToScheme) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      const data = new FormData();
      data.append('minAge', minAge);
      data.append('maxAge', maxAge);
      data.append('income', income);
      data.append('caste', caste);
      data.append('community', community);
      data.append('religion', religion);
      data.append('isPhysicallyChallenged', isPhysicallyChallenged.toLowerCase() === 'yes' ? 'true' : 'false');
      data.append('link_to_scheme', linkToScheme);

      await axios.post(`${BASE_URL}/api/checker/approve-scheme/${selectedScheme._id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      Alert.alert('Success', 'Scheme approved!');
      setSelectedScheme(null);
      fetchPendingSchemes();
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Approval failed');
    }
  };

  if (!selectedScheme) {
    return (
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Pending Schemes</Text>
        {pendingSchemes.length === 0 && (
          <Text style={{ textAlign: 'center', color: '#555' }}>No schemes to verify</Text>
        )
       
            
        }
         <View>
          <Button title="Back" onPress={() => navigation.navigate('CheckerProfile')} color="#6c757d" /> 
        </View>
        {pendingSchemes.map((scheme) => (
          <View key={scheme._id} style={styles.card}>
            <Text style={styles.schemeName}>{scheme.schemeName}</Text>
            <Text>Submitted by: {scheme.submittedBy.name} ({scheme.submittedBy.email})</Text>
            <TouchableOpacity onPress={() => Linking.openURL(scheme.link_to_scheme)}>
              <Text style={styles.link}>View Scheme</Text>
            </TouchableOpacity>
            <Button title="Verify & Approve" onPress={() => setSelectedScheme(scheme)} />
          </View>
        ))}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Approving: {selectedScheme.schemeName}</Text>
      <TextInput style={styles.input} placeholder="Min Age" value={minAge} onChangeText={setMinAge} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Max Age" value={maxAge} onChangeText={setMaxAge} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Income" value={income} onChangeText={setIncome} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Caste" value={caste} onChangeText={setCaste} />
      <TextInput style={styles.input} placeholder="Community" value={community} onChangeText={setCommunity} />
      <TextInput style={styles.input} placeholder="Religion" value={religion} onChangeText={setReligion} />
      <TextInput style={styles.input} placeholder="Physically Challenged (Yes/No)" value={isPhysicallyChallenged} onChangeText={setIsPhysicallyChallenged} />
      <TextInput style={styles.input} placeholder="Link to Scheme" value={linkToScheme} onChangeText={setLinkToScheme} />

      <View style={{ marginVertical: 10 }}>
        <Button title="Approve Scheme" onPress={handleApprove} color="#28a745" />
      </View>
      <Button title="Cancel" onPress={() => setSelectedScheme(null)} color="#6c757d" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#111' },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  schemeName: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  link: {
    color: '#007bff',
    textDecorationLine: 'underline',
    marginBottom: 10,
    marginTop: 5,
  },
});

export default CheckerPage;
