import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
//import { SUPABASE_URL, SUPABASE_KEY } from '@env';
//---------icons
import drinksIcon from './assets/drinksIcon.png'
import dessertIcon from './assets/cakeIcon.png'
import icecreamIcon from './assets/icecreamIcon.png'
import cartIcon from './assets/cart.png'
//-----------Redux Store
import { Provider } from 'react-redux';
import store from './store/store'


const iconsArray = [{
  id: 0,
  img: drinksIcon,
  name: 'drinks',
},{
  id: 1,
  img: icecreamIcon,
  name: 'icecreams'
},
{
  id: 2,
  img: dessertIcon,
  name: 'desserts'
},
{
  id: 3,
  img: cartIcon,
  name: 'cart'
}
]

//---------components
import Drinks from './components/Drinks';
import Desserts from './components/Desserts'
import Icecreams from './components/Icecreams'
import Cart from './components/Cart'
import BottomTabIcons from './components/BottomTabIcons';



import { useState } from 'react';

//------------Supabase Set Up
const supabaseUrl = 'https://vbjtxjprqjeydsnyrxgp.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZianR4anBycWpleWRzbnlyeGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUyMjc3MzMsImV4cCI6MjA1MDgwMzczM30.pYIhd7THaDdRVQhk13oQv30g0ndz3af1LvWE0oSVj0s';
export default function App() {

  const[screen,setScreen]=useState('drinks')

  return (
    <Provider store={store}>
      <SafeAreaView style={styles.container}>
        {
          screen === 'drinks' ? (
            <Drinks 
              supabaseUrl={supabaseUrl}
              supabaseKey={supabaseKey} 
            />
          ) : screen === 'icecreams' ? (
            <Icecreams 
              supabaseUrl={supabaseUrl}
              supabaseKey={supabaseKey}
            />
          ) : screen === 'desserts' ? (
            <Desserts 
              supabaseUrl={supabaseUrl}
              supabaseKey={supabaseKey}
            />
          ) : screen === 'cart' ? (
            <Cart 
              supabaseUrl={supabaseUrl}
              supabaseKey={supabaseKey}
            />
          ) : ''
        }
        <View style={styles.bottomTab}>
          {iconsArray.map((icon)=>(
            <BottomTabIcons 
              key={icon.id} 
              setScreen={setScreen} 
              screen={screen} 
              icon={icon} 
            />
          ))}
        </View>
        <StatusBar style="auto" />
      </SafeAreaView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FADEE3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomTab: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    zIndex: 50,
    height: '20%',
    width: '95%',
    borderRadius: 40,
    marginBottom: 10,
    backgroundColor: '#999999',
  },
});
