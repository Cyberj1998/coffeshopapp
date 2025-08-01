import React from 'react'
import { Text, View, StyleSheet, Image, TouchableOpacity } from 'react-native'
import cartIcon from '../assets/cart.png'

//---------Redux Reducer
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'

export default function Drinks({product}) {

    const dispatch = useDispatch()

    const handleAddToCart = () => {
        dispatch(addToCart(product));
      };

    return (
      <View key={product.id} style={styles.card}>
        <Text style={styles.title}>{product.name}</Text>
        <Image 
          src={product.img} 
          style={styles.image} 
          resizeMode="contain" 
        />
        <View style={styles.bottomContainer}>
          <Text style={styles.price}>${product.price}</Text>
          <TouchableOpacity 
            style={styles.cartButton}
            onPress={()=>handleAddToCart()}  
          >
            <Text style={styles.addToCartText}>Anadir</Text>
            <Image  
              source={cartIcon} 
              style={styles.iconImage} 
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF', 
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    padding: 15,
    margin: 10,
    alignItems: 'center', 
    height: 250,
    width: 170, 
    overflow: 'hidden', 
  },
  title: {
    fontSize: 16, 
    fontWeight: 'bold', 
    marginBottom: 10,
    textAlign: 'center', 
    color: '#333', 
  },
  image: {
    width: '100%',
    height: 150, 
    resizeMode: 'cover', 
    borderRadius: 10,
    marginBottom: 10,
  },
  price: {
    fontSize: 14, 
    color: 'black', 
    fontWeight: 'bold', 
  },
  iconImage: {
    height: 20,
    width: 20,
  },
  cartButton: {
    height: 30,
    width: 'fit',
    padding: 5,
    backgroundColor: 'green',
    borderRadius: 30,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomContainer: {
    height: 40,
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  },
  addToCartText: {
    color: 'white',
    fontSize: 15,
  }
})
