import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import BubbleSortVisualizer from './components/BubbleSortVisualizer';
import SelectionSortVisualizer from './components/SelectionSort';
// import InsertionSortVisualizer from './components/InsertionSortVisualizer';

function App() {
  const [selectedSort, setSelectedSort] = useState('bubble');

  return (
    <div className="min-h-screen bg-[#0b1020] flex flex-col">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar selected={selectedSort} onSelect={setSelectedSort} />
        <main className="flex-1 flex items-center justify-center bg-[#121934]">
          {(() => {
            if (selectedSort === 'bubble') {
              return <BubbleSortVisualizer />;
            } else if (selectedSort === 'selection') {
              return <SelectionSortVisualizer />;
            }
          })()}
        </main>
      </div>
    </div>
  );
}

export default App;
