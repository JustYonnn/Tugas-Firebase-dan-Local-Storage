// index utama expo-router 
// app/index.tsx
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Welcome!</Text>

      {/* Navigasi ke pages lain */}
      <Link
        href="../login"
        style={{
          backgroundColor: '#1976D2',
          paddingVertical: 12,
          paddingHorizontal: 32,
          borderRadius: 8,
          marginVertical: 4,
          minWidth: 180,
          alignItems: 'center',
          justifyContent: 'center',
          display: 'flex',
        }}
      >
        <Text style={{ color: 'white', fontSize: 18, textAlign: 'center', width: '100%' }}>Go to Login</Text>
      </Link>
      <Link
        href="../register"
        style={{
          backgroundColor: '#388E3C',
          paddingVertical: 12,
          paddingHorizontal: 32,
          borderRadius: 8,
          marginVertical: 4,
          minWidth: 180,
          alignItems: 'center',
          justifyContent: 'center',
          display: 'flex',
        }}
      >
        <Text style={{ color: 'white', fontSize: 18, textAlign: 'center', width: '100%' }}>Go to Register</Text>
      </Link>
      <Link
        href="../home"
        style={{
          backgroundColor: '#FBC02D',
          paddingVertical: 12,
          paddingHorizontal: 32,
          borderRadius: 8,
          marginVertical: 4,
          minWidth: 180,
          alignItems: 'center',
          justifyContent: 'center',
          display: 'flex',
        }}
      >
        <Text style={{ color: 'white', fontSize: 18, textAlign: 'center', width: '100%' }}>Go to Home</Text>
      </Link>
    </View>
  );
}
