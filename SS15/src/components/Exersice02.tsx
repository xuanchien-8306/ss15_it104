import React, { Component } from 'react'

type StateType = {
    color: string,
    submitColor: string
}

export default class Exersice02 extends Component<{}, StateType> {
    constructor(props:{}){
        super(props);
        this.state = {
            color: "",
            submitColor:""
        }
    }

    handleChange = (event:React.ChangeEvent<HTMLInputElement> ) =>{
        this.setState({color: event.target.value})
    }

    handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        this.setState({submitColor: this.state.color})
    }
  render() {
    return (
        <div>
            <form onSubmit={this.handleSubmit}>
                <h3>Color: <input onChange={this.handleChange} placeholder='Nhập màu'/></h3>
                <h3>Form</h3>
                <p>Màu sắc: {this.state.submitColor}</p>
                <div style={{backgroundColor:this.state.submitColor, width:"50px", height:"50px", border:"1px solid black"}}></div>
                <button type='submit'>Submit</button> 
            </form>
        </div>
   
    )
  }
}
