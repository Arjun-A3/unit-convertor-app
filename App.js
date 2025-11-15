

import { StyleSheet, Text,  View } from 'react-native';

import SideOptions from './components/options';
import Machine from './components/machine';

import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';




export default function App() {
  const [selectedOption ,setSelectedOption] = useState("");
  return (
   <View style={{flex:1}} >
    <KeyboardAwareScrollView
    resetScrollToCoords={{ x: 0, y: 0 }}
    scrollEnabled={false}>
    <View >
      <StatusBar style='auto'/>
     
      <Text >Unit Converter...</Text>
      <SideOptions getOption = {setSelectedOption} />

      <Machine selectedOption = {selectedOption}/>  
      
    </View>
    </KeyboardAwareScrollView>
    </View>
    
    
  );
}


