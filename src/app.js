(function () {
  const h = React.createElement;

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

  function KpiCard(item) {
    const isPositive = item.delta.startsWith('+');
    return h(
      'div',
      { className: 'card kpi-card', key: item.label },
      h('p', { className: 'kpi-label' }, item.label),
      h('p', { className: 'kpi-value' }, item.value),
      h('p', { className: `kpi-delta ${isPositive ? 'up' : 'down'}` }, item.delta)
    );
  }

  function BarChart(data) {
    const maxValue = Math.max.apply(
      null,
      data.map(function (item) {
        return item.value;
      })
    );

    return h(
      'div',
      { className: 'chart-wrap' },
      data.map(function (item) {
        const width = (item.value / maxValue) * 100;
        return h(
          'div',
          { key: item.month, className: 'bar-row' },
          h('span', { className: 'bar-label' }, item.month),
          h(
            'div',
            { className: 'bar-track' },
            h('div', { className: 'bar-fill', style: { width: width + '%' } })
          ),
          h('span', { className: 'bar-value' }, item.value.toFixed(1) + '亿')
        );
      })
    );
  }

  function App() {
    return h(
      'div',
      { className: 'dashboard' },
      h(
        'header',
        null,
        h('h1', null, '基金业务仪表盘'),
        h('p', null, '数据时间：2026-04-28（演示假数据）')
      ),
      h(
        'section',
        { className: 'kpi-grid' },
        kpiData.map(function (item) {
          return KpiCard(item);
        })
      ),
      h(
        'section',
        { className: 'panel-grid' },
        h(
          'article',
          { className: 'card panel' },
          h('h2', null, 'AUM 月度趋势'),
          BarChart(aumTrend)
        ),
        h(
          'article',
          { className: 'card panel' },
          h('h2', null, '渠道占比'),
          h(
            'ul',
            { className: 'channel-list' },
            channelData.map(function (item) {
              return h(
                'li',
                { key: item.channel },
                h('span', null, item.channel),
                h('strong', null, item.ratio + '%')
              );
            })
          )
        )
      ),
      h(
        'section',
        { className: 'card panel' },
        h('h2', null, '基金业绩概览'),
        h(
          'table',
          null,
          h(
            'thead',
            null,
            h(
              'tr',
              null,
              h('th', null, '基金名称'),
              h('th', null, '今年以来'),
              h('th', null, '近一月'),
              h('th', null, '风险等级')
            )
          ),
          h(
            'tbody',
            null,
            fundPerformance.map(function (fund) {
              return h(
                'tr',
                { key: fund.name },
                h('td', null, fund.name),
                h('td', null, fund.ytd + '%'),
                h('td', null, fund.oneMonth + '%'),
                h('td', null, fund.risk)
              );
            })
          )
        )
      )
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(h(App));
})();
