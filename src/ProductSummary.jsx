import React from "react";

export default class ProductSummary extends React.Component {
  constructor(props) {
    super(props);
    console.log("ProductSummary: constructor");
  }

  componentDidMount() {
    console.log("ProductSummary: componentDidMount");
  }

  componentDidUpdate(prevProps) {
    if (prevProps.totalCount !== this.props.totalCount) {
      console.log(
        `ProductSummary: componentDidUpdate (count changed to ${this.props.totalCount})`
      );
    }
  }

  componentWillUnmount() {
    console.log("ProductSummary: componentWillUnmount");
  }

  render() {
    return <h3>Total Products: {this.props.totalCount}</h3>;
  }
}
