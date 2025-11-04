(function(){
  const e = React.createElement;

  function Metric({ label, value, unit }){
    return e('div', { className: 'metric' }, [
      e('div', { className: 'label', key: 'l' }, label),
      e('div', { className: 'value', key: 'v' }, value == null ? '—' : `${value}${unit || ''}`),
    ]);
  }

  function CityQuickPick({ onPick }){
    const cities = ['San Francisco', 'New York', 'London', 'Tokyo', 'Sydney'];
    return e('div', { className: 'row', style: { marginTop: 10 } },
      cities.map((c) => e('button', { className: 'secondary', key: c, onClick: () => onPick(c) }, c))
    );
  }

  function App(){
    const [city, setCity] = React.useState('San Francisco');
    const [data, setData] = React.useState(null);
    const [error, setError] = React.useState(null);
    const [loading, setLoading] = React.useState(false);

    const fetchWeather = React.useCallback(async (c) => {
      const q = (c || city || '').trim();
      if(!q) return;
      setLoading(true);
      setError(null);
      try{
        const res = await fetch(`/api/weather?city=${encodeURIComponent(q)}`);
        const body = await res.json();
        if(!res.ok){
          throw new Error(body && body.error ? `${body.error}${body.status ? ' ('+body.status+')' : ''}` : 'Request failed');
        }
        setData(body);
      }catch(err){
        setData(null);
        setError(err.message || 'Something went wrong');
      }finally{
        setLoading(false);
      }
    }, [city]);

    React.useEffect(() => { fetchWeather('San Francisco'); }, []);

    return e('div', { className: 'container' }, [
      e('div', { className: 'card', key: 'card' }, [
        e('h1', { className: 'title', key: 't' }, 'Weather Dashboard'),
        e('p', { className: 'subtitle', key: 's' }, 'Simple Flask + React app'),
        e('div', { className: 'row', key: 'row1' }, [
          e('input', {
            key: 'input',
            type: 'text',
            placeholder: 'Search city... (e.g., Paris)',
            value: city,
            onChange: (ev) => setCity(ev.target.value)
          }),
          e('button', { key: 'btn', onClick: () => fetchWeather() , disabled: loading }, loading ? 'Loading...' : 'Search'),
        ]),
        e(CityQuickPick, { key: 'qp', onPick: (c) => { setCity(c); fetchWeather(c); } }),
        error && e('div', { className: 'error', key: 'err', style: { marginTop: 14 } }, String(error)),
        data && e('div', { key: 'res', style: { marginTop: 16 } }, [
          e('div', { className: 'row', key: 'hdr', style: { justifyContent: 'space-between' } }, [
            e('div', { key: 'cty' }, [
              e('div', { className: 'title', key: 'nm' }, `${data.city || '—'}, ${data.country || ''}`),
              e('div', { className: 'subtitle', key: 'desc' }, data.description || '—'),
            ]),
            data.icon && e('img', { key: 'ic', alt: 'icon', width: 64, height: 64, src: `https://openweathermap.org/img/wn/${data.icon}@2x.png` })
          ]),
          e('div', { className: 'grid', key: 'grid', style: { marginTop: 12 } }, [
            e(Metric, { key: 't', label: 'Temperature', value: data.temp, unit: ' °C' }),
            e(Metric, { key: 'f', label: 'Feels Like', value: data.feels_like, unit: ' °C' }),
            e(Metric, { key: 'mn', label: 'Min', value: data.temp_min, unit: ' °C' }),
            e(Metric, { key: 'mx', label: 'Max', value: data.temp_max, unit: ' °C' }),
            e(Metric, { key: 'h', label: 'Humidity', value: data.humidity, unit: ' %' }),
            e(Metric, { key: 'w', label: 'Wind', value: data.wind_speed, unit: ' m/s' }),
          ])
        ])
      ])
    ]);
  }

  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(e(App));
})();

