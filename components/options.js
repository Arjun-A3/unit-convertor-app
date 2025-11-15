
import { StyleSheet, View, Text, Animated } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useAnimatedGestureHandler } from 'react-native-reanimated';
import SwitchSelector from 'react-native-switch-selector';



function SideOptions({getOption}) {
  const [selectedOption,setSelectedOption] = useState("length");
  const options = [
    { label: 'Length', value: 'length' },
    { label: 'Weight', value: 'mass' },
    { label: 'Area', value: 'area' },
    { label: 'Capacity', value: 'volume' },
    { label: 'Temp', value: 'temperature' },
    { label: 'Speed', value: 'speed' },
    
  ];
  useEffect(()=>{
    getOption(selectedOption)
  },[selectedOption])
  
  return (
    <View >
      <SwitchSelector options={options} initial={0} onPress={value => setSelectedOption(value)} />
    </View>
  )
}

export default SideOptions;

