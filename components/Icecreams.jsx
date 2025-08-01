import { View, Text, StyleSheet, ScrollView, Image } from 'react-native'
import React from 'react'
import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import Loader from './Loader'
import ErrorScreen from './ErrorScreen'

//----------Supabase Setup
import { createClient } from '@supabase/supabase-js'

export default function Icecreams({ supabaseUrl, supabaseKey }) {

  const supabase = createClient(supabaseUrl, supabaseKey)
  const[products,setProducts]=useState([])
  //-----------loading managment states
  const[loading,setLoading]=useState(false)
  const[error,setError]=useState(false)
  const[reload,setReload]=useState(false)

  
  const fetchData = async () => { 
      
    let { data: cafeteria, error } = await supabase
    .from('cafeteria')
    .select('*')
    .eq('type', 'icecream')
      
    if(error){
      alert(`error ${error}`)
      setError(true)
      setLoading(false)
    } else{
      setProducts(cafeteria)
      setLoading(false)
    }   
  }
      
  useEffect(()=>{
    fetchData()
  },[reload])

  return (
    <ScrollView 
      style={styles.scrollArea} 
      showsVerticalScrollIndicator={true} 
      contentContainerStyle={styles.contentContainer}
    >
      {
        products.length != 0 ? (
          <>
          {products.map((product)=>(
          <ProductCard 
            key={product.id}  
            product={product} 
          />
          ))}
          </>
        ) 
        : products.length === 0 && !loading && error ? (
          <ErrorScreen 
            setReload={setReload} 
            setLoading={setLoading} 
          />
        ) :  (
          <Loader />
        )
      }
    </ScrollView>
  )
}


const styles = StyleSheet.create({
  scrollArea: {
    width: '100%',
    height: '80%',
  },
  contentContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between', 
  }
});

