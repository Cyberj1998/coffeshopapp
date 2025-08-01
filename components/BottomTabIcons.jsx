import { Text, TouchableOpacity, StyleSheet, Image } from 'react-native'
import React from 'react'
import { useSelector } from 'react-redux'

export default function BottomTabIcons({ setScreen, icon, screen }) {

  const cartTotalQuantity = useSelector(state => state.cart.cartTotalQuantity)
  
  return (
    <TouchableOpacity
      onPress={()=>setScreen(icon.name)}
      style={[styles.touchable, icon.name === 'cart' ? { borderRadius: 10 } : { borderRadius: 30 }, icon.name === screen ? {backgroundColor: '#656565'} : '']} 
      key={icon.id}
    >
      <Image  
        source={icon.img} 
        style={styles.iconImage} 
        resizeMode="contain"
      />
      {icon.name === 'cart' ? (
        <Text style={styles.cartQuantity}>{cartTotalQuantity}</Text>
      ): ''}
    </TouchableOpacity>
  )
}


const styles = StyleSheet.create({
  touchable: {
    backgroundColor: '#898989',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    width: 50,
    height: 50
  },
  iconImage: {
    width: 50,
    height: 35, 
    resizeMode: 'cover',
  },
  cartQuantity: {
    position: 'absolute',
    fontSize: 25,
    fontWeight: 'bold',  
    color: 'white',
    backgroundColor: 'green',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    top: -10,
    left: 35,
    textAlign: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  }
})


