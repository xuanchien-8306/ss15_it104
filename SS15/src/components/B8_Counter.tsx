import { Component } from "react";

type StateType = {
  count: number;
};

class B8_Counter extends Component<{}, StateType> {
  private timerID: any;

  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0
    };
  }

  componentDidMount() {
    // Sau khi render -> bắt đầu đếm
    this.timerID = setInterval(() => {
      this.setState((prevState) => ({
        count: prevState.count >= 10 ? 0 : prevState.count + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Xóa interval khi component bị gỡ
    clearInterval(this.timerID);
  }

  render() {
    return (
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
        Giá trị count: {this.state.count}
      </div>
    );
  }
}

export default B8_Counter;
