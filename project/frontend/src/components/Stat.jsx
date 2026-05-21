import { ArrowDown, ArrowUp, Car, Gauge, Radio, Siren } from 'lucide-react';

const iconMap = {
  blue: Car,
  green: Gauge,
  amber: Siren,
  red: Radio,
  purple: Car
};

export const Stat = ({ label, value, tone = 'neutral', trend, trendValue }) => {
  const Icon = iconMap[tone] || Car;
  const trendUp = trend === 'up';

  return (
    <section className={`stat-card ${tone}`}>
      <div className="stat-card-header">
        <span className="stat-card-label">{label}</span>
        <div className={`stat-card-icon ${tone}`}>
          <Icon size={22} />
        </div>
      </div>
      <strong className="stat-card-value">{value}</strong>
      {trendValue != null && (
        <div className={`stat-card-change ${trendUp ? 'up' : 'down'}`}>
          {trendUp ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
          {trendValue}
        </div>
      )}
    </section>
  );
};