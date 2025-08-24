import { Component } from 'react'

type inputState = {
    input: string,
    submit: string,
}
export default class Exersice04 extends Component<{}, inputState> {
    constructor(props:{}){
        super(props);
        this.state = {
            input:"",
            submit:""
        }
    }

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({input: e.target.value});
    }

    handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault();
        this.setState({submit: this.state.input});
    }
  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Tiến độ hoàn thành: {this.state.submit}%</h3>
        <input type="range" defaultValue="0" onChange={this.handleChange} />
        <button type='submit'> Submit</button>
      </form>
    )
  }
}
