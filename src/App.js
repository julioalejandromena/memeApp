import logo from './logo.svg';
import './App.css';
import React from 'react';

class App extends React.Component{
  state ={
    topText: '',
    bottomText: '', 
    allMemeImgs: [],
    randomImg: ''
  }

  componentDidMount(){
    fetch("https://api.imgflip.com/get_memes")
    .then(res => res.json())
    .then(res => {
      this.setState({
        allMemeImgs: res.data.memes
      })
    })
  }

  handleChange = e =>{
    const {name, value} = e.target
    this.setState({
      [name]: value
    })
  }

  handleSubmit = e =>{
    e.preventDefault()
    const {allMemeImgs} = this.state
    const randNum = allMemeImgs[Math.floor(Math.random() * 
    allMemeImgs.length)].url

    this.setState({
      randomImg: randNum
    })
  }

  render(){
    return (
      <div>
        <h1 className='julio'>App Desarrollada por Julio Alejandro Mena Acosta</h1>
        <form className='meme-form' onSubmit={this.handleSubmit}>
          <input 
          placeholder='Enter Text'
          type='text'
          value={this.state.topText}
          name='topText'
          onChange={this.handleChange}/>

          <input 
          placeholder='Enter Text'
          type='text'
          value={this.state.bottomText}
          name='bottomText'
          onChange={this.handleChange}/>

          <button>Generate</button>
        </form>
        <br />

        <div className='meme'>
          {this.state.randomImg === '' ? ('') :
          (<img src={this.state.randomImg} alt='meme' />)}

          { this.state.randomImg === '' ? ('') :
          (<h2 className='top'>{this.state.topText}</h2>)}

          {this.state.randoImg === '' ? ('') : 
          (<h2 className='bottom'>{this.state.bottomText}</h2>)}
        </div>

</div>
    )
}
}

export default App;
