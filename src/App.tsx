import React, { useState, useMemo } from 'react';
import { 
  BarChart, Calculator, LayoutGrid, Hash, 
  Binary, GitFork, RefreshCw, Layers, Sun, Moon 
} from 'lucide-react';
import { 
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, 
  LineElement, PointElement, Title, Tooltip, Legend, Filler
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { calculateStats, getStemAndLeaf } from './utils/stats';
import { factorial, permutation, combination, setOperations, probabilityOfEvent, multiplicationRule, generateTreeData } from './utils/math';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend, Filler);

export default function App() {
  const [activeTab, setActiveTab] = useState<'stats' | 'sets' | 'counting' | 'probability'>('stats');
  const [isDark, setIsDark] = useState(false);
  const [inputData, setInputData] = useState('10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105');
  const [manualK, setManualK] = useState<number | string>('');

  const [setA, setSetA] = useState('1, 2, 3, 4, 5');
  const [setB, setSetB] = useState('4, 5, 6, 7, 8');
  const [countN, setCountN] = useState<number | string>(10);
  const [countR, setCountR] = useState<number | string>(3);
  const [stages, setStages] = useState('2, 3, 2');
  const [treeOptions, setTreeOptions] = useState('Sol,Aguila ; Cara,Cruz');
  const [experiment, setExperiment] = useState('Lanzar dos monedas');
  const [sampleSpace, setSampleSpace] = useState('{SS, SA, AS, AA}');
  const [event, setEvent] = useState('Obtener al menos una cara (A)');
  const [probCond, setProbCond] = useState('x > 50');

  const stats = useMemo(() => {
    try {
      const numericData = inputData.split(/[,\s\n]+/).map(Number).filter(n => !isNaN(n));
      const k = typeof manualK === 'string' ? undefined : manualK;
      return numericData.length >= 2 ? calculateStats(numericData, k) : null;
    } catch (e) { return null; }
  }, [inputData, manualK]);

  const treeResult = useMemo(() => {
    try {
      if (!treeOptions.trim()) return [];
      const s = treeOptions.split(';').map(opt => opt.split(',').map(o => o.trim()).filter(o => o !== ""));
      return s.length > 0 && s[0].length > 0 ? generateTreeData(s) : [];
    } catch (e) { return []; }
  }, [treeOptions]);

  const multResult = useMemo(() => {
    try {
      const s = stages.split(',').map(Number).filter(n => !isNaN(n));
      return s.length > 0 ? multiplicationRule(s) : 0;
    } catch (e) { return 0; }
  }, [stages]);

  const setsResult = useMemo(() => {
    try {
      return setOperations(setA.split(','), setB.split(','));
    } catch (e) { return { union: [], intersection: [], diffAB: [], diffBA: [] }; }
  }, [setA, setB]);

  const generateRandom = () => {
    const data = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100)).join(', ');
    setInputData(data);
  };

  const chartColors = {
    primary: isDark ? '#a78bfa' : '#8b5cf6',
    secondary: isDark ? '#06b6d4' : '#0ea5e9',
    accent: '#f43f5e',
    grid: isDark ? '#334155' : '#e2e8f0',
    text: isDark ? '#f8fafc' : '#0f172a'
  };

  const handleNumChange = (val: string, setter: (v: number | string) => void) => {
    if (val === '') {
      setter('');
    } else {
      const n = Number(val);
      if (!isNaN(n)) setter(n);
    }
  };

  return (
    <div className={`app-container ${isDark ? 'dark-theme' : ''}`} style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', transition: 'background-color 0.3s ease' }}>
      <div className="dashboard">
        <header className="header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div style={{ flex: 1 }}></div>
          <div style={{ flex: 2, textAlign: 'center' }}>
            <h1>Probabilidad y Estadística</h1>
            <p style={{ color: 'var(--text-muted)' }}>Herramienta educativa interactiva</p>
          </div>
          <div style={{ flex: 1, textAlign: 'right' }}>
            <button 
              onClick={() => setIsDark(!isDark)} 
              style={{ width: '45px', height: '45px', borderRadius: '50%', padding: '0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'var(--card-bg)', color: 'var(--primary)', border: '1px solid var(--border)' }}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </header>

        <div className="tabs">
          <div className={`tab ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}><BarChart size={18} /> Estadística</div>
          <div className={`tab ${activeTab === 'sets' ? 'active' : ''}`} onClick={() => setActiveTab('sets')}><Layers size={18} /> Conjuntos</div>
          <div className={`tab ${activeTab === 'counting' ? 'active' : ''}`} onClick={() => setActiveTab('counting')}><GitFork size={18} /> Conteo</div>
          <div className={`tab ${activeTab === 'probability' ? 'active' : ''}`} onClick={() => setActiveTab('probability')}><Binary size={18} /> Probabilidad</div>
        </div>

        <main>
          {activeTab === 'stats' && (
            <div className="grid">
              <div className="card">
                <h2><Calculator /> Entrada de Datos</h2>
                <textarea rows={5} value={inputData} onChange={(e) => setInputData(e.target.value)} />
                <div className="input-group" style={{marginTop: '1rem'}}>
                  <label>Número de Clases (Manual)</label>
                  <input type="number" value={manualK} onChange={(e) => handleNumChange(e.target.value, setManualK)} />
                </div>
                <button onClick={generateRandom} style={{marginTop: '1rem'}}><RefreshCw size={16} /> Generar Datos Aleatorios</button>
              </div>

              {stats && (
                <>
                  <div className="card">
                    <h2><LayoutGrid /> Medidas</h2>
                    <div className="stats-grid">
                      <div className="stat-item"><span className="stat-label">Media</span><span className="stat-value">{stats.mean.toFixed(2)}</span></div>
                      <div className="stat-item"><span className="stat-label">Mediana</span><span className="stat-value">{stats.median}</span></div>
                      <div className="stat-item"><span className="stat-label">Moda</span><span className="stat-value" style={{fontSize: '0.9rem'}}>{stats.mode.join(', ')}</span></div>
                      <div className="stat-item"><span className="stat-label">Desv. Est.</span><span className="stat-value">{stats.stdDev.toFixed(2)}</span></div>
                    </div>
                  </div>

                  <div className="card" style={{ gridColumn: '1 / -1' }}>
                    <h2><Hash /> Tabla de Frecuencias</h2>
                    <div className="table-container">
                      <table>
                        <thead><tr><th>Clase</th><th>fi</th><th>fr</th><th>Fi</th><th>Fr</th><th>X</th></tr></thead>
                        <tbody>
                          {stats.table.map((row, i) => (
                            <tr key={i}><td>{row.class}</td><td>{row.fi}</td><td>{row.fr.toFixed(4)}</td><td>{row.Fi}</td><td>{row.Fr.toFixed(4)}</td><td>{row.mid.toFixed(2)}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="card">
                    <h2>Histograma y Polígono</h2>
                    <Bar data={{
                      labels: stats.table.map(t => t.class),
                      datasets: [
                        { label: 'fi (Histograma)', data: stats.table.map(t => t.fi), backgroundColor: 'rgba(139, 92, 246, 0.4)', borderColor: chartColors.primary, borderWidth: 1 },
                        { label: 'Polígono', data: stats.table.map(t => t.fi), type: 'line', borderColor: '#10b981', tension: 0.3, pointBackgroundColor: '#10b981' }
                      ]
                    }} options={{ scales: { x: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text } }, y: { grid: { color: chartColors.grid }, ticks: { color: chartColors.text } } }, plugins: { legend: { labels: { color: chartColors.text } } } }} />
                  </div>

                  <div className="card">
                    <h2>Diagrama de Pareto</h2>
                    <Bar data={{
                      labels: [...stats.table].sort((a,b) => b.fi - a.fi).map(t => t.class),
                      datasets: [
                        { label: 'fi', data: [...stats.table].sort((a,b) => b.fi - a.fi).map(t => t.fi), backgroundColor: chartColors.secondary },
                        { label: '% Acumulado', data: [...stats.table].sort((a,b) => b.fi - a.fi).reduce((acc: any[], curr, i) => {
                            const sum = (acc.length > 0 ? acc[i-1] : 0) + (curr.fi / stats.sortedData.length * 100);
                            acc.push(sum);
                            return acc;
                          }, []), type: 'line', borderColor: chartColors.accent, yAxisID: 'y1' }
                      ]
                    }} options={{ scales: { y1: { position: 'right', min: 0, max: 100, grid: { drawOnChartArea: false }, ticks: { color: chartColors.text } }, x: { ticks: { color: chartColors.text } }, y: { ticks: { color: chartColors.text } } }, plugins: { legend: { labels: { color: chartColors.text } } } }} />
                  </div>

                  <div className="card">
                    <h2>Ojiva (Frecuencia Acumulada)</h2>
                    <Line data={{
                      labels: stats.table.map(t => t.class),
                      datasets: [{ label: 'Fi', data: stats.table.map(t => t.Fi), borderColor: '#f59e0b', fill: true, backgroundColor: 'rgba(245, 158, 11, 0.1)', tension: 0.2 }]
                    }} options={{ scales: { x: { ticks: { color: chartColors.text } }, y: { ticks: { color: chartColors.text } } }, plugins: { legend: { labels: { color: chartColors.text } } } }} />
                  </div>

                  <div className="card">
                    <h2>Diagrama de Tallo y Hoja</h2>
                    <div className="stem-leaf">
                      {getStemAndLeaf(stats.sortedData).map(row => (
                        <div key={row.stem}><strong>{row.stem} |</strong> {row.leaves.join(' ')}</div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {activeTab === 'sets' && (
            <div className="grid">
              <div className="card">
                <h2>Teoría de Conjuntos</h2>
                <div className="input-group"><label>Conjunto A</label><input value={setA} onChange={e => setSetA(e.target.value)} /></div>
                <div className="input-group"><label>Conjunto B</label><input value={setB} onChange={e => setSetB(e.target.value)} /></div>
              </div>
              <div className="card">
                <h2>Operaciones</h2>
                <div className="stats-grid">
                  <div className="stat-item"><span className="stat-label">A ∪ B</span><span className="stat-value" style={{fontSize: '1rem'}}>{setsResult.union.join(', ')}</span></div>
                  <div className="stat-item"><span className="stat-label">A ∩ B</span><span className="stat-value" style={{fontSize: '1rem'}}>{setsResult.intersection.join(', ') || '∅'}</span></div>
                  <div className="stat-item"><span className="stat-label">A - B</span><span className="stat-value" style={{fontSize: '1rem'}}>{setsResult.diffAB.join(', ') || '∅'}</span></div>
                  <div className="stat-item"><span className="stat-label">B - A</span><span className="stat-value" style={{fontSize: '1rem'}}>{setsResult.diffBA.join(', ') || '∅'}</span></div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'counting' && (
            <div className="grid">
              <div className="card">
                <h2>Combinatoria</h2>
                <div className="stats-grid" style={{marginBottom: '1.5rem'}}>
                  <div className="input-group">
                    <label>n (Total)</label>
                    <input type="number" value={countN} onChange={(e) => handleNumChange(e.target.value, setCountN)} />
                    {stats && (
                      <button 
                        onClick={() => setCountN(stats.sortedData.length)}
                        style={{marginTop: '0.5rem', padding: '0.4rem', fontSize: '0.7rem', background: 'var(--item-bg)', color: 'var(--primary)', border: '1px solid var(--primary)'}}
                      >
                        Usar N ({stats.sortedData.length})
                      </button>
                    )}
                  </div>
                  <div className="input-group">
                    <label>r (Muestra)</label>
                    <input type="number" value={countR} onChange={(e) => handleNumChange(e.target.value, setCountR)} />
                  </div>
                </div>
                <div className="stats-grid">
                  <div className="stat-item"><span className="stat-label">n!</span><span className="stat-value">{factorial(Number(countN) || 0).toLocaleString()}</span></div>
                  <div className="stat-item"><span className="stat-label">P(n,r)</span><span className="stat-value">{permutation(Number(countN) || 0, Number(countR) || 0).toLocaleString()}</span></div>
                  <div className="stat-item" style={{gridColumn: '1 / -1'}}><span className="stat-label">C(n,r)</span><span className="stat-value">{combination(Number(countN) || 0, Number(countR) || 0).toLocaleString()}</span></div>
                </div>
                <hr style={{border: '0', borderTop: '1px solid var(--border)', margin: '1.5rem 0'}} />
                <h2>Regla Multiplicativa</h2>
                <div className="input-group"><label>Etapas (ej: 2, 3, 2)</label><input value={stages} onChange={e => setStages(e.target.value)} /></div>
                <div className="stat-item"><span className="stat-label">Total de Formas</span><span className="stat-value">{multResult.toLocaleString()}</span></div>
              </div>
              <div className="card">
                <h2>Diagrama de Árbol</h2>
                <div className="input-group"><label>Opciones (Etapa1;Etapa2...)</label><input value={treeOptions} onChange={e => setTreeOptions(e.target.value)} /></div>
                <div style={{maxHeight: '300px', overflowY: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1rem'}}>
                  {treeResult.map((path, i) => (<div key={i} className="stat-item" style={{fontSize: '0.7rem', padding: '0.5rem'}}>{path.join(' → ')}</div>))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'probability' && (
            <div className="grid">
              <div className="card">
                <h2>Conceptos Básicos</h2>
                <div className="input-group"><label>Experimento</label><input value={experiment} onChange={e => setExperiment(e.target.value)} /></div>
                <div className="input-group"><label>Espacio Muestral (S)</label><input value={sampleSpace} onChange={e => setSampleSpace(e.target.value)} /></div>
                <div className="input-group"><label>Evento (E)</label><input value={event} onChange={e => setEvent(e.target.value)} /></div>
              </div>
              <div className="card">
                <h2>Probabilidad P(E)</h2>
                <p style={{fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem'}}>Calculada sobre los datos de estadística.</p>
                <div className="input-group"><label>Condición (usa x)</label><input value={probCond} onChange={e => setProbCond(e.target.value)} placeholder="x > 50" /></div>
                <div className="stat-item" style={{background: 'var(--primary)', color: 'white'}}>
                  <span className="stat-label" style={{color: 'rgba(255,255,255,0.7)'}}>Resultado</span>
                  <span className="stat-value" style={{color: 'white'}}>{stats ? (probabilityOfEvent(stats.sortedData, probCond) * 100).toFixed(2) : 0}%</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
