const platforms = [
  {
    name: 'CKAN',
    icon: '🗂',
    color: 'from-blue-500 to-blue-700',
    overview:
      'CKAN (Comprehensive Knowledge Archive Network) is the world\'s leading open-source data portal platform, used by national governments, NGOs, and research institutions globally. It provides a robust metadata catalog with powerful search, APIs, and plugin ecosystem.',
    rbac:
      'Role-Based Access Control with organization-level permissions. Roles include Sysadmin, Organization Admin, Editor, and Member. Access can be scoped per dataset or organization.',
    download:
      'CKAN does not natively restrict downloads — all resources are publicly downloadable by default. Download restriction requires custom extensions like ckanext-restricted or API key enforcement.',
    analytics:
      'Basic dataset view statistics. Advanced analytics requires integration with external tools like Google Analytics or the ckanext-tracking plugin.',
    visualization:
      'Built-in preview for CSV, GeoJSON, and common formats. Full charting requires the DataStore API + Recline.js or integration with Superset/Grafana.',
    advantages: [
      'Widely adopted by governments worldwide',
      'Rich plugin ecosystem (300+ extensions)',
      'Comprehensive REST API (CKAN API v3)',
      'Strong metadata and provenance tracking',
      'Excellent GeoJSON/geospatial support',
    ],
    disadvantages: [
      'Complex setup and maintenance (Python/Solr/PostgreSQL)',
      'UI feels dated compared to modern platforms',
      'Download restriction is not built-in',
      'Limited native chart/visualization capabilities',
    ],
    weather:
      'Suitable as a data catalog for distributing raw weather datasets. Works well for national meteorological departments distributing historical datasets. Weak on real-time analytics.',
    score: 4,
  },
  {
    name: 'Apache Superset',
    icon: '📊',
    color: 'from-orange-500 to-red-600',
    overview:
      'Apache Superset is a modern, open-source data exploration and visualization platform. It supports dozens of SQL-based data sources and provides a rich library of chart types, dashboards, and self-serve analytics.',
    rbac:
      'Granular RBAC with predefined roles: Admin, Alpha, Gamma, SQL Lab, Public. Row-level security (RLS) available for filtering data access by user. Dashboard and chart permissions are configurable.',
    download:
      'Superset allows CSV/JSON export of query results and chart data. Download restriction is possible through Gamma roles (read-only dashboards) but requires careful configuration.',
    analytics:
      'Excellent. Native SQL Lab for ad-hoc queries, drag-and-drop chart builder, and time-series analysis. Supports 40+ chart types including geospatial maps.',
    visualization:
      'Best-in-class for BI-style dashboards. Supports line, bar, area, scatter, heatmap, geospatial, pivot tables, and custom Echarts/Plotly visualizations.',
    advantages: [
      'Extremely powerful analytics and SQL exploration',
      'Beautiful, modern dashboard UI',
      '40+ built-in chart types',
      'Row-level security for data filtering',
      'Connects to any SQL database (PostgreSQL, MySQL, BigQuery, Snowflake)',
    ],
    disadvantages: [
      'Does not serve as a data catalog or metadata repository',
      'No native file upload/ingest pipeline',
      'Requires a SQL-compatible data warehouse backend',
      'Complex initial setup for non-technical users',
    ],
    weather:
      'Excellent for interactive weather dashboards and analytics. Ideal for meteorologists who need powerful SQL-based exploration. Not suitable as a public data repository.',
    score: 5,
  },
  {
    name: 'Grafana',
    icon: '📈',
    color: 'from-orange-400 to-amber-600',
    overview:
      'Grafana is the leading open-source observability and monitoring platform. Originally designed for time-series metrics, it has evolved into a comprehensive analytics and visualization platform with support for 100+ data sources.',
    rbac:
      'Organization and folder-level RBAC with roles: Viewer, Editor, Admin. Grafana Enterprise adds fine-grained data source permissions and team-based access control.',
    download:
      'Grafana does not provide data download capabilities natively. It is a visualization layer only. No raw data export is available to end-users unless the underlying datasource exposes it.',
    analytics:
      'Excellent for time-series analytics, alerting, and live monitoring. Features include query builders, expressions, transformations, and annotation support. Ideal for real-time streaming data.',
    visualization:
      'Best-in-class for time-series graphs, gauges, heatmaps, and geomap panels. 70+ panel types available via the plugin marketplace.',
    advantages: [
      'Best platform for time-series weather data visualization',
      'Real-time alerting and anomaly detection',
      'Connects to InfluxDB, Prometheus, PostgreSQL, MongoDB, and more',
      'No-download architecture ideal for read-only public dashboards',
      'Extensive plugin ecosystem',
    ],
    disadvantages: [
      'Not a data catalog — no metadata management',
      'Cannot upload or ingest raw data files',
      'Requires a separate backend time-series database',
      'Advanced features locked behind Grafana Enterprise',
    ],
    weather:
      'Highly suitable for real-time weather monitoring dashboards. The no-download architecture aligns perfectly with public-read-only requirements. However, it lacks data catalog and upload features.',
    score: 4,
  },
  {
    name: 'Metabase',
    icon: '🔮',
    color: 'from-indigo-500 to-purple-700',
    overview:
      'Metabase is an open-source business intelligence tool focused on simplicity and self-service analytics. Non-technical users can ask questions about data without writing SQL using the visual query builder.',
    rbac:
      'Group-based permissions with Collection and Table-level access control. Sandboxing (row-level security) available in Metabase Pro/Enterprise. Roles include Admin, normal users, and view-only groups.',
    download:
      'Metabase allows result downloads (CSV, XLSX, JSON) by default. Admins can disable downloads per question or dashboard for specific user groups in Enterprise tier.',
    analytics:
      'Strong for non-technical users via the question-and-answer UI. Supports time-series charts, pivot tables, and automated insights. SQL mode available for advanced users.',
    visualization:
      'Good for standard BI charts: line, bar, area, scatter, map, funnel, waterfall. Less flexible than Superset/Grafana but more accessible for non-developers.',
    advantages: [
      'Extremely user-friendly for non-technical users',
      'Beautiful, clean UI with automatic chart suggestions',
      'Easy self-service analytics without SQL knowledge',
      'Embedded analytics for public dashboards',
      'Strong community and documentation',
    ],
    disadvantages: [
      'Download restriction requires paid Enterprise plan',
      'Limited RBAC granularity in free tier',
      'Not designed for real-time streaming data',
      'Slower with very large datasets',
    ],
    weather:
      'Good for internal weather analytics dashboards accessible to non-technical staff. The user-friendly interface lowers the barrier for climate researchers. Download restriction is an Enterprise feature.',
    score: 3,
  },
  {
    name: 'GeoNode',
    icon: '🗺',
    color: 'from-green-500 to-teal-600',
    overview:
      'GeoNode is an open-source geospatial content management system designed for creating, sharing, and collaboratively using geospatial data and maps. It is built on Django, GeoServer, and PostgreSQL/PostGIS.',
    rbac:
      'Django-based permissions with layer, map, and document ownership. Roles include: Layer Owner, Group Member, Registered User, Anonymous. Fine-grained per-layer CRUD permissions.',
    download:
      'Supports controlled download with per-layer download permissions. Admins can allow or restrict downloads of geospatial data (shapefiles, GeoJSON, CSV) per user or group.',
    analytics:
      'Limited analytics compared to BI tools. Focuses on geospatial visualization, metadata, and layer management. Basic charts via MapStore2 integration.',
    visualization:
      'Excellent for geospatial maps, WMS/WFS layer visualization, and thematic mapping. Integrates with GeoServer for powerful server-side rendering of large geospatial datasets.',
    advantages: [
      'Best platform for geospatial weather data (rainfall maps, temperature contours)',
      'Granular download permissions per dataset',
      'Metadata standards support (ISO 19115, Dublin Core)',
      'Integrates with GIS tools (QGIS, OpenLayers)',
      'Suitable for national data infrastructures',
    ],
    disadvantages: [
      'Complex installation (GeoServer + Django + PostGIS)',
      'Limited time-series/chart capabilities',
      'Not suitable for non-geospatial tabular data',
      'Steeper learning curve for end-users',
    ],
    weather:
      'Highly suitable for distributing weather data as geospatial layers (e.g., rainfall intensity maps, temperature distribution rasters). Strong download control. Weak on time-series analytics.',
    score: 4,
  },
];

