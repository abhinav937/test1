
import React, { useState, useEffect } from 'react';
import { getTechnicalExplanation } from './services/geminiService';
import Card from './components/Card';

type View = 'home' | 'directory' | 'strava' | 'cli' | 'weather';

interface WeatherData {
  temp: number;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDir: number;
  apparent: number;
  visibility: number;
  uv: number;
}

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Weather state
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    const result = await getTechnicalExplanation(query);
    setAnswer(result);
    setLoading(false);
  };

  const fetchWeather = async () => {
    setWeatherLoading(true);
    setLocationError(null);

    // Simulate network delay for "polling sensors" effect
    setTimeout(() => {
      const mockWeather: WeatherData = {
        temp: 22.4,
        apparent: 21.8,
        humidity: 45,
        pressure: 1013.2,
        windSpeed: 12.5,
        windDir: 185,
        visibility: 10000,
        uv: 4.2
      };
      setWeather(mockWeather);
      setWeatherLoading(false);
    }, 800);
  };

  useEffect(() => {
    if (view === 'weather' && !weather) {
      fetchWeather();
    }
  }, [view]);

  const Nav = () => (
    <nav className="flex flex-wrap gap-4 text-xs uppercase mb-12 border-b border-black pb-4">
      <button onClick={() => setView('home')} className={view === 'home' ? 'font-bold underline' : ''}>[ home ]</button>
      <button onClick={() => setView('directory')} className={view === 'directory' ? 'font-bold underline' : ''}>[ directory ]</button>
      <button onClick={() => setView('strava')} className={view === 'strava' ? 'font-bold underline' : ''}>[ strava ]</button>
      <button onClick={() => setView('cli')} className={view === 'cli' ? 'font-bold underline' : ''}>[ cli ]</button>
      <button onClick={() => setView('weather')} className={view === 'weather' ? 'font-bold underline' : ''}>[ weather ]</button>
    </nav>
  );

  const Home = () => (
    <div className="space-y-12">
      <section className="space-y-6">
        <header>
          <h1 className="text-xl font-bold uppercase tracking-widest">Abhinav Chinnusamy</h1>
          <p className="mt-2 text-sm text-gray-600">Hardware Engineer</p>
        </header>
        <div className="space-y-1 text-sm">
          <p>- built inverters @pegiitdh</p>
          <p>- interned at @annapurnalabs hardware role</p>
          <p>- moved to us for masters</p>
          <p>- working with @wempec on marx generators and impedance matching</p>
        </div>
      </section>

      <section className="space-y-4 pt-4 border-t border-black">
        <h2 className="text-xs font-bold uppercase tracking-wider">Contact</h2>
        <div className="text-sm space-y-1">
          <p>X: <a href="https://x.com/emotor" className="underline hover:no-underline">@emotor</a></p>
          <p>Email: <a href="mailto:abhinavchinnusamy@gmail.com" className="underline hover:no-underline">abhinavchinnusamy@gmail.com</a></p>
          <p>Phone: 6086587885</p>
        </div>
      </section>

      <section className="pt-8 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider">Technical Knowledge Base</h3>
        <p className="text-xs text-gray-500">Inquire about Marx generators or impedance matching:</p>
        <form onSubmit={handleAsk} className="flex flex-col space-y-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="..."
            className="w-full border-b border-black outline-none py-1 bg-transparent text-sm"
          />
          <button 
            type="submit" 
            disabled={loading}
            className="text-left text-xs uppercase hover:underline disabled:opacity-50"
          >
            {loading ? '[ processing ]' : '[ query ]'}
          </button>
        </form>
        {answer && (
          <div className="mt-6 p-4 border border-black text-xs whitespace-pre-wrap leading-relaxed">
            {answer}
          </div>
        )}
      </section>
    </div>
  );

  const Directory = () => (
    <div className="space-y-8">
      <h2 className="text-sm font-bold uppercase tracking-widest">/directory</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Strava" description="Athletic data and route mapping." onClick={() => setView('strava')} />
        <Card title="CLI Tools" description="Personal hardware automation scripts." onClick={() => setView('cli')} />
        <Card title="Weather" description="Ambient environmental sensor data." onClick={() => setView('weather')} />
        <Card title="GitHub" description="Source code for Marx generator simulations." link="https://github.com" />
        <Card title="LinkedIn" description="Professional hardware engineering network." link="https://linkedin.com" />
        <Card title="WEMPEC" description="Research consortium updates." link="https://wempec.wisc.edu" />
      </div>
    </div>
  );

  const Strava = () => (
    <div className="space-y-8">
      <h2 className="text-sm font-bold uppercase tracking-widest">/strava</h2>
      <div className="border border-black p-8 text-center text-xs space-y-4">
        <p>[ data stream pending ]</p>
        <p className="text-gray-500 italic">Syncing with activity logs...</p>
      </div>
    </div>
  );

  const Cli = () => (
    <div className="space-y-8">
      <h2 className="text-sm font-bold uppercase tracking-widest">/cli</h2>
      <div className="bg-black text-white p-6 font-mono text-xs space-y-2 overflow-x-auto">
        <p>$ abhinav --status</p>
        <p className="text-gray-400">> masters student @us</p>
        <p className="text-gray-400">> lab research: active</p>
        <p>$ abhinav --projects</p>
        <p className="text-gray-400">> marx-gen-v1.0</p>
        <p className="text-gray-400">> inverter-bridge-3ph</p>
      </div>
    </div>
  );

  const WeatherView = () => (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-bold uppercase tracking-widest">/weather</h2>
        <button 
          onClick={fetchWeather} 
          className="text-[10px] uppercase underline hover:no-underline"
          disabled={weatherLoading}
        >
          {weatherLoading ? '[ refreshing ]' : '[ poll sensors ]'}
        </button>
      </div>

      {locationError && (
        <div className="border border-black p-4 text-xs text-red-600">
          ERROR: {locationError}
        </div>
      )}

      {weatherLoading && !weather && (
        <div className="text-xs italic text-gray-500">Querying environmental station...</div>
      )}

      {weather && (
        <div className="grid grid-cols-2 gap-y-6 gap-x-12">
          {[
            { label: "Ambient Temp", value: `${weather.temp}°C` },
            { label: "Apparent Temp", value: `${weather.apparent}°C` },
            { label: "Rel. Humidity", value: `${weather.humidity}%` },
            { label: "Atm. Pressure", value: `${weather.pressure} hPa` },
            { label: "Wind Velocity", value: `${weather.windSpeed} km/h` },
            { label: "Wind Azimuth", value: `${weather.windDir}°` },
            { label: "Visibility", value: `${(weather.visibility / 1000).toFixed(1)} km` },
            { label: "UV Radiation", value: weather.uv.toFixed(1) },
          ].map((item, i) => (
            <div key={i} className="border-b border-black/10 pb-1">
              <span className="block text-[10px] text-gray-500 uppercase tracking-tighter">{item.label}</span>
              <span className="text-sm font-bold">{item.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="pt-4 text-[10px] text-gray-400 italic">
        *Sensor simulation mode enabled. Reference: Lab Station A1.
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 md:py-24">
      <Nav />
      <main>
        {view === 'home' && <Home />}
        {view === 'directory' && <Directory />}
        {view === 'strava' && <Strava />}
        {view === 'cli' && <Cli />}
        {view === 'weather' && <WeatherView />}
      </main>
      <footer className="mt-24 pt-8 border-t border-black text-[10px] text-gray-500 flex justify-between">
        <span>&copy; {new Date().getFullYear()} ABHINAV CHINNUSAMY</span>
        <span className="uppercase tracking-tighter">Minimalism by Design</span>
      </footer>
    </div>
  );
};

export default App;
