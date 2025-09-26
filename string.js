import React, { Component } from 'react';

export default class String extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inputText: ''};
    }

  handleChange(event){
    this.setState({ inputText: event.target.value });
  };

  handleUpperCase(){
    console.log(this.state.inputText.toUpperCase());
  };

  handleLowerCase(){
    console.log(this.state.inputText.toLowerCase());
  };

  render() {
    return (
      <div>
        <input
          type="text"
          placeholder="Enter text"
          value={this.state.inputText}
          onChange={this.handleChange}
        />
        <button onClick={this.handleUpperCase}>Upper Case</button>
        <button onClick={this.handleLowerCase}>Lower Case</button>
      </div>
    );
  }
}


