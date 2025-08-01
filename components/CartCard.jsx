import React from 'react'
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native'


//---------Redux Reducer
import { useDispatch, useSelector } from 'react-redux'
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../store/cartSlice';

export default function Drinks({product}) {

  const cartItems = useSelector(state => state.cart.cartItems);
  const itemInCart = cartItems.find(item => item.id === product.id);
  const quantity = itemInCart ? itemInCart.quantity : 0; 
  const totalPrice = (quantity * product.price).toFixed(2);
  const dispatch = useDispatch()

  const handleIncreaseQuantity = () => {
      dispatch(increaseQuantity(product));
    };
  
    const handleDecreaseQuantity = () => {
      dispatch(decreaseQuantity(product));
    };

    const handleRemoveFromCart = () => {
      dispatch(removeFromCart(product));
    };

    return (
      <View key={product.id} style={styles.card}>
        <View style={styles.containerImage}>
          <Image 
            src={product.img} 
            style={styles.image} 
            resizeMode="contain" 
          />
          <Text style={styles.title}>{product.name}</Text>
        </View>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            onPress={()=>handleDecreaseQuantity()}
          >
            <Text 
              style={styles.toggleQuantityMinus}
            >
              -
            </Text>
          </TouchableOpacity>
          <Text>{quantity}</Text>
          <TouchableOpacity
            onPress={()=>handleIncreaseQuantity()}
          >
            <Text 
              style={styles.toggleQuantity}
            >
              +
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.price}>${totalPrice}</Text>
        <TouchableOpacity
          onPress={()=>handleRemoveFromCart()} 
          style={styles.removeButton}
        >
          <Text style={styles.cross}>X</Text>
        </TouchableOpacity>
      </View>
    )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF', 
    borderRadius: 10,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 5, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    padding: 5,
    margin: 10,
    height: 100,
    width: '90%', 
  },
  title: {
    fontSize: 12, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    color: '#333', 
  },
  image: {
    width: 70,
    height: 70, 
    resizeMode: 'cover', 
  },
  price: {
    fontSize: 20, 
    color: '#4CAF50', 
    fontWeight: 'bold', 
  },
  bottomContainer: {
    height: 40,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  containerImage: {
    width: 80,
  },
  quantityContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
    width: 100,
  },
  toggleQuantityMinus: {
    fontSize: 50,
    marginTop: -10,
  },
  toggleQuantity: {
    fontSize: 30,
  },
  removeButton: {
    backgroundColor: 'red',
    height: 40,
    width: 40,
    borderRadius: 50,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cross: {
    color: 'white',
    fontSize: 20,
    fontWeight: 800,
  }
})