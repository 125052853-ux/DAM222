import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { actualizarUsuario } from '../services/usuariosService';

export default function ActualizarUsuarioScreen() {

  const params = useLocalSearchParams();
  const db = useSQLiteContext();

  const [nombre, setNombre] = useState(String(params.nombre ?? ""));
  const [edad, setEdad] = useState(String(params.edad ?? ""));

  const actualizarUsuarioBD = async () => {
    if (nombre.trim() === '' || edad.trim() === '') {
      Alert.alert('Aviso', 'Completa todos los campos');
      return;
    }
    if (isNaN(Number(edad)) || Number(edad) <= 0) {
      Alert.alert('Aviso', 'Ingresa una edad válida');
      return;
    }
    try {
      await actualizarUsuario(
        db,
        params.id,
        nombre.trim(),
        edad
      );
      Alert.alert(
        'Éxito',
        'Usuario actualizado correctamente',
        [
          {
            text: 'Aceptar',
            onPress: () => router.replace({
              pathname: '/detalle',
              params: {
                id: String(params.id)
              }
            })
          }
        ]
      );
    } catch (error) {
      console.log('Error al actualizar usuario:', error);
      Alert.alert('Error', 'No se pudo actualizar el usuario');
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
        />

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
        />

        <Pressable
          style={styles.boton}
          onPress={actualizarUsuarioBD}
        >
          <Text style={styles.textoBoton}>
            Guardar cambios
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#FACC15',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoBoton: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },

});