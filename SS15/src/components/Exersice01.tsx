import { Component } from 'react'

interface Exersice01State{
    email: string,
}
export default class Exersice01 extends Component<{}, Exersice01State> {
    constructor(props:{}){
        super(props);
        this.state = {
            email: ""
        }
    }

    handleChange = (event: React.ChangeEvent<HTMLInputElement| HTMLSelectElement>) =>{
        this.setState({email: event.target.value}) 
    }

    handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        console.log("Dữ liệu: ", this.state);
    }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h2>Form</h2>
        <label>Email:</label>
        <input type="text" onChange={this.handleChange}/>
        <button>Submit</button>
      </form>
    )
  }
}
