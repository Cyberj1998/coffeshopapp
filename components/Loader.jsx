import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';

const SIZE = 44.8;
const DOT_SIZE = SIZE * 0.2;
const COLOR = '#183153';
const DURATION = 900;

const rotations = [0, 45, 90, 135, 180, 225, 270, 315];

export default function Loader() {
  const spinAnim = useRef(new Animated.Value(0)).current; 
  const pulseAnim = useRef(new Animated.Value(0)).current; 

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinAnim, {
        toValue: 1,
        duration: DURATION * 8,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    Animated.loop(
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: DURATION * 8,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();
  }, []);

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.dotSpinner, { transform: [{ rotate: spin }] }]}>
        {rotations.map((rotation, index) => {
          // Calculamos el desfase para que el pulso se mueva sincronizado pero con delay para cada punto
          const offset = index / rotations.length;

          // Para que la interpolación sea correcta, usamos inputRange con valores reordenados para el ciclo
          const inputRange = [
            offset,
            offset + 0.125,
            offset + 0.25,
            offset + 1,
          ].map(val => (val > 1 ? val - 1 : val));

          // El formato debe ser ascendente por interpolación, así que ordenamos el inputRange y ajustamos la outputRange en paralelo
          const sortedInput = [...inputRange].sort((a, b) => a - b);
          const outputRange = sortedInput.map((val) =>
            val === offset + 0.125 || val === (offset + 0.125 > 1 ? (offset + 0.125) - 1 : offset + 0.125)
              ? 1
              : 0.3,
          );

          const dotPulse = pulseAnim.interpolate({
            inputRange: sortedInput,
            outputRange,
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={index}
              style={[
                styles.dotWrapper,
                { transform: [{ rotate: `${rotation}deg` }] },
              ]}
            >
              <Animated.View
                style={[
                  styles.dot,
                  {
                    opacity: dotPulse,
                    transform: [{ scale: dotPulse }],
                    backgroundColor: COLOR,
                    shadowColor: 'rgba(18, 31, 53, 0.3)',
                    shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 20,
                    elevation: 5,
                  },
                ]}
              />
            </Animated.View>
          );
        })}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, 
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FADEE3', 
  },
  dotSpinner: {
    position: 'relative',
    height: SIZE,
    width: SIZE,
    top: 200,
  },
  dotWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: SIZE,
    width: SIZE,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  dot: {
    height: DOT_SIZE,
    width: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    },
});
