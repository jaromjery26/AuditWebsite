import React, { useState } from 'react';

const App = () => {
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!websiteUrl.trim()) return;
    
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      alert(`Analysis started for: ${websiteUrl}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 sm:gap-10 md:gap-12 lg:gap-16 xl:gap-20">
          
          {/* Left Content - Simple Form */}
          <div className="w-full lg:w-1/2 max-w-xl lg:max-w-none">
            <div className="mb-3 sm:mb-4">
              <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs sm:text-sm font-medium">
                Free • No Signup Required
              </span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6">
              Free Website Analysis Tool
            </h1>
            
            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              Enter your website URL and get a detailed analysis of speed, SEO, mobile friendliness, and design issues.
            </p>

            {/* Simple Analysis Form */}
            <form onSubmit={handleAnalyze} className="space-y-4 sm:space-y-6">
              <div className="space-y-3 sm:space-y-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 sm:pl-4 flex items-center pointer-events-none">
                    <span className="text-gray-400 text-lg sm:text-xl">🌐</span>
                  </div>
                  <input
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://www.example.com"
                    className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 text-sm sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 sm:py-4 px-6 sm:px-8 rounded-lg text-sm sm:text-base transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Analyzing...' : 'Analyze My Website'}
                </button>
              </div>

              {/* Simple Features */}
              <div className="pt-3 sm:pt-4">
                <p className="text-xs sm:text-sm text-gray-500 mb-2 sm:mb-3">What we analyze:</p>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {['Performance', 'SEO', 'Mobile', 'Security'].map((feature) => (
                    <div key={feature} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                      <span className="text-xs sm:text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </form>
          </div>

          {/* Right Side - Clean Laptop Preview */}
          <div className="w-full lg:w-1/2 flex justify-center mt-8 lg:mt-0">
            <div className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl">
              {/* Clean Laptop Frame */}
              <div className="relative bg-white rounded-lg sm:rounded-xl shadow-lg sm:shadow-xl border border-gray-200">
                {/* Browser Window */}
                <div className="border-b border-gray-200 p-2 sm:p-3 md:p-4 bg-black rounded-t-lg sm:rounded-t-xl">
                  <div className="flex items-center space-x-1.5 sm:space-x-2">
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-red-400"></div>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-green-400"></div>
                    <div className="flex-1 text-center">
                      <div className="inline-block px-2 sm:px-3 md:px-4 py-0.5 sm:py-1 bg-gray-100 rounded text-xs sm:text-sm text-gray-600">
                        Audit.webzspot.com
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Analytics Dashboard */}
                <div className="p-4 sm:p-5 md:p-6">
                  {/* Score Overview */}
                  <div className="mb-6 sm:mb-8">
                    <div className="flex items-center justify-between mb-4 sm:mb-6">
                      <h3 className="font-semibold text-gray-900 text-sm sm:text-base">Website Score</h3>
                      <div className="text-2xl sm:text-3xl font-bold text-green-600">92</div>
                    </div>
                    
                    {/* Progress Bars */}
                    <div className="space-y-3 sm:space-y-4">
                      {[
                        { label: 'Performance', value: 92, color: 'bg-green-500' },
                        { label: 'SEO', value: 85, color: 'bg-blue-500' },
                        { label: 'Mobile', value: 95, color: 'bg-purple-500' },
                        { label: 'Security', value: 88, color: 'bg-orange-500' }
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="flex justify-between text-xs sm:text-sm mb-1">
                            <span className="text-gray-700">{item.label}</span>
                            <span className="text-gray-600">{item.value}/100</span>
                          </div>
                          <div className="w-full h-1.5 sm:h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${item.color} rounded-full transition-all duration-500`}
                              style={{ width: `${item.value}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Issues List */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3 sm:mb-4 text-sm sm:text-base">Issues Found</h4>
                    <div className="space-y-2 sm:space-y-3">
                      {[
                        { issue: 'Large images slowing page load', priority: 'High' },
                        { issue: 'Missing meta description', priority: 'Medium' },
                        { issue: 'Small tap targets on mobile', priority: 'Low' }
                      ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-2 sm:p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center min-w-0 flex-1">
                            <div className={`w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full mr-2 sm:mr-3 flex-shrink-0 ${
                              item.priority === 'High' ? 'bg-red-500' :
                              item.priority === 'Medium' ? 'bg-yellow-500' : 'bg-blue-500'
                            }`}></div>
                            <span className="text-xs sm:text-sm text-gray-700 truncate">{item.issue}</span>
                          </div>
                          <span className="text-xs font-medium px-1.5 sm:px-2 py-0.5 sm:py-1 rounded bg-gray-200 text-gray-700 ml-2 flex-shrink-0">
                            {item.priority}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

    
    </div>
  );
};

export default App;