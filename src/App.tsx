import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Login from './view/login'; 
import Home from './view/home';
import NewsDetail from './view/newsDetails';
import { Article } from './types'; 

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  NewsDetail: { article: Article };
};
const Stack = createStackNavigator<RootStackParamList>();
const App: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={Login} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ title: 'Feed de Notícias' }} />
        <Stack.Screen name="NewsDetail" component={NewsDetail} options={{ title: 'Detalhes da Notícia' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
export default App;