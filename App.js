import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, Image, Button} from 'react-native';

export default function App() {
  return (
    <ScrollView style={style.container}>
      <View style={style.card}>
          <View>
            <Image 
              style={style.profilePicture}
              source={require('./assets/profile.jpeg')}
            />
          </View>
          <View style={style.detailsSection}>
            <Text style={{fontWeight: 'bold', fontSize: 25}}>Clint Adrelle G. Dolor</Text>
            <Text style={{fontSize: 15, marginLeft: 50}}>Third-year IT Student</Text>
            <Text style={{fontSize: 7, marginLeft: 85}}>Aspiring Developer</Text>
          </View>
          <View style={style.contactSection}>
            <Text style={{fontWeight: 'bold', fontSize: 15,}}>----------Contact Information----------{'\n'}</Text>
                <Text style={{fontSize : 10}}>Email :              dolorclintadrelle@gmail.com</Text>
                <Text style={{fontSize : 10}}>Phone :            0912345891</Text>
                <Text style={{fontSize : 10}}>Facebook :      Clint Dolor</Text>
                <Text style={{fontSize : 10}}>Github :            saybq</Text>
          </View>
          <Button
              title="PRESS ME!"
              style={style.button}
           />
      </View>
        
    </ScrollView>
  );
}

const style = StyleSheet.create({
  container:{
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    flex: 1,
  },

  card:{
    width: 300,
    height: 500,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    margin: 50,
  },

  profilePicture: {
    width: 200,
    height: 200,
    borderRadius: 200,
    marginTop: 40,
  },

  detailsSection: {
    marginTop: 20,
  },

  contactSection: {
    marginTop: 20,
    marginBottom: 50,
    height: 100,
    borderRadius: 8,
  },

  button: {
    backgroundColor: '#0000',
  }

})

