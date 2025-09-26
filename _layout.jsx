import { Slot } from 'expo-router';

const RootLayout = () => {

  return <Slot 
   screenOptions={{
    headerStyle: {
      backgroundColor: '#ff8c00',
    },
    headerTintColor: '#aaa',
    headerTitleStyle: {
      fontSize: 20,
      fontWeight: 'bold',
    },
    headerRight: () => <HeaderLogout />,
    contentStyle: {
      paddingHorizontal: 10,
      paddingTop: 10,
      backgroundColor: '#fff',
    },
  
  }}/>;
};

export default RootLayout;