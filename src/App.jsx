import KpiCard from './components/KpiCard';
import BarChart from './components/BarChart';
import { aumTrend, channelData, fundPerformance, kpiData } from './data/mockData';

export default function App() {
  return (
    <div className="dashboard">
      <header>
        <h1>基金业务仪表盘</h1>
        <p>数据时间：2026-04-28（演示假数据）</p>
      </header>

      <section className="kpi-grid">
        {kpiData.map((item) => (
          <KpiCard key={item.label} {...item} />
        ))}
      </section>

      <section className="panel-grid">
        <article className="card panel">
          <h2>AUM 月度趋势</h2>
          <BarChart data={aumTrend} />
        </article>

        <article className="card panel">
          <h2>渠道占比</h2>
          <ul className="channel-list">
            {channelData.map((item) => (
              <li key={item.channel}>
                <span>{item.channel}</span>
                <strong>{item.ratio}%</strong>
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card panel">
        <h2>基金业绩概览</h2>
        <table>
          <thead>
            <tr>
              <th>基金名称</th>
              <th>今年以来</th>
              <th>近一月</th>
              <th>风险等级</th>
            </tr>
          </thead>
          <tbody>
            {fundPerformance.map((fund) => (
              <tr key={fund.name}>
                <td>{fund.name}</td>
                <td>{fund.ytd}%</td>
                <td>{fund.oneMonth}%</td>
                <td>{fund.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
