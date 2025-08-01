import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import MascotError from '../assets/mascot_error.png'

export default function ErrorScreen({ setReload, setLoading }) {


  const handleReload = () => {
    setReload(prev => !prev)
    setLoading(prev => !prev)
  }

  return (
    <View style={styles.errorScreenStyle}>
      <Image 
        source={MascotError} 
        style={styles.imageError} 
        resizeMode="contain" 
      />
      <Text style={styles.textError}>
        Ha ocurrido un error. Comprueba tu conexión y vuelve a cargar.
      </Text>
      <TouchableOpacity
        onPress={()=>handleReload()} 
        style={styles.reloadButton}
      >
        <Text style={styles.textReload}>Cargar</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  errorScreenStyle: {
    height: 500,
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FADEE3'
  },
  imageError: {
    height: 150,
  },
  textError: {
    color: 'red',
    fontSize: 20,
    fontWeight: 500,
  },
  reloadButton: {
    backgroundColor: 'green',
    height: 50,
    width: 100,
    color: 'white',
    display: 'flex',
    justifyContent: 'center',
    marginTop: 10,
    borderRadius: 10,
  },
  textReload: {
    color: 'white',
    fontSize: 20,
    fontWeight: 500,
    textAlign: 'center'
  }
})