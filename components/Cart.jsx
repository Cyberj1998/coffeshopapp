import { StyleSheet, ScrollView, View, TouchableOpacity, Text, TextInput, Image, Animated, Pressable } from 'react-native'
import { useSelector, useDispatch } from 'react-redux';
import CartCard from './CartCard'
import React from 'react'
import { useState, useRef, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import Bag from '../assets/bag.png'
import X from '../assets/x.png'
import RightArrow from '../assets/right.png'
import { clearCart } from '../store/cartSlice';


export default function Cart({ supabaseUrl, supabaseKey }) {

  const dispatch = useDispatch()
  const supabase = createClient(supabaseUrl, supabaseKey)

  const[text,setText]=useState('')

  const[modal,setModal]=useState(false)

  const cart = useSelector(state => state.cart.cartItems);
  const cartJson = JSON.stringify(cart);
  const cartTotalMoneyAmount = useSelector(state => state.cart.cartTotalAmount);

  const handleCleanCart = () => {
    dispatch(clearCart());
  }

  const handleModal = () => {
    setModal(prev => !prev)
  }

  const pulse = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    Animated.loop(
      Animated.timing(pulse, {
        toValue: 1,
        duration: 1500,
        useNativeDriver: true,
      })
    ).start();
  }, [pulse]);
  
  const scalePulse = pulse.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 1.2, 1],
  });
  
  const waveOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.7, 0],
  });
  
  const waveScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2],
  });

  const insertOrder = async () => {
    if(cart.length === 0){
      alert('El Carrito esta Vacio')
      return
    }
    else{
    const { data, error } = await supabase
    .from('orders')
    .insert([{ products: cartJson, total: cartTotalMoneyAmount, direccion: text }])
    alert('orden exitosa en unos minutos recibirá su pedido')
    handleCleanCart()
    }
  }


  return (
    <View style={styles.cartContainer}>
      <ScrollView 
        style={styles.scrollArea} 
        showsVerticalScrollIndicator={true} 
        contentContainerStyle={styles.contentContainer}
      >
        {cart.map((product)=>(
          <CartCard
            key={product.id}
            quantity={product.quantity} 
            name={product.name}
            price={product.price}
            image={product.img}
            product={product}
          />
        ))}
      </ScrollView>

      <Pressable
        onPress={()=>handleModal()} 
        style={[styles.containerAnimation, modal ? {display: 'none'} : {display: 'block'}]}
      >
        <Animated.View
          style={[
            styles.wave,
            {
              opacity: waveOpacity,
              transform: [{ scale: waveScale }],
            },
          ]}
        />
        
        <View style={styles.imageContainer}>
          <Image
            source={Bag}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <Animated.View
          style={[
            styles.circle,
            {
              transform: [{ scale: scalePulse }],
            },
          ]}
        />
      </Pressable>


      
      <View style={[styles.modal, modal ? {display: 'flex'} : {display: 'none'}]}>
        <Pressable 
          onPress={()=>handleModal()}
        >
          <Image 
            source={X}
            style={styles.closeImage}
            resizeMode="contain"
          />
        </Pressable>
        <Text style={styles.directionText}>Introdusca su Direccion</Text>
        <TextInput
          style={styles.textArea}
          multiline={true}
          numberOfLines={4} 
          value={text}
          onChangeText={setText}
          placeholder="Escribe aquí tu direccion..."
          textAlignVertical="top" 
        />
        <TouchableOpacity
          style={styles.buyButton} 
          onPress={()=>insertOrder()}
        >
          <Text style={styles.textBuy}>{`${cartTotalMoneyAmount} Comprar`}</Text>
          <Image 
            source={RightArrow}
            style={styles.RightArrowIcon}
            resizeMode="contain"
          /> 
        </TouchableOpacity>
      </View>
    </View>
  )
}


const styles = StyleSheet.create({
  cartContainer: {
    height: '90%',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  scrollArea: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column', 
  },
  containerAnimation: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    margin: 10,
    top: 0,
    left: 0,
  },
  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2196F3',
  },
  wave: {
    position: 'absolute',
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  imageContainer: {
    position: 'absolute',
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 30,
    height: 30,
    zIndex: 50,
  },   
  modal: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    transform: [{ translateX: -175 }, { translateY: -225 }], 
    width: 350,
    height: 450,
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    elevation: 10,              
    shadowColor: '#000',      
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    zIndex: 1000,           
  },
  textArea: {
    height: 200,
    width: '80%', 
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
  },
  directionText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  buyButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 20, 
    height: 50,
    width: 220, 
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25, 
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  textBuy: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    letterSpacing: 1,
  },
  RightArrowIcon: {
    width: 24,
    height: 24,
    marginLeft: 10, 
    tintColor: 'white', 
  },  
  closeImage: {
    height: 45,
  }
});
