import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: '#1e3a8a',
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        drawerActiveTintColor: '#1e3a8a',
        drawerActiveBackgroundColor: '#dbeafe',
        drawerLabelStyle: {
          fontSize: 16,
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          drawerItemStyle: { display: "none" },
        }}
      />
      <Drawer.Screen
        name="login"
        options={{
          drawerLabel: '🔐  Login',
          title: 'LOGIN',
        }}
      />
      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: '🏠  Inicio',
          title: 'INICIO',
        }}
      />
      <Drawer.Screen
        name="asistencia"
        options={{
          drawerLabel: '🕒  Marcar Asistencia',
          title: 'ASISTENCIA',
        }}
      />
      <Drawer.Screen
        name="empleados"
        options={{
          drawerLabel: '👥  Empleados',
          title: 'EMPLEADOS',
        }}
      />
      <Drawer.Screen
        name="reporte"
        options={{
          drawerLabel: '📋  Reporte',
          title: 'REPORTE',
        }}
      />
      <Drawer.Screen
        name="explore"
        options={{
          drawerLabel: 'ℹ️  Nosotros',
          title: 'NOSOTROS',
        }}
      />
      <Drawer.Screen
        name="signup"
        options={{
          drawerLabel: 'Registro',
          title: 'REGISTRO',
          drawerItemStyle: { display: "none" },
        }}
      />
    </Drawer>
  );
}
