import "./App.css";
import "./font-test.css";
import "./assets/fonts/fonts.css";
import { Scale, FinishTimeAndScale, TeamFlags } from './components';

const App = () => {
  return (
    <div className="content">
      <div className="p-20 mb-5 bg-slate-900 min-h-screen">
        <div className="flex items-center justify-center gap-8">
          <div style={{ width: 360 }}>
            <FinishTimeAndScale
              initialTime="05:00"
              currentTime="03:30"
              color="orange"
              direction="right-to-left"
              textColor="orange"
              height={12}
            />
          </div>
          <TeamFlags
            team1Score={2}
            team2Score={1}
            team1Color="orange"
            team2Color="red"
            size="30px"
          />
          <div style={{ width: 360 }}>
            <FinishTimeAndScale
              initialTime="05:00"
              currentTime="03:30"
              color="red"
              direction="left-to-right"
              textColor="red"
              height={10}
            />
          </div>
        </div>
        <h2 className="text-white m-20 text-2xl font-bold">Примеры компонентов</h2>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Флаги команд:</h3>
          <div className="space-y-4">
            <TeamFlags
              team1Score={2}
              team2Score={1}
              team1Color="blue"
              team2Color="red"
            />
            <TeamFlags
              team1Score={0}
              team2Score={3}
              team1Color="purple"
              team2Color="orange"
              size="sm"
            />
            <TeamFlags
              team1Score={1}
              team2Score={1}
              team1Color="green"
              team2Color="yellow"
              size="md"
            />
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Шкалы:</h3>
          <div className="space-y-4">
            <Scale
              direction="left-to-right"
              color="blue"
              maxValue={100}
              currentValue={25}
              height={20}
            />
            <Scale
              direction="right-to-left"
              color="purple"
              maxValue={100}
              currentValue={75}
              height={25}
            />
            <Scale
              direction="left-to-right"
              color="green"
              maxValue={100}
              currentValue={50}
              height={15}
            />
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-white mb-2.5 text-lg">Таймеры:</h3>
          <div className="space-y-4">
            <FinishTimeAndScale
              initialTime="05:00"
              currentTime="03:30"
              color="blue"
              direction="left-to-right"
              textColor="blue"
            />
            <FinishTimeAndScale
              initialTime="02:00"
              currentTime="00:15"
              color="purple"
              direction="right-to-left"
              textColor="purple"
              height={20}
            />
            <FinishTimeAndScale
              initialTime="03:30"
              currentTime="01:45"
              color="yellow"
              direction="left-to-right"
              textColor="yellow"
              height={18}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
