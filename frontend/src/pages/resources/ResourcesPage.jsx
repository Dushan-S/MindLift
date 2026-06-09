export default function ResourcesPage() {
  const resources = [
    {
      id: 1,
      title: 'Meditation Guide for Beginners',
      category: 'Meditation',
      duration: '10 min',
      description: 'Learn the basics of meditation and start your wellness journey.',
    },
    {
      id: 2,
      title: 'Understanding Anxiety',
      category: 'Education',
      duration: '15 min',
      description: 'A comprehensive guide to understanding and managing anxiety.',
    },
    {
      id: 3,
      title: 'Sleep Better Tonight',
      category: 'Sleep',
      duration: '8 min',
      description: 'Discover proven techniques for better sleep quality.',
    },
    {
      id: 4,
      title: 'Stress Management Techniques',
      category: 'Stress',
      duration: '12 min',
      description: 'Practical strategies to manage daily stress effectively.',
    },
  ]

  return (
    <div>
      <h1 className="text-4xl font-bold text-slate-900 mb-8">Wellness Resources</h1>

      <div className="mb-8">
        <input
          type="text"
          placeholder="Search resources..."
          className="input max-w-md"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource) => (
          <div key={resource.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-bold text-slate-900 flex-1">{resource.title}</h3>
              <span className="badge badge-primary text-xs">{resource.category}</span>
            </div>
            <p className="text-slate-600 mb-4">{resource.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">⏱️ {resource.duration}</span>
              <button className="btn btn-primary text-sm">Start</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
