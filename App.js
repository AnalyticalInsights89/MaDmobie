import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Homepage from './screens/Homepage';
import WinterScreen from './screens/WinterScreen';
import SummerScreen from './screens/SummerScreen';  
import PerfumeScreen from './screens/PerfumeScreen';
import SaleScreen from './screens/SaleScreen';
import PretScreen from './screens/PretScreen';
import UnstitchedScreen from './screens/UnstitchedScreen';
import MenPerfumeScreen from './screens/MenPerfumeScreen';
import WomenPerfumeScreen from './screens/WomenPerfumeScreen';
 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#969591ff' },
          headerTintColor: '#333',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
         
        <Stack.Screen name="Home" component={Homepage} />
        <Stack.Screen name="Winter" component={WinterScreen} />
        <Stack.Screen name="Summer" component={SummerScreen} />
        <Stack.Screen name="Perfumes" component={PerfumeScreen} />
        <Stack.Screen name="Sale" component={SaleScreen} />
        <Stack.Screen name="Pret" component={PretScreen} />
        <Stack.Screen name="Unstitched" component={UnstitchedScreen} />
        <Stack.Screen name="MenPerfume" component={MenPerfumeScreen} />
        <Stack.Screen name="WomenPerfume" component={WomenPerfumeScreen} />
         
      </Stack.Navigator>
    </NavigationContainer>
  );
}
