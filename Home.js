import React, {useState} from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {datasource} from './Data.js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const styles = StyleSheet.create({
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
    },
    opacityStyle: {
        borderWidth: 1,
    },
    headerText: {
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
        fontWeight: 'bold',
        fontFamily: 'impact'
    },
});

const Home = ({navigation}) => {

    const [mydata, setMydata] = useState([]);

    const getData = async () => {
        let datastr = await AsyncStorage.getItem("alphadata"); // check device memory -> if have, convert string and JSON  (?)
        if (datastr != null) {
            let jsondata = JSON.parse(datastr); //convert to array of json method
            setMydata(jsondata);
        } else {
            setMydata(datasource);
        }
    };

    getData(); // function call the data

    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity style={styles.opacityStyle}
                              onPress={() => {
                                  let datastr = JSON.stringify(mydata);
                                  navigation.navigate("Edit", {
                                      datastring: datastr,
                                      key: item.key,
                                      index: index,
                                      type: section.title
                                  });
                              }
                              }
            >
                <Text style={styles.textStyle}>{item.key}</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={{marginTop: 40}}>
            <StatusBar/>
            <Button title='Add Letter' onPress={() => {
                let datastr = JSON.stringify(mydata);
                navigation.navigate("Add", {datastring: datastr});
            }}/>
            <SectionList sections={mydata} renderItem={renderItem}
                         renderSectionHeader={({section: {title, bgcolor}}) => (
                             <Text style={[styles.headerText, {backgroundColor: bgcolor}]}>
                                 {title}
                             </Text>
                         )}/>
        </View>
    );
};

export default Home;