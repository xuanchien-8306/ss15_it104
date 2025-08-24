import { Component } from 'react'

type dateState = {
    date: string
    submit: string
}

export default class Exersice03 extends Component<{}, dateState> {
    constructor(props:{}){
        super(props);
        this.state = {
            date:"",
            submit:""
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>{
        this.setState({date: e.target.value});
    }

    handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault();
        this.setState({submit: this.state.date});
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Ngày sinh: {this.state.submit}</h3>
        <input type="date" onChange={this.handleChange}/> <br />    
        <button type='submit'> Submit</button>
      </form>
    )
  }
}
