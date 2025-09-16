import "./App.css";
import "./font-test.css";
import { Icon, IconExamples } from './components';

const App = () => {
  return (
    <div className="content">
      <div className="mt-8 space-y-6">
        <h2 className="font-varsity varsity-fallback text-5xl text-yellow-400 drop-shadow-lg">
          VARSITY FONT 123
        </h2>
        <IconExamples />
        <Icon name="flag" size="100px" color="blue" />
      </div>
    </div>
  );
};

export default App;
