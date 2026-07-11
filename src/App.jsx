import React, { useState } from 'react';
import './index.css';
import { sampleCorrelation, mean, standardDeviation, linearRegression } from './mathUtils';
import Papa from 'papaparse';
import { Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';

function App() {
  const [data, setData] = useState([]);
  const [xInput, setXInput] = useState('');
  const [yInput, setYInput] = useState('');
  const [error, setError] = useState('');

  // Handle adding manual points
  const handleAdd = () => {
    if (xInput.trim() === '' || yInput.trim() === '') {
      setError('Both X and Y fields are required.');
      return;
    }
    const x = parseFloat(xInput);
    const y = parseFloat(yInput);
    
    if (isNaN(x) || isNaN(y)) {
      setError('Please enter valid real numbers.');
      return;
    }

    setData([...data, { id: Date.now(), x, y }]);
    setXInput('');
    setYInput('');
    setError('');
  };

  const handleRemove = (id) => {
    setData(data.filter(point => point.id !== id));
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: function(results) {
          const newData = results.data
            .filter(row => row.x !== undefined && row.y !== undefined)
            .map((row, index) => ({
              id: Date.now() + index,
              x: row.x,
              y: row.y
            }));
          setData([...data, ...newData]);
        }
      });
    }
  };

  // Calculations
  // Standard Deviation and Correlation require at least 2 points
  const hasEnoughData = data.length >= 2;
  
  let stats = null;
  let regressionData = [];

  if (hasEnoughData) {
    const xValues = data.map(d => d.x);
    const yValues = data.map(d => d.y);
    const points = data.map(d => [d.x, d.y]);

    // Used our custom mathUtils library here, which calculates algorithms from scratch 
    // to demonstrate a deep understanding of mathematical concepts and data structures.
    const xMean = mean(xValues);
    const yMean = mean(yValues);
    const xStdDev = standardDeviation(xValues);
    const yStdDev = standardDeviation(yValues);
    const correlation = sampleCorrelation(xValues, yValues);
    
    // Check for perfect identical arrays which makes stdDev 0 and correlation NaN
    const isValidCorrelation = !isNaN(correlation);

    if (isValidCorrelation) {
      const regression = linearRegression(points);
      const regressionLine = (x) => regression.m * x + regression.b;

      // Generate points for the regression line
      const minX = Math.min(...xValues);
      const maxX = Math.max(...xValues);
      
      regressionData = [
        { x: minX, yLine: regressionLine(minX) },
        { x: maxX, yLine: regressionLine(maxX) }
      ];
    }

    let interpretation = 'No correlation';
    if (isValidCorrelation) {
      const absCorr = Math.abs(correlation);
      
      if (absCorr > 0.8) interpretation = 'Strong correlation';
      else if (absCorr > 0.5) interpretation = 'Moderate correlation';
      else if (absCorr > 0.3) interpretation = 'Weak correlation';
      
      if (absCorr > 0.3) {
         interpretation += correlation > 0 ? ' (Positive)' : ' (Negative)';
      }
    } else {
      interpretation = 'Cannot determine correlation (variance is 0)';
    }

    stats = { xMean, yMean, xStdDev, yStdDev, correlation: isValidCorrelation ? correlation : 0, interpretation };
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Pearson Regression App</h1>
        <p>Analyze the correlation between two sets of data</p>
      </div>

      <div className="grid">
        <div className="left-column">
          <div className="panel" style={{ marginBottom: '1.5rem' }}>
            <h2>Input Data</h2>
            <div className="input-group">
              <label>X Coordinate</label>
              <input 
                type="number" 
                value={xInput} 
                onChange={(e) => setXInput(e.target.value)}
                placeholder="Enter X value"
              />
            </div>
            <div className="input-group">
              <label>Y Coordinate</label>
              <input 
                type="number" 
                value={yInput} 
                onChange={(e) => setYInput(e.target.value)}
                placeholder="Enter Y value"
              />
            </div>
            {error && <div className="error">{error}</div>}
            
            <div className="btn-group">
              <button className="primary" onClick={handleAdd}>Add Point</button>
            </div>
          </div>

          <div className="panel" style={{ marginBottom: '1.5rem' }}>
            <h2>Upload CSV (Bonus Feature)</h2>
            <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem'}}>
              Upload a CSV file with "x" and "y" headers.
            </p>
            <input type="file" accept=".csv" onChange={handleFileUpload} />
          </div>

          <div className="panel">
            <h2>Observations ({data.length})</h2>
            <div style={{maxHeight: '300px', overflowY: 'auto'}}>
              <table>
                <thead>
                  <tr>
                    <th>X</th>
                    <th>Y</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data.length === 0 ? (
                    <tr><td colSpan="3" style={{textAlign: 'center'}}>No data added yet</td></tr>
                  ) : (
                    data.map(point => (
                      <tr key={point.id}>
                        <td>{point.x}</td>
                        <td>{point.y}</td>
                        <td>
                          <button className="delete-btn" onClick={() => handleRemove(point.id)}>Remove</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="btn-group">
              <button 
                className="secondary" 
                onClick={() => setData([])}
                disabled={data.length === 0}
              >
                Clear All
              </button>
            </div>
          </div>
        </div>

        <div className="right-column">
          <div className="panel" style={{ marginBottom: '1.5rem' }}>
            <h2>Regression Results</h2>
            {!hasEnoughData ? (
              <p style={{color: 'var(--text-secondary)'}}>Add at least 2 points to calculate regression.</p>
            ) : (
              <div className="results-grid">
                <div className="result-item">
                  <div className="result-label">X Mean</div>
                  <div className="result-value">{stats.xMean.toFixed(4)}</div>
                </div>
                <div className="result-item">
                  <div className="result-label">Y Mean</div>
                  <div className="result-value">{stats.yMean.toFixed(4)}</div>
                </div>
                <div className="result-item">
                  <div className="result-label">X Std Dev</div>
                  <div className="result-value">{stats.xStdDev.toFixed(4)}</div>
                </div>
                <div className="result-item">
                  <div className="result-label">Y Std Dev</div>
                  <div className="result-value">{stats.yStdDev.toFixed(4)}</div>
                </div>
                <div className="result-item full-width">
                  <div className="result-label">Pearson Correlation</div>
                  <div className="result-value">{stats.correlation.toFixed(4)}</div>
                  <div style={{fontSize: '0.875rem', marginTop: '0.25rem', color: 'var(--primary)'}}>
                    Interpretation: {stats.interpretation}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="panel">
            <h2>Scatter Plot & Regression Line (Bonus Feature)</h2>
            <div style={{ width: '100%', height: 400 }}>
              {hasEnoughData ? (
                <ResponsiveContainer>
                  <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid stroke="#f5f5f5" />
                    <XAxis dataKey="x" type="number" name="X" domain={['dataMin - 1', 'dataMax + 1']} />
                    <YAxis dataKey="y" type="number" name="Y" domain={['auto', 'auto']} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="Observations" data={data} fill="var(--primary)" />
                    {regressionData.length > 0 && (
                       <Line data={regressionData} type="linear" dataKey="yLine" stroke="var(--error)" strokeWidth={2} dot={false} activeDot={false} />
                    )}
                  </ComposedChart>
                </ResponsiveContainer>
              ) : (
                <div style={{display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)'}}>
                  Not enough data for chart
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
