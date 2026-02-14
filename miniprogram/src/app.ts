import { Component } from 'react'
import './app.scss'

class App extends Component {
  componentDidMount() {
    // App launched - can perform initialization operations
    console.log('App launched')
  }

  componentDidShow() {
    // App shown
    console.log('App shown')
  }

  componentDidHide() {
    // App hidden
    console.log('App hidden')
  }

  render() {
    return this.props.children
  }
}

export default App