import { CloudRain, CloudSun, Droplets, Sun, Wind } from 'lucide-react';
import { useEffect, useState } from 'react';
import PageHeader from '../../components/PageHeader';
import { weeklyForecast } from '../../data/mockData';
import { farmService } from '../../services/farmService';

const iconMap = { sun: Sun, rain: CloudRain, cloud: CloudSun };

export default function Weather() {
  const [weather, setWeather] = useState({ forecast: weeklyForecast });

  useEffect(() => {
    farmService.getWeather().then(setWeather);
  }, []);

  const current = weather.current || {
    temperature: '24 C',
    condition: 'Clear skies, gentle wind, ideal for crop scouting and light spraying.',
    humidity: '64%',
    windSpeed: '11 km/h',
    rainProbability: '18%',
  };

  return (
    <>
      <PageHeader eyebrow="Weather" title="Weather dashboard" description="Plan field activity with current conditions, weekly forecast, and actionable farming recommendations." />
      <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="card bg-gradient-to-br from-field-700 to-field-950 text-white">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-field-100">Current weather</p>
              <h2 className="mt-3 text-6xl font-extrabold">{current.temperature}</h2>
              <p className="mt-3 text-white/75">{current.condition}</p>
            </div>
            <CloudSun className="h-28 w-28 text-harvest-300" />
          </div>
        </section>
        <section className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {[
            { label: 'Humidity', value: current.humidity, icon: Droplets },
            { label: 'Wind speed', value: current.windSpeed, icon: Wind },
            { label: 'Rain probability', value: current.rainProbability, icon: CloudRain },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="card flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-field-100 text-field-700 dark:bg-field-500/15 dark:text-field-200"><Icon /></span>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
                <p className="text-2xl font-extrabold">{value}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-7">
        {(weather.forecast || weeklyForecast).map((day) => {
          const Icon = iconMap[day.icon];
          return (
            <article key={day.day} className="card text-center">
              <p className="font-bold">{day.day}</p>
              <Icon className="mx-auto my-4 text-field-600" />
              <p className="text-xl font-extrabold">{day.temp}</p>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{day.rain} rain</p>
            </article>
          );
        })}
      </div>
      <section className="mt-6 card">
        <h2 className="text-lg font-bold">Farming recommendations</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {['Schedule foliar spray before Wednesday rain window.', 'Delay deep irrigation for West Ridge due to high moisture.', 'Harvest tomatoes in morning hours to reduce heat stress.'].map((item) => (
            <div key={item} className="rounded-2xl bg-field-50 p-4 text-sm font-semibold leading-6 text-field-900 dark:bg-field-500/10 dark:text-field-100">{item}</div>
          ))}
        </div>
      </section>
    </>
  );
}
