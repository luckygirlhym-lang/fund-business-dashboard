(function () {
  const root = document.getElementById('root');

  const kpiData = [
    { label: '资产管理规模（AUM）', value: '¥ 128.6 亿', delta: '+2.8%' },
    { label: '当日申购金额', value: '¥ 3.42 亿', delta: '+8.1%' },
    { label: '当日赎回金额', value: '¥ 2.09 亿', delta: '-1.9%' },
    { label: '在售基金数量', value: '86', delta: '+4' }
  ];

  const fundPerformance = [
    { name: '稳健增长A', ytd: 8.3, oneMonth: 1.4, risk: '中' },
    { name: '价值精选B', ytd: 6.7, oneMonth: 0.8, risk: '中低' },
    { name: '科技先锋C', ytd: 13.2, oneMonth: 2.9, risk: '高' },
    { name: '红利优选D', ytd: 5.4, oneMonth: 0.6, risk: '中低' },
    { name: '消费升级E', ytd: 9.1, oneMonth: 1.7, risk: '中高' }
  ];

  const channelData = [
    { channel: '银行代销', ratio: 45 },
    { channel: '互联网平台', ratio: 30 },
    { channel: '直销APP', ratio: 17 },
    { channel: '机构渠道', ratio: 8 }
  ];

  const aumTrend = [
    { month: '11月', value: 112.4 },
    { month: '12月', value: 114.8 },
    { month: '1月', value: 116.3 },
    { month: '2月', value: 121.1 },
    { month: '3月', value: 124.9 },
    { month: '4月', value: 128.6 }
  ];

  function renderKpis() {
    return kpiData
      .map((item) => {
        const cls = item.delta.startsWith('+') ? 'up' : 'down';
        return `
          <div class="card kpi-card">
            <p class="kpi-label">${item.label}</p>
            <p class="kpi-value">${item.value}</p>
            <p class="kpi-delta ${cls}">${item.delta}</p>
          </div>
        `;
      })
      .join('');
  }

  function renderBars() {
    const maxValue = Math.max.apply(
      null,
      aumTrend.map((item) => item.value)
    );

    return aumTrend
      .map((item) => {
        const width = ((item.value / maxValue) * 100).toFixed(2);
        return `
          <div class="bar-row">
            <span class="bar-label">${item.month}</span>
            <div class="bar-track"><div class="bar-fill" style="width: ${width}%"></div></div>
            <span class="bar-value">${item.value.toFixed(1)}亿</span>
          </div>
        `;
      })
      .join('');
  }

  function renderChannels() {
    return channelData
      .map(
        (item) => `
          <li>
            <span>${item.channel}</span>
            <strong>${item.ratio}%</strong>
          </li>
        `
      )
      .join('');
  }

  function renderFunds() {
    return fundPerformance
      .map(
        (fund) => `
          <tr>
            <td>${fund.name}</td>
            <td>${fund.ytd}%</td>
            <td>${fund.oneMonth}%</td>
            <td>${fund.risk}</td>
          </tr>
        `
      )
      .join('');
  }

  root.innerHTML = `
    <div class="dashboard">
      <header>
        <h1>基金业务仪表盘</h1>
        <p>数据时间：2026-04-28（演示假数据）</p>
      </header>

      <section class="kpi-grid">
        ${renderKpis()}
      </section>

      <section class="panel-grid">
        <article class="card panel">
          <h2>AUM 月度趋势</h2>
          <div class="chart-wrap">${renderBars()}</div>
        </article>

        <article class="card panel">
          <h2>渠道占比</h2>
          <ul class="channel-list">${renderChannels()}</ul>
        </article>
      </section>

      <section class="card panel">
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
          <tbody>${renderFunds()}</tbody>
        </table>
      </section>
    </div>
  `;
})();
