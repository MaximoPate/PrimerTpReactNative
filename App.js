import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


import logo from './assets/images.png';


const USUARIO_VALIDO = 'simon@galaxies.dev';
const CLAVE_VALIDA = '1234567';

export default function App() {
  const [email, setEmail] = useState('');
  const [clave, setClave] = useState('');

  const handleIngresar = () => {
    if (!email || !clave) {
      Alert.alert('Error', 'Completá usuario y contraseña.');
      return;
    }

    if (email === USUARIO_VALIDO && clave === CLAVE_VALIDA) {
      Alert.alert('Ingreso exitoso', `Bienvenido, ${email}!`);
    } else {
      Alert.alert('Error', 'Usuario o contraseña incorrectos.');
    }
  };

  const handleOlvidasteClave = () => {
    Alert.alert('Recuperar clave', 'Funcionalidad no implementada todavía.');
  };

  const handleCrearCuenta = () => {
    Alert.alert('Crear cuenta', 'Funcionalidad no implementada todavía.');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#6A4FE0" />

        <View style={styles.header}>
          <Text style={styles.headerText}>Login App (Apellido, Apellido)</Text>
        </View>

        <View style={styles.body}>
          <View style={styles.logoContainer}>
            <Image source={logo} style={styles.logo} resizeMode="contain" />
          </View>

          <TextInput
            style={styles.input}
            placeholder="usuario@email.com"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />

          <TextInput
            style={styles.input}
            placeholder="Contraseña"
            placeholderTextColor="#999"
            value={clave}
            onChangeText={setClave}
            secureTextEntry
          />

          <TouchableOpacity style={styles.button} onPress={handleIngresar}>
            <Text style={styles.buttonText}>INGRESAR</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleOlvidasteClave}>
            <Text style={styles.link}>¿Olvidaste la clave?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleCrearCuenta}>
            <Text style={styles.link}>Crear Cuenta</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  header: {
    backgroundColor: '#6A4FE0',
    paddingVertical: 16,
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  body: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  logoContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingVertical: 30,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 2,
  },
  logo: {
    width: 220,
    height: 90,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#C9B6F2',
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    fontSize: 14,
    color: '#333',
  },
  button: {
    backgroundColor: '#7B5DE0',
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 18,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  link: {
    textAlign: 'center',
    color: '#333',
    marginBottom: 12,
    fontSize: 13,
  },
});