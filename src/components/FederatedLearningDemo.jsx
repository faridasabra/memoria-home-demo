import React, { useState, useEffect } from 'react';
import { Activity, Home, Server, Brain, Shield, AlertCircle, CheckCircle, TrendingUp, Users } from 'lucide-react';

const FederatedLearningDemo = () => {
  const [homes, setHomes] = useState([
    { id: 1, name: 'Home A', data: [], localAccuracy: 0.65, training: false, color: 'bg-teal-500' },
    { id: 2, name: 'Home B', data: [], localAccuracy: 0.68, training: false, color: 'bg-emerald-500' },
    { id: 3, name: 'Home C', data: [], localAccuracy: 0.62, training: false, color: 'bg-sky-500' },
    { id: 4, name: 'Home D', data: [], localAccuracy: 0.70, training: false, color: 'bg-indigo-500' }
  ]);
  
  const [globalModel, setGlobalModel] = useState({
    version: 1,
    accuracy: 0.60,
    updates: 0
  });
  
  const [logs, setLogs] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [privacyMetrics, setPrivacyMetrics] = useState({
    dataTransmitted: 0,
    modelUpdatesOnly: true,
    encryptionActive: true,
    differentialPrivacy: true
  });

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [{timestamp, message, type}, ...prev.slice(0, 9)]);
  };

  // Simulate sensor data generation
  const generateSensorData = (homeId) => {
    const patterns = ['fall', 'wandering', 'normal', 'irregular_sleep', 'normal', 'normal'];
    return {
      pattern: patterns[Math.floor(Math.random() * patterns.length)],
      timestamp: Date.now(),
      homeId
    };
  };

  // Simulate local training
  const trainLocalModel = (homeId) => {
    setHomes(prev => prev.map(h => 
      h.id === homeId ? {...h, training: true} : h
    ));

    setTimeout(() => {
      setHomes(prev => prev.map(h => {
        if (h.id === homeId) {
          const newData = [...h.data, generateSensorData(homeId)].slice(-5);
          const improvement = Math.random() * 0.05;
          return {
            ...h,
            data: newData,
            localAccuracy: Math.min(0.95, h.localAccuracy + improvement),
            training: false
          };
        }
        return h;
      }));
      
      addLog(`Home ${String.fromCharCode(64 + homeId)} completed local training`, 'success');
    }, 2000);
  };

  // Simulate federated aggregation
  const federatedAggregation = () => {
    addLog('Starting federated aggregation...', 'info');
    
    setTimeout(() => {
      const avgAccuracy = homes.reduce((sum, h) => sum + h.localAccuracy, 0) / homes.length;
      const improvement = Math.random() * 0.03 + 0.02;
      
      setGlobalModel(prev => ({
        version: prev.version + 1,
        accuracy: Math.min(0.95, avgAccuracy + improvement),
        updates: prev.updates + 1
      }));

      setPrivacyMetrics(prev => ({
        ...prev,
        dataTransmitted: prev.dataTransmitted + 0.05
      }));

      addLog(`Global model v${globalModel.version + 1} created (Accuracy: ${(avgAccuracy + improvement).toFixed(3)})`, 'success');
      
      // Distribute back to homes
      setTimeout(() => {
        setHomes(prev => prev.map(h => ({
          ...h,
          localAccuracy: Math.min(0.95, h.localAccuracy + improvement * 0.5)
        })));
        addLog('Updated model distributed to all homes', 'success');
      }, 1000);
    }, 1500);
  };

  // Automated simulation
  useEffect(() => {
    if (!simulationRunning) return;

    const interval = setInterval(() => {
      const randomHome = Math.floor(Math.random() * homes.length) + 1;
      trainLocalModel(randomHome);
    }, 3000);

    const aggregationInterval = setInterval(() => {
      federatedAggregation();
    }, 12000);

    return () => {
      clearInterval(interval);
      clearInterval(aggregationInterval);
    };
  }, [simulationRunning, homes]);

  const detectAnomaly = (homeId) => {
    const home = homes.find(h => h.id === homeId);
    const anomalies = ['Fall Detected', 'Wandering Alert', 'Unusual Activity Pattern', 'Sleep Disturbance'];
    const detected = anomalies[Math.floor(Math.random() * anomalies.length)];
    
    addLog(`ALERT ${home.name}: ${detected} - Processed locally, caregiver notified`, 'alert');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 text-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Brain className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-900">
              MemoriaHome
            </h1>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-white p-2 rounded-lg shadow-sm border border-indigo-100">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'overview' ? 'bg-indigo-500 text-white' : 'hover:bg-indigo-50 text-gray-700'}`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'privacy' ? 'bg-indigo-500 text-white' : 'hover:bg-indigo-50 text-gray-700'}`}
          >
            Privacy Metrics
          </button>
          <button
            onClick={() => setActiveTab('technical')}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === 'technical' ? 'bg-indigo-500 text-white' : 'hover:bg-indigo-50 text-gray-700'}`}
          >
            Technical Details
          </button>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Control Panel */}
            <div className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <Activity className="w-5 h-5 text-indigo-600" />
                Simulation Controls
              </h2>
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => setSimulationRunning(!simulationRunning)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                    simulationRunning 
                      ? 'bg-rose-500 hover:bg-rose-600 text-white' 
                      : 'bg-emerald-500 hover:bg-emerald-600 text-white'
                  }`}
                >
                  {simulationRunning ? 'Stop Simulation' : 'Start Simulation'}
                </button>
                <button
                  onClick={federatedAggregation}
                  className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-semibold transition-all"
                >
                  Trigger Aggregation
                </button>
                <button
                  onClick={() => {
                    const randomHome = Math.floor(Math.random() * homes.length) + 1;
                    detectAnomaly(randomHome);
                  }}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white rounded-lg font-semibold transition-all"
                >
                  Simulate Anomaly
                </button>
              </div>
            </div>

            {/* Global Model Status */}
            <div className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <Server className="w-5 h-5 text-indigo-600" />
                Global Model Status
              </h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                  <div className="text-gray-600 text-sm mb-1">Version</div>
                  <div className="text-2xl font-bold text-indigo-600">v{globalModel.version}</div>
                </div>
                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                  <div className="text-gray-600 text-sm mb-1">Accuracy</div>
                  <div className="text-2xl font-bold text-emerald-600">{(globalModel.accuracy * 100).toFixed(1)}%</div>
                </div>
                <div className="bg-violet-50 p-4 rounded-lg border border-violet-200">
                  <div className="text-gray-600 text-sm mb-1">Updates</div>
                  <div className="text-2xl font-bold text-violet-600">{globalModel.updates}</div>
                </div>
              </div>
            </div>

            {/* Local Hubs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {homes.map(home => (
                <div key={home.id} className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${home.color} ${home.training ? 'animate-pulse' : ''}`} />
                      <h3 className="font-semibold flex items-center gap-2 text-gray-900">
                        <Home className="w-4 h-4" />
                        {home.name}
                      </h3>
                    </div>
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      home.training ? 'bg-amber-100 text-amber-700 border border-amber-200' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    }`}>
                      {home.training ? 'Training...' : 'Ready'}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Local Accuracy</span>
                      <span className="font-semibold text-emerald-600">{(home.localAccuracy * 100).toFixed(1)}%</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">Data Points</span>
                      <span className="font-semibold text-gray-900">{home.data.length}</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`${home.color} h-2 rounded-full transition-all duration-500`}
                        style={{width: `${home.localAccuracy * 100}%`}}
                      />
                    </div>

                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => trainLocalModel(home.id)}
                        disabled={home.training}
                        className="flex-1 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-lg text-sm font-semibold transition-all"
                      >
                        Train Local Model
                      </button>
                      <button
                        onClick={() => detectAnomaly(home.id)}
                        className="flex-1 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-sm font-semibold transition-all"
                      >
                        Detect Anomaly
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Activity Logs */}
            <div className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <Activity className="w-5 h-5 text-indigo-600" />
                Activity Logs
              </h2>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {logs.map((log, idx) => (
                  <div key={idx} className={`p-3 rounded-lg text-sm ${
                    log.type === 'success' ? 'bg-emerald-50 border-l-4 border-emerald-500 text-emerald-900' :
                    log.type === 'alert' ? 'bg-amber-50 border-l-4 border-amber-500 text-amber-900' :
                    'bg-indigo-50 border-l-4 border-indigo-500 text-indigo-900'
                  }`}>
                    <span className="text-gray-600 mr-3">{log.timestamp}</span>
                    <span>{log.message}</span>
                  </div>
                ))}
                {logs.length === 0 && (
                  <div className="text-gray-500 text-center py-8">No activity yet. Start the simulation to begin.</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Privacy Metrics Tab */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <Shield className="w-5 h-5 text-emerald-600" />
                Privacy Protection Status
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-900">Data Localization</span>
                    </div>
                    <span className="text-emerald-600 font-semibold">Active</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-900">Differential Privacy (ε &lt; 1)</span>
                    </div>
                    <span className="text-emerald-600 font-semibold">Enabled</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-900">TLS 1.3 Encryption</span>
                    </div>
                    <span className="text-emerald-600 font-semibold">Active</span>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-900">Secure Aggregation</span>
                    </div>
                    <span className="text-emerald-600 font-semibold">Active</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-sky-50 p-6 rounded-lg border border-sky-200">
                    <div className="text-sm text-gray-600 mb-2">Data Transmitted (Model Updates)</div>
                    <div className="text-3xl font-bold text-sky-600">{privacyMetrics.dataTransmitted.toFixed(2)} MB</div>
                    <div className="text-sm text-gray-600 mt-2">vs ~100 GB/day with video streaming</div>
                  </div>

                  <div className="bg-violet-50 p-6 rounded-lg border border-violet-200">
                    <div className="text-sm text-gray-600 mb-2">Privacy Preservation Rate</div>
                    <div className="text-3xl font-bold text-violet-600">100%</div>
                    <div className="text-sm text-gray-600 mt-2">Zero raw patient data transmitted</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-6 bg-indigo-50 rounded-lg border border-indigo-200">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-gray-900">
                  <Shield className="w-4 h-4 text-emerald-600" />
                  How Privacy is Maintained
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                    <span><strong>Local Processing:</strong> All sensor data processed on Raspberry Pi—never leaves the home</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                    <span><strong>Model Updates Only:</strong> Only mathematical model weights shared, not patient data</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                    <span><strong>Differential Privacy:</strong> Noise added to updates prevents individual identification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" />
                    <span><strong>Secure Aggregation:</strong> Server can only see combined updates from multiple homes</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Technical Details Tab */}
        {activeTab === 'technical' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-indigo-100 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                <Brain className="w-5 h-5 text-violet-600" />
                Federated Learning Architecture
              </h2>
              
              <div className="space-y-6">
                <div className="bg-indigo-50 p-6 rounded-lg border border-indigo-200">
                  <h3 className="font-semibold mb-3 text-indigo-600">Algorithm: Federated Averaging (FedAvg)</h3>
                  <div className="font-mono text-sm bg-white p-4 rounded border border-indigo-200 overflow-x-auto">
                    <div className="text-gray-900">w<sub>global</sub><sup>(t+1)</sup> = Σ (n<sub>k</sub>/n) × w<sub>k</sub><sup>(t+1)</sup></div>
                    <div className="mt-2 text-gray-600">where:</div>
                    <div className="text-gray-600">• w = model weights</div>
                    <div className="text-gray-600">• n<sub>k</sub> = data points at hub k</div>
                    <div className="text-gray-600">• n = total data points</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                    <h3 className="font-semibold mb-3 text-emerald-600">Local Hub (Raspberry Pi 5)</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• <strong>Framework:</strong> TensorFlow Lite</li>
                      <li>• <strong>Models:</strong> LSTM for fall detection, RNN for wandering</li>
                      <li>• <strong>Storage:</strong> Encrypted SQLite</li>
                      <li>• <strong>Inference:</strong> &lt;100ms latency</li>
                      <li>• <strong>Power:</strong> ~8W consumption</li>
                    </ul>
                  </div>

                  <div className="bg-violet-50 p-4 rounded-lg border border-violet-200">
                    <h3 className="font-semibold mb-3 text-violet-600">Central Server</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>• <strong>Framework:</strong> TensorFlow Federated</li>
                      <li>• <strong>Aggregation:</strong> Every 24-48 hours</li>
                      <li>• <strong>Min Participants:</strong> 10 homes (k-anonymity)</li>
                      <li>• <strong>Protocol:</strong> gRPC over TLS 1.3</li>
                      <li>• <strong>Storage:</strong> Model versions only</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-sky-50 p-6 rounded-lg border border-sky-200">
                  <h3 className="font-semibold mb-3 text-sky-600">Anomaly Detection Models</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    <div className="bg-white p-4 rounded border border-sky-200">
                      <div className="font-semibold text-sm mb-2 text-gray-900">Fall Detection</div>
                      <div className="text-xs text-gray-600">LSTM on accelerometer + CNN on Kinect skeleton data</div>
                    </div>
                    <div className="bg-white p-4 rounded border border-sky-200">
                      <div className="font-semibold text-sm mb-2 text-gray-900">Wandering Detection</div>
                      <div className="text-xs text-gray-600">RNN analyzing BLE beacon patterns with geofencing</div>
                    </div>
                    <div className="bg-white p-4 rounded border border-sky-200">
                      <div className="font-semibold text-sm mb-2 text-gray-900">Behavior Analysis</div>
                      <div className="text-xs text-gray-600">Time-series analysis of daily activity patterns</div>
                    </div>
                  </div>
                </div>

                <div className="bg-rose-50 p-6 rounded-lg border border-rose-200">
                  <h3 className="font-semibold mb-3 text-rose-600">Security Measures</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-semibold mb-2 text-gray-900">Against Model Inversion:</div>
                      <div className="text-xs text-gray-600">Differential privacy with ε &lt; 1 prevents data reconstruction</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-2 text-gray-900">Against Poisoning:</div>
                      <div className="text-xs text-gray-600">Byzantine-robust aggregation (Krum algorithm) excludes outliers</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-2 text-gray-900">Communication Security:</div>
                      <div className="text-xs text-gray-600">TLS 1.3 with certificate pinning for all transmissions</div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-2 text-gray-900">Physical Security:</div>
                      <div className="text-xs text-gray-600">Encrypted storage, tamper logging, remote wipe capability</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-50 to-violet-50 p-6 rounded-lg border border-indigo-200">
                  <h3 className="font-semibold mb-3 flex items-center gap-2 text-gray-900">
                    <TrendingUp className="w-4 h-4 text-indigo-600" />
                    Performance Metrics
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-indigo-600">97%</div>
                      <div className="text-xs text-gray-600">Accuracy vs Centralized</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-600">&lt;100ms</div>
                      <div className="text-xs text-gray-600">Inference Latency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-violet-600">99.9%</div>
                      <div className="text-xs text-gray-600">Privacy Preservation</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-amber-600">8W</div>
                      <div className="text-xs text-gray-600">Power Consumption</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p className="flex items-center justify-center gap-2">
            <Users className="w-4 h-4" />
            Interactive Prototype - {homes.length} Homes Connected • Global Model v{globalModel.version}
          </p>
        </div>
      </div>
    </div>
  );
};

export default FederatedLearningDemo;