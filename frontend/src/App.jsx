import React, {useState} from 'react'
import axios from 'axios'

export default function App(){
  const [features, setFeatures] = useState("0.1,0.2,0.3,0.4,0.5")
  const [prediction, setPrediction] = useState(null)
  const [javaHealth, setJavaHealth] = useState(null)
  const [pythonHealth, setPythonHealth] = useState(null)

  const callJavaHealth = async () => {
    try{
      const res = await axios.get('/api/health')
      setJavaHealth(res.data)
    }catch(e){
      setJavaHealth({error: e.message})
    }
  }

  const callPythonHealth = async () => {
    try{
      const res = await axios.get('/model/health')
      setPythonHealth(res.data)
    }catch(e){
      setPythonHealth({error: e.message})
    }
  }

  const submitPredict = async (e) => {
    e.preventDefault()
    try{
      const arr = features.split(',').map(s=>parseFloat(s.trim()))
      const res = await axios.post('/model/predict', {features: arr})
      setPrediction(res.data)
    }catch(e){
      setPrediction({error: e.message})
    }
  }

  return (
    <div className="app">
      <video className="bg-video" autoPlay loop muted playsInline>
        <source src="/assets/bg_sample.mp4" type="video/mp4"/>
      </video>
      <div className="content">
        <h1>SmartCity Control Portal</h1>
        <div className="health-row">
          <button onClick={callJavaHealth}>Check Java Health</button>
          <pre>{JSON.stringify(javaHealth, null, 2)}</pre>
          <button onClick={callPythonHealth}>Check Python Health</button>
          <pre>{JSON.stringify(pythonHealth, null, 2)}</pre>
        </div>

        <form onSubmit={submitPredict} className="predict-form">
          <h2>Model Predict</h2>
          <label>Features (comma separated)</label>
          <input value={features} onChange={e=>setFeatures(e.target.value)} />
          <button type="submit">Predict</button>
        </form>
        <div className="prediction">
          <h3>Prediction</h3>
          <pre>{JSON.stringify(prediction, null, 2)}</pre>
        </div>
      </div>
    </div>
  )
}
