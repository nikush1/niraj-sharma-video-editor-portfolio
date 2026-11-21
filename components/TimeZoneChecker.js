'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';

const HOME = 'Asia/Kolkata';
const HOURS = [9, 11, 13, 15, 17];

function format(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit', hour12: true }).format(date);
}

// The UTC instant that is `hour`:00 today in `timeZone`.
function instantAt(hour, timeZone) {
  const now = new Date();
  const base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12));
  const parts = new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(base);
  const h = Number(parts.find(p => p.type === 'hour')?.value);
  const m = Number(parts.find(p => p.type === 'minute')?.value);
  return new Date(base.getTime() + ((hour - h) * 60 - m) * 60000);
}

const DEFAULT_ZONE = 'America/New_York';
const subscribeNever = () => () => {};
function detectZone() {
  try { return Intl.DateTimeFormat().resolvedOptions().timeZone || DEFAULT_ZONE; } catch { return DEFAULT_ZONE; }
}

const label = zone => zone.replace(/_/g, ' ').replace('/', ' / ');

// Lets a visitor from any country see how their working day lines up with IST.
export default function TimeZoneChecker() {
  const zones = useMemo(() => {
    try { return Intl.supportedValuesOf('timeZone'); } catch { return ['America/New_York', 'Europe/London', 'Asia/Dubai', 'Asia/Singapore', 'Australia/Sydney']; }
  }, []);
  // The visitor's own time zone, read after hydration (the server renders the default).
  const detected = useSyncExternalStore(subscribeNever, detectZone, () => DEFAULT_ZONE);
  const [picked, setZone] = useState(null);
  const zone = picked || (zones.includes(detected) ? detected : DEFAULT_ZONE);

  return (
    <section className="tz-checker" aria-labelledby="tz-checker-title">
      <h2 id="tz-checker-title">Anywhere else? Check our overlap</h2>
      <p className="market-time-intro">Pick your time zone to see how your working day lines up with mine in India (IST).</p>
      <label className="tz-label" htmlFor="tz-select">Your time zone</label>
      <select id="tz-select" className="fc tz-select" value={zone} onChange={event => setZone(event.target.value)}>
        {zones.map(item => <option key={item} value={item}>{label(item)}</option>)}
      </select>
      <table className="market-time-table tz-table">
        <thead><tr><th scope="col">Your time</th><th scope="col">India (IST)</th></tr></thead>
        <tbody>
          {HOURS.map(hour => {
            const instant = instantAt(hour, zone);
            return <tr key={hour}><td>{format(instant, zone)}</td><td>{format(instant, HOME)}</td></tr>;
          })}
        </tbody>
      </table>
    </section>
  );
}
