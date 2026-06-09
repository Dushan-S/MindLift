export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { title: 'Total Sessions', value: '24', color: 'primary' },
          { title: 'This Week', value: '4', color: 'success' },
          { title: 'Streak Days', value: '12', color: 'secondary' },
          { title: 'Recovery Score', value: '87%', color: 'warning' },
        ].map((stat, idx) => (
          <div key={idx} className="card">
            <p className="text-sm text-slate-600 mb-2">{stat.title}</p>
            <p className={`text-3xl font-bold text-${stat.color}-600`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {['Completed morning meditation', 'Updated recovery goals', 'Attended support session'].map(
              (activity, idx) => (
                <div key={idx} className="flex items-center gap-3 pb-4 border-b border-slate-200 last:border-0">
                  <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  <p className="text-slate-700">{activity}</p>
                </div>
              )
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Upcoming Events</h2>
          <div className="space-y-4">
            {['Group therapy - Tomorrow 2:00 PM', 'Weekly check-in - Thursday 10:00 AM', 'Wellness workshop - Saturday 3:00 PM'].map(
              (event, idx) => (
                <div key={idx} className="flex items-center gap-3 pb-4 border-b border-slate-200 last:border-0">
                  <div className="text-lg">📅</div>
                  <p className="text-slate-700">{event}</p>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
