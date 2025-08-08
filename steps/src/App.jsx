import { useState } from "react";
import FormValue from "./components/FormValue.jsx";
import ActivityTable from "./components/ActivityTable.jsx";

function App() {
  const [trainingEntries, setTrainingEntries] = useState([]);

  const addEntry = (date, distance) => {
    const floatDistance = parseFloat(distance);
    const existingEntry = trainingEntries.find(entry => entry.date === date);
  
    const newEntries = existingEntry
      ? trainingEntries.map(entry => entry.date === date ? { ...entry, distance: entry.distance + floatDistance } : entry)
      : [...trainingEntries, { date, distance: floatDistance }];
  
    setTrainingEntries(newEntries);
  };

  const removeEntry = (dateToRemove) => {
    setTrainingEntries(trainingEntries.filter(entry => entry.date !== dateToRemove));
  };

  return (
    <div>
      <FormValue onSubmit={addEntry}/>
      <ActivityTable entries={trainingEntries.sort((a,b)=>new Date(b.date)-new Date(a.date))} onDelete={removeEntry}/>
    </div>
  );
}

export default App;
