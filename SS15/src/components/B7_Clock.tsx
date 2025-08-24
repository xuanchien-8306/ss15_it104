import React, { Component } from "react";

type StateType = {
  time: string;
};

class B7_Clock extends Component<{}, StateType> {
  private timerID: any; // dùng any cho đơn giản

  constructor(props: {}) {
    super(props);
    this.state = {
      time: new Date().toLocaleTimeString()
    };
  }

  componentDidMount() {
    // Cập nhật thời gian mỗi giây
    this.timerID = setInterval(() => {
      this.setState({
        time: new Date().toLocaleTimeString()
      });
    }, 1000);
  }

  componentWillUnmount() {
    // Xóa interval khi component bị gỡ
    clearInterval(this.timerID);
  }

  render() {
    return (
      <div style={{ fontSize: "20px", fontWeight: "bold" }}>
        Thời gian hiện tại: {this.state.time}
      </div>
    );
  }
}

export default B7_Clock;
