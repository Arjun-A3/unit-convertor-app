

import React, { useEffect, useState } from 'react'
import { Alert, StyleSheet } from 'react-native';
import { Button, TextInput, View, Text } from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
let regex = /^\d+(\.\d+)?$/;
import convert from 'convert-units';


function Machine({selectedOption}) {
    const units = convert().possibilities(selectedOption);

    let items =[];
    units.forEach((element) => {
        items.push({ label: element, value: element });
      });
    
    
    //all the variables
    const [open1, setOpen1] = useState(false);
    const [open2, setOpen2] = useState(false);
    const [selectedUnit1, setSelectedUnit1] = useState(null);
    const [selectedUnit2, setSelectedUnit2] = useState(null);
    const [givenValue, setGivenValue] = useState(null);
    const [answer, setAnswer] = useState(null);
    


    //useEffects used
    useEffect(() => {
        if(selectedUnit1 !== null && selectedUnit2 !== null && givenValue !== null)
        {
            setAnswer(convert(+givenValue).from(selectedUnit1).to(selectedUnit2));
        }
    }, [selectedUnit1, selectedUnit2,givenValue])

    useEffect(()=>{
        setAnswer(null);
        setGivenValue(null);
        setSelectedUnit1(null);
        setSelectedUnit2(null);
    },[selectedOption])

    //handleing items and values
    const handleItemSelect1 = (item) => {
        setSelectedUnit1(item.value);

    }
    const handleItemSelect2 = (item) => {
        setSelectedUnit2(item.value);
    }
    const handleValueGiven = (text) => {
        if (regex.test(text)) {
            setGivenValue(text);
        }
        else {
            Alert.alert("Please enter an number");
            setGivenValue(null);
        }
    }
    //the component to render
    return (
        <View >
            <Text>Selece units to convert</Text>
            <View > 
            <DropDownPicker
                    listMode='MODAL'
                    modalProps={{
                        animationType:'slide'
                    }}
                    showArrowIcon={false}
                    open={open1}
                    setOpen={setOpen1}
                    items={items}
                    onSelectItem={handleItemSelect1}
                    placeholder={selectedUnit1} />               
                            <Text>➔</Text>
                <DropDownPicker
                    listMode='MODAL'
                    modalProps={{
                        animationType:'slide'
                    }}
                    showArrowIcon={false}
                    open={open2}
                    setOpen={setOpen2}
                    items={items}
                    onSelectItem={handleItemSelect2}
                    placeholder={selectedUnit2} />
            </View>
            <Text>Enter values to convert</Text>
            <View >
                <TextInput placeholder='Value - 1' onChangeText={handleValueGiven} ></TextInput><Text>➔</Text>
                <View>{givenValue == null ? <Text>...</Text> : <Text>{answer}</Text>}</View>
            </View>
        </View>
    )
}

export default Machine;
//styling
