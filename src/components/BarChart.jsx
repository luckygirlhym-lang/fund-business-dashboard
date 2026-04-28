export default function BarChart({ data }) {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <div className="chart-wrap">
      {data.map((item) => {
        const width = (item.value / maxValue) * 100;
        return (
          <div key={item.month} className="bar-row">
            <span className="bar-label">{item.month}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${width}%` }} />
            </div>
            <span className="bar-value">{item.value.toFixed(1)}亿</span>
          </div>
        );
      })}
    </div>
  );
}
