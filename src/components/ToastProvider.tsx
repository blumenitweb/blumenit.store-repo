import React from "react";
import { ToastContainer } from "react-toastify";
// The toast styles live here (not in _app) so they load with this lazily
// loaded chunk instead of blocking the first paint of every page.
import "react-toastify/dist/ReactToastify.min.css";

const ToastProvider: React.FC = () => (
  <ToastContainer containerId="checkout3Toast" draggable={false} />
);

export default ToastProvider;
