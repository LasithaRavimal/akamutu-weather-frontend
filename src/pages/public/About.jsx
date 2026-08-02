const About = () => {
  return (
    <div className="page-container animate-fade-in">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="section-title">About Data Akamutu</h1>
        <p className="section-subtitle">Sri Lanka's open weather data platform for research, analytics, and public insight</p>
      </div>

      {/* Mission */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
        {[
          {
            icon: '🎯', title: 'Our Mission',
            desc: 'To democratize access to Sri Lanka\'s meteorological data by providing an open, reliable, and easy-to-use weather data platform for researchers, policymakers, and citizens.',
          },
          {
            icon: '👁', title: 'Our Vision',
            desc: 'Become the definitive open data repository for Sri Lankan climate data, enabling evidence-based decision-making for agriculture, disaster management, and urban planning.',
          },
          {
            icon: '⚡', title: 'Our Values',
            desc: 'Openness, accuracy, transparency, and community. We believe that data is most powerful when freely accessible and well-documented.',
          },
        ].map(({ icon, title, desc }) => (
          <div key={title} className="card text-center">
            <div className="text-5xl mb-4">{icon}</div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{title}</h3>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm">{desc}</p>
          </div>
        ))}
      </div>

      {/* Technology Stack */}
      <div className="card mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Technology Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'React 19', icon: '⚛', category: 'Frontend', color: 'blue' },
            { name: 'Vite', icon: '⚡', category: 'Build Tool', color: 'purple' },
            { name: 'Tailwind CSS', icon: '🎨', category: 'Styling', color: 'cyan' },
            { name: 'Recharts', icon: '📊', category: 'Charts', color: 'green' },
            { name: 'Node.js', icon: '🟢', category: 'Backend', color: 'green' },
            { name: 'Express.js', icon: '🚀', category: 'API Framework', color: 'blue' },
            { name: 'MongoDB Atlas', icon: '🍃', category: 'Database', color: 'green' },
            { name: 'JWT + bcrypt', icon: '🔒', category: 'Security', color: 'orange' },
          ].map(({ name, icon, category }) => (
            <div key={name} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{icon}</div>
              <p className="font-semibold text-slate-900 dark:text-white text-sm">{name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{category}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="card mb-12">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            ['🔐', 'JWT Authentication', 'Secure login with role-based access (Admin/Public)'],
            ['📤', 'JSON File Upload', 'Admin can upload weather datasets in JSON format'],
            ['🔄', 'Dataset Replication', 'Replicate data from one city to 9+ Sri Lankan locations'],
            ['📊', 'Interactive Charts', '5 chart types: line, bar, area, composed, and radar'],
            ['🔍', 'Advanced Search', 'Filter by location, district, province, date, and ranges'],
            ['🌙', 'Dark Mode', 'Full dark mode support with system preference detection'],
            ['📱', 'Responsive Design', 'Mobile-first design that works on all screen sizes'],
            ['🔒', 'Data Protection', 'Public users cannot download raw JSON files'],
          ].map(([icon, title, desc]) => (
            <div key={title} className="flex gap-4 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl">
              <div className="text-2xl">{icon}</div>
              <div>
                <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Coverage */}
      <div className="card">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Data Coverage</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            ['Colombo', 'Western Province'],
            ['Kandy', 'Central Province'],
            ['Galle', 'Southern Province'],
            ['Jaffna', 'Northern Province'],
            ['Matara', 'Southern Province'],
            ['Kurunegala', 'North Western Province'],
            ['Anuradhapura', 'North Central Province'],
            ['Badulla', 'Uva Province'],
            ['Ratnapura', 'Sabaragamuwa Province'],
            ['Polonnaruwa', 'North Central Province'],
          ].map(([city, province]) => (
            <div key={city} className="text-center p-3 bg-primary-50 dark:bg-primary-900/10 rounded-xl border border-primary-200 dark:border-primary-800/30">
              <p className="font-bold text-slate-900 dark:text-white text-sm">📍 {city}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{province}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
