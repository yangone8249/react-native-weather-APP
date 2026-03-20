import { Text } from '@react-navigation/elements';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';



const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

console.log(SCREEN_WIDTH);
console.log(SCREEN_HEIGHT);


const App = () => {

  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(String);

  //권한 허용 여부
  const [permitted, setPermitted] = useState(true);

  const locationData = async () => {
    const permission = await Location.requestForegroundPermissionsAsync();
    // Permission 정보 데이터 JSON
    // {
    //   "android": {
    //     "accuracy": "fine" // 위치의 정확도 (굳)
    //   },
    //   "canAskAgain": true, // 권한 부여 (성공)
    //   "expires": "never", // 위치 권한이 만료되지 않음 (재요청 X)
    //   "granted": true, // 위치 권한 성공 여부 (성공)
    //   "status": "granted" // 권한 상태 (허용 중)
    // }

    console.log(permission);
    if (!permission.granted) {
      setPermitted(false);
      setErrorMsg("위치 권한이 거부되었습니다.");
      return;
    }

    const location = await Location.getCurrentPositionAsync({ accuracy: 5 });
    console.log(location);
    // 위치 정보 가져오는 JSON
    // {
    //   "coords": {
    //     "accuracy": 13.359000205993652, // 위치의 정확도
    //       "altitude": 102.9000015258789, // 고도
    //         "altitudeAccuracy": 1, // 고도의 정확도
    //           "heading": 0, // 사용자가 바라보는 방향 (0도는 북쪽, 360도 기준)
    //             "latitude": 37.5606848, // 위도
    //               "longitude": 126.9739025, // 경도
    //                 "speed": 0 // 사용자가 현재 이동중인 속도
    //   },
    //   "mocked": false,
    //     "timestamp": 1773993689356 //타임스탬프 : 위치가 수집된 시간
    // }

    const address = await Location.reverseGeocodeAsync(
      {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude
      },
    );
    console.log(address);
    // 위도, 경도 데이터로 주소 호출 JSON
    // [
    //   {
    //     "city": null, // 도시이름
    //     "country": "대한민국", // 지역
    //     "district": "중구", // 지역
    //     "formattedAddress": "대한민국 서울특별시 중구 남대문로4가 45",
    //     "isoCountryCode": "KR", // 국가코드
    //     "name": "45",
    //     "postalCode": "100-094", // 우편번호
    //     "region": "서울특별시", // 시 
    //     "street": "남대문로4가", // 도로명
    //     "streetNumber": "45", //도로 번호
    //     "subregion": null, // 하위 지역
    //     "timezone": null
    //   }
    // ]
  }


  useEffect(() => {
    locationData();
  }, [])

  return (

    <View style={style.container}>

      <View style={style.cityCon}>
        <Text style={style.city}>서울 중구</Text>
      </View>

      <View style={style.regDateCon}>
        <Text style={style.regDate}>10월 13일, 일, 13:18</Text>
      </View>

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={style.weatherCon}>

        <View style={style.weatherInner}>
          <View style={style.day}>
            <Text style={style.desc}>맑음</Text>
          </View>

          <View style={style.tempCon}>
            <Text style={style.temp}>24</Text>
          </View>
        </View>

        <View style={style.weatherInner}>
          <View style={style.day}>
            <Text style={style.desc}>맑음</Text>
          </View>

          <View style={style.tempCon}>
            <Text style={style.temp}>24</Text>
          </View>
        </View>

        <View style={style.weatherInner}>
          <View style={style.day}>
            <Text style={style.desc}>맑음</Text>
          </View>

          <View style={style.tempCon}>
            <Text style={style.temp}>24</Text>
          </View>
        </View>

        <View style={style.weatherInner}>
          <View style={style.day}>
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
  container: {
    flex: 1,
    backgroundColor: "#ffe01a"
  },
  cityCon: {
    flex: 0.3,
  },
  city: {
    flex: 1,
    marginTop: 50,
    paddingTop: 20,
    fontSize: 40,
    textAlign: 'center',
    fontWeight: "bold"
  },
  weatherInner: {
    width: SCREEN_WIDTH
  },
  weatherCon: {
  },
  day: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'center'
  },
  regDateCon: {
    alignItems: 'center',
  },
  regDate: {
    paddingTop: 10,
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
    flex: 1.5,
    marginTop: 20,
    fontSize: 25,
    fontWeight: "bold"
  },
  tempCon: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  temp: {
    fontSize: 120,
  }
});

export default App;

