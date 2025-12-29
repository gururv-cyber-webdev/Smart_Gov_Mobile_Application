import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const RoleSelection = () => {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../assets/bg.jpg')} // Replace with bg.gif if you prefer
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Select Registration Type</Text>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('RegisterUser')}>
          <Text style={styles.buttonText}>User</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('RegisterMaker')}>
          <Text style={styles.buttonText}>Maker</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('RegisterChecker')}>
          <Text style={styles.buttonText}>Checker</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.backButton]} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.buttonText}>Back</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
    paddingBottom: 50,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  heading: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#28a745',
    paddingVertical: 15,
    marginVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButton: {
    backgroundColor: '#6c757d',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});

export default RoleSelection;
