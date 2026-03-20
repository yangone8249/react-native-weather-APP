import { Text } from '@react-navigation/elements';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

const App = () =>{
  return(
    
  <View style={style.container}>

    <View style={style.cityCon}>
      <Text style={style.city}>서울 중구</Text>
    </View>

<ScrollView horizontal contentContainerStyle={style.weatherCon}>
  


    <View style={style.weatherInner}>
      <View style={style.day}>
        <Text style={style.regDate}>10월 13일, 일, 13:18</Text>
        <Text style={style.desc}>맑음</Text>
      </View>
    
      <View style={style.tempCon}>
        <Text style={style.temp}>24</Text>
      </View>
    </View>
    
    <View style={style.weatherCon}>
      <View style={style.day}>
        <Text style={style.regDate}>10월 13일, 일, 13:18</Text>
        <Text style={style.desc}>맑음</Text>
      </View>
    
      <View style={style.tempCon}>
        <Text style={style.temp}>24</Text>
      </View>
    </View>
    
    <View style={style.weatherCon}>
      <View style={style.day}>
        <Text style={style.regDate}>10월 13일, 일, 13:18</Text>
        <Text style={style.desc}>맑음</Text>
      </View>
    
      <View style={style.tempCon}>
        <Text style={style.temp}>24</Text>
      </View>
    </View>
    
    <View style={style.weatherCon}>
      <View style={style.day}>
        <Text style={style.regDate}>10월 13일, 일, 13:18</Text>
        <Text style={style.desc}>맑음</Text>
      </View>
    
      <View style={style.tempCon}>
        <Text style={style.temp}>24</Text>
      </View>
    </View>

</ScrollView>

    <StatusBar style='auto'></StatusBar>
  </View>
  
  )
}

const style = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor: "#ffe01a"
  },
  cityCon: {
    flex:1,
  },
  city: {
    flex:1,
    marginTop: 50,
    paddingTop: 20,
    fontSize: 40,
    textAlign: 'center',
    fontWeight: "bold"
  },
  weatherInner:{
    flex:3,
  },
  weatherCon: {
    backgroundColor: "blue"
  },
  day: {
    flex:0.3,
    alignItems: 'center',
    justifyContent: 'center'
  },
  regDate: {
    paddingTop:10,
    paddingLeft: 20,
    paddingRight: 20,
    paddingBottom: 15,
    backgroundColor: "black",
    color: "white",
    fontWeight: "bold",
    borderRadius: 20,
    overflow: "hidden"
  },
  desc: {
    flex:1.5,
    marginTop: 20,
    fontSize:25,
    fontWeight: "bold"
  },
  tempCon: {
    flex:0.3,
    alignItems:'center',
    justifyContent:'center',
  },
  temp: {
    fontSize: 120,
  }
});

export default App;

