import React, { useEffect, useState } from 'react';
import {
  View, Text, Button, FlatList, Linking, Alert,
  StyleSheet, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AdminPanel = () => {
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();
  const BASE_URL = 'http://192.168.68.134:5000';

  useEffect(() => {
    fetchPending();
  }, []);

  const fetchPending = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await axios.get(`${BASE_URL}/api/admin/pending-users`, {
        headers: { Authorization: 'Bearer ' + token },
      });
      setPendingUsers(res.data);
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to fetch users.');
    }
    setLoading(false);
  };

  const approveUser = async (id) => {
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.post(`${BASE_URL}/api/admin/approve/${id}`, {}, {
        headers: { Authorization: 'Bearer ' + token },
      });
      Alert.alert('Success', 'User approved!');
      fetchPending();
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Approval failed.');
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.label}>Name: <Text style={styles.value}>{item.name}</Text></Text>
      <Text style={styles.label}>Role: <Text style={styles.value}>{item.role}</Text></Text>
      <Text style={styles.label}>Email: <Text style={styles.value}>{item.email}</Text></Text>
      <Text style={styles.label}>Status: <Text style={styles.value}>{item.status}</Text></Text>

      {item.govIdCard && (
        <TouchableOpacity
          onPress={() =>
            Linking.openURL(`${BASE_URL}/uploads/${item.govIdCard}`)
          }
        >
          <Text style={styles.link}>View ID Proof</Text>
        </TouchableOpacity>
      )}

      <View style={styles.buttonWrapper}>
        <Button title="Approve" onPress={() => approveUser(item._id)} color="#28a745" />
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Admin Panel – Verify Makers & Checkers</Text>
      <View style={styles.navBtn}>
        <Button title="Back to Home" onPress={() => navigation.navigate('Home')} color="#007bff" />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#fff" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={pendingUsers}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          ListEmptyComponent={
            <Text style={{ color: '#fff', textAlign: 'center', marginTop: 30 }}>
              No pending users to verify.
            </Text>
          }
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  header: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  navBtn: {
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  label: {
    color: '#ccc',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  value: {
    color: '#fff',
    fontWeight: 'normal',
  },
  link: {
    color: '#4FC3F7',
    textDecorationLine: 'underline',
    marginVertical: 6,
  },
  buttonWrapper: {
    marginTop: 10,
  },
});

export default AdminPanel;