const StarRating = ({ score }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((s) => (
      <span key={s} className={s <= score ? 'text-yellow-400' : 'text-slate-600'}>★</span>
    ))}
  </div>
);

const Literature = () => {
  return (
    <div className="page-container animate-fade-in">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="badge-blue mx-auto mb-4">Literature Review</div>
        <h1 className="section-title">Open-Source Data Sharing Platforms</h1>
        <p className="section-subtitle">
          A comprehensive review of leading open-source platforms for weather data sharing, 
          analytics, and visualization — evaluating their suitability for meteorological datasets.
        </p>
      </div>

      {/* Comparison Table */}
      <div className="card mb-12 overflow-hidden p-0">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-dark-border">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Quick Comparison Matrix</h2>
        </div>
        <div className="table-wrapper rounded-none border-0">
          <table className="w-full text-sm">
            <thead className="table-header">
              <tr>
                <th className="px-4 py-3 text-left">Platform</th>
                <th className="px-4 py-3 text-center">RBAC</th>
                <th className="px-4 py-3 text-center">Download Control</th>
                <th className="px-4 py-3 text-center">Analytics</th>
                <th className="px-4 py-3 text-center">Geospatial</th>
                <th className="px-4 py-3 text-center">Weather Fit</th>
                <th className="px-4 py-3 text-center">Rating</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'CKAN', icon: '🗂', rbac: '✅ Good', download: '⚠️ Plugin only', analytics: '⚠️ Basic', geo: '✅ Good', weather: '✅ Catalog', score: 4 },
                { name: 'Apache Superset', icon: '📊', rbac: '✅ Excellent', download: '⚠️ Configurable', analytics: '✅ Excellent', geo: '✅ Good', weather: '✅ Analytics', score: 5 },
                { name: 'Grafana', icon: '📈', rbac: '✅ Good', download: '✅ No download', analytics: '✅ Excellent', geo: '✅ Good', weather: '✅ Monitoring', score: 4 },
                { name: 'Metabase', icon: '🔮', rbac: '⚠️ Limited', download: '⚠️ Enterprise', analytics: '✅ Good', geo: '⚠️ Basic', weather: '✅ Dashboards', score: 3 },
                { name: 'GeoNode', icon: '🗺', rbac: '✅ Excellent', download: '✅ Excellent', analytics: '⚠️ Basic', geo: '✅ Excellent', weather: '✅ Spatial', score: 4 },
              ].map((p) => (
                <tr key={p.name} className="table-row">
                  <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">{p.icon} {p.name}</td>
                  <td className="px-4 py-3 text-center">{p.rbac}</td>
                  <td className="px-4 py-3 text-center">{p.download}</td>
                  <td className="px-4 py-3 text-center">{p.analytics}</td>
                  <td className="px-4 py-3 text-center">{p.geo}</td>
                  <td className="px-4 py-3 text-center">{p.weather}</td>
                  <td className="px-4 py-3 text-center"><StarRating score={p.score} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Platform Reviews */}
      <div className="space-y-10">
        {platforms.map((p, idx) => (
          <div key={p.name} className="card">
            {/* Platform header */}
            <div className="flex items-start gap-5 mb-6">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-3xl flex-shrink-0 shadow-card`}>
                {p.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {idx + 1}. {p.name}
                  </h2>
                  <StarRating score={p.score} />
                </div>
                <p className="text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{p.overview}</p>
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {[
                { label: '🔐 RBAC', content: p.rbac },
                { label: '⬇️ Download Restriction', content: p.download },
                { label: '📊 Analytics', content: p.analytics },
                { label: '🎨 Visualization', content: p.visualization },
              ].map(({ label, content }) => (
                <div key={label} className="bg-slate-50 dark:bg-slate-800/40 rounded-xl p-4">
                  <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-2">{label}</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{content}</p>
                </div>
              ))}
            </div>

            {/* Pros & Cons */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-4 border border-green-200 dark:border-green-800/30">
                <h4 className="font-semibold text-green-700 dark:text-green-400 mb-3">✅ Advantages</h4>
                <ul className="space-y-1.5">
                  {p.advantages.map((a) => (
                    <li key={a} className="text-sm text-green-800 dark:text-green-300 flex items-start gap-2">
                      <span className="mt-1 flex-shrink-0">•</span> {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-4 border border-red-200 dark:border-red-800/30">
                <h4 className="font-semibold text-red-700 dark:text-red-400 mb-3">❌ Disadvantages</h4>
                <ul className="space-y-1.5">
                  {p.disadvantages.map((d) => (
                    <li key={d} className="text-sm text-red-800 dark:text-red-300 flex items-start gap-2">
                      <span className="mt-1 flex-shrink-0">•</span> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Weather suitability */}
            <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-4 border border-blue-200 dark:border-blue-800/30">
              <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">🌦 Suitability for Weather Datasets</h4>
              <p className="text-sm text-blue-800 dark:text-blue-300 leading-relaxed">{p.weather}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Conclusion */}
      <div className="card mt-12 bg-gradient-to-br from-primary-900/40 to-slate-900/40 border-primary-700/30">
        <h2 className="text-2xl font-bold text-white mb-4">📋 Conclusion</h2>
        <p className="text-slate-300 leading-relaxed mb-4">
          Each platform offers unique strengths for weather data sharing. <strong className="text-white">CKAN</strong> excels as a data 
          catalog for government meteorological data; <strong className="text-white">Apache Superset</strong> leads in analytics and 
          self-service BI; <strong className="text-white">Grafana</strong> is unmatched for real-time time-series monitoring; 
          <strong className="text-white">Metabase</strong> offers the most accessible interface for non-technical users; and 
          <strong className="text-white">GeoNode</strong> is purpose-built for geospatial weather layers.
        </p>
        <p className="text-slate-300 leading-relaxed">
          <strong className="text-white">Data Akamutu</strong> combines elements from all these platforms: open data access 
          (inspired by CKAN), interactive charts (inspired by Superset/Grafana), role-based security 
          (like GeoNode's per-layer permissions), and a clean accessible UI (like Metabase) — 
          specifically tailored for Sri Lanka's meteorological data needs.
        </p>
      </div>
    </div>
  );
};

export default Literature;
