import Reactotron from 'reactotron-react-native'

Reactotron
  .configure({
    name: 'My React Native App',
  })
  .useReactNative()
  .connect()

console.tron = Reactotron

export default Reactotron