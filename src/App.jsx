import { useState, useEffect } from "react";
import "./App.css";

function Stats({ points, power, level, autoPerSec }) {
  return (
    <div>
      <h2>Statystyki</h2>
      <p>Punkty: {points}</p>
      <p>Power: {power}</p>
      <p>Poziom: {level}</p>
      <p>Auto / sek: {autoPerSec}</p>
    </div>
  );
}

function UpgradeCard({ upgrade, buyUpgrade, canBuy }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h4>{upgrade.name}</h4>
      <p>Koszt: {upgrade.cost}</p>

      {upgrade.powerAdd > 0 && <p>+{upgrade.powerAdd} power</p>}
      {upgrade.autoAdd > 0 && <p>+{upgrade.autoAdd}/s</p>}

      <button onClick={() => buyUpgrade(upgrade)} disabled={!canBuy}>
        Kup
      </button>
    </div>
  );
}

function Shop({ upgrades, points, buyUpgrade }) {
  return (
    <div>
      <h2>Sklep</h2>

      {upgrades.map((u) => (
        <UpgradeCard
          key={u.id}
          upgrade={u}
          buyUpgrade={buyUpgrade}
          canBuy={points >= u.cost}
        />
      ))}
    </div>
  );
}

function App() {
  const [points, setPoints] = useState(0);
  const [power, setPower] = useState(1);
  const [autoPerSec, setAutoPerSec] = useState(0);

  const upgrades = [
    { id: 1, name: "noob klik", cost: 20, powerAdd: 1, autoAdd: 0 },
    { id: 2, name: "mega klik", cost: 50, powerAdd: 3, autoAdd: 0 },
    { id: 3, name: "SUPER AUTO! klik", cost: 100, powerAdd: 0, autoAdd: 1 },
  ];

  const handleClick = () => {
    setPoints(points + power);
  };

  const handleMinus = () => {
    if (points > 0) {
      setPoints(points - 1);
    }
  };

  const handleReset = () => {
    setPoints(0);
    setPower(1);
    setAutoPerSec(0);
  };

  const buyUpgrade = (upgrade) => {
    if (points >= upgrade.cost) {
      setPoints(points - upgrade.cost);

      if (upgrade.powerAdd) {
        setPower(power + upgrade.powerAdd);
      }

      if (upgrade.autoAdd) {
        setAutoPerSec(autoPerSec + upgrade.autoAdd);
      }
    }
  };

  const getLevel = () => {
    if (points < 1000) return "nubek";
    if (points < 10000) return "ok gracz";
    return "KLIKOR MANIAK!!!!!!!!!!!";
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints((p) => p + autoPerSec);
    }, 1000);

    return () => clearInterval(interval);
  }, [autoPerSec]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Clicker</h1>

      <Stats
        points={points}
        power={power}
        level={getLevel()}
        autoPerSec={autoPerSec}
      />

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleClick}>Kliknij</button>

        <button onClick={handleMinus} disabled={points === 0}>
          -1
        </button>

        <button onClick={handleReset}>Reset</button>
      </div>

      <Shop upgrades={upgrades} points={points} buyUpgrade={buyUpgrade} />
    </div>
  );
}

export default App;