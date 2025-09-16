import "./App.css";
import "./font-test.css";
import { Icon, Scale } from './components';

const App = () => {
  return (
    <div className="content">
      <div className="p-5 bg-slate-900 min-h-screen">
        <h2 className="text-white mb-5 text-2xl font-bold">Примеры компонентов</h2>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Иконка флага:</h3>
          <Icon name="flag" size="100px" color="blue" />
        </div>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Шкала (слева направо):</h3>
          <Scale
            direction="left-to-right"
            color="orange"
            maxValue={100}
            currentValue={13}
            height={20}
          />
        </div>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Шкала (справа налево):</h3>
          <Scale
            direction="right-to-left"
            color="red"
            maxValue={100}
            currentValue={0}
            height={20}
          />
          <Scale
            direction="left-to-right"
            color="red"
            maxValue={100}
            currentValue={3}
            trackColor="dark"
            trackBorder="2px solid rgb(19, 189, 201)"
            sliderColor="yellow"
            sliderBorder="1px solid rgb(119, 255, 107)"
          />
        </div>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Шкала (синяя):</h3>
          <Scale
            direction="left-to-right"
            color="blue"
            maxValue={100}
            currentValue={33}
            height={25}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
