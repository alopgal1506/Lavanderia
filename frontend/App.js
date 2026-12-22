import React, { useEffect, useState } from 'react';
import { Text, View, FlatList, ActivityIndicator } from 'react-native';
import './global.css';

// Cambia TU_IP_LOCAL por la IP de tu ordenador en el Wi-Fi (ej: 192.168.1.35)
const API_URL = 'http://172.17.0.1:8080/usuarios/';

export default function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setUsuarios(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error conectando con Django:', err);
        setLoading(false);
      });
  }, []);

  return (
    <View className="flex-1 bg-slate-100 p-6 pt-14">
      <Text className="text-3xl font-bold text-slate-900 mb-6">Usuarios</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0f172a" />
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => item.id.toString()}
          ListEmptyComponent={
            <Text className="text-slate-500 text-base">
              No hay usuarios todavía. Añádelos en el panel de admin de Django.
            </Text>
          }
          renderItem={({ item }) => (
            <View className="bg-white p-4 rounded-xl mb-4 border border-slate-200">
              <View className="flex-row justify-between items-center">
                <Text className="text-lg font-semibold text-slate-900">
                  {item.username}
                </Text>
                <Text className="text-xs font-medium px-2 py-1 rounded-full bg-slate-200 text-slate-700">
                  {item.rol}
                </Text>
              </View>
              <Text className="text-slate-600 mt-1">
                {item.email || 'Sin correo'}
              </Text>
            </View>
          )}
        />
      )}
    </View>
  );
}