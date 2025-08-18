import { memo } from "react";
import Car from "./components/car";

const App = () => {
  return (
    <div className="App">
      <h2>App</h2>
      <Car />
    </div>
  );
};

export default memo(App);
