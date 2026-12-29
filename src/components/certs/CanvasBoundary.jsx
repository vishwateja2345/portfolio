/* eslint-disable react/prop-types */
import { Component } from "react";

/** Shows the fallback if WebGL or a texture fails, so the section never breaks. */
export default class CanvasBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
