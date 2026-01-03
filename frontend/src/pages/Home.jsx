import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import heroImage from '../assets/home_page.avif';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="hero-professional py-20 md:py-32">
        <div className="hero-content-professional flex flex-col md:flex-row gap-12 items-center justify-center">
          <div className="hidden md:block w-2/5 lg:w-1/3">
            <img
              src={heroImage}
              alt="Learning LMS Hero"
              className="rounded-2xl shadow-2xl object-cover w-full h-auto"
              style={{ maxHeight: '400px' }}
            />
          </div>
          <div className="container-professional flex-1">
            <div className="max-w-4xl mx-auto text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                </svg>
                Welcome to the Future of Learning
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
                Master New Skills with
                <span className="block mt-2">Expert-Led Courses</span>
              </h1>

              {/* Subheading */}
              <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
                Join thousands of learners advancing their careers with our comprehensive online learning platform. Learn at your own pace, track your progress, and achieve your goals.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                {user ? (
                  <Link to="/courses" className="btn btn-lg bg-white text-indigo-600 hover:bg-gray-50 px-8 shadow-xl">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    Browse Courses
                  </Link>
                ) : (
                  <div className="flex flex-col gap-4 w-full items-center">
                    <Link to="/login" className="btn btn-lg bg-indigo-600 text-white hover:bg-indigo-700 w-60 shadow-2xl">
                      Admin / Instructor / Student Sign In
                    </Link>
                    <Link to="/register" className="btn btn-lg bg-white text-indigo-600 hover:bg-gray-50 w-60 shadow-2xl">
                      Create an Account (Student/Instructor)
                    </Link>
                    <div className="text-sm text-white/80 mt-2">
                      <b>Admin?</b> Use your special login credentials. <br/>
                      <b>New here?</b> Register as Student or Instructor!
                    </div>
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">10K+</div>
                  <div className="text-white/80 font-medium">Active Students</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">500+</div>
                  <div className="text-white/80 font-medium">Online Courses</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">50+</div>
                  <div className="text-white/80 font-medium">Expert Instructors</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="section bg-white relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-indigo-50 blur-3xl opacity-50"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-purple-50 blur-3xl opacity-50"></div>
        </div>

        <div className="container-professional relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto font-light">
              Experience a modern way to learn and grow your skills
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="feature-card-professional group hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Expert-Led Instruction</h3>
              <p className="text-gray-600 leading-relaxed">
                Gain insights from industry professionals who bring real-world experience directly to your screen.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="feature-card-professional group hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Progress Tracking</h3>
              <p className="text-gray-600 leading-relaxed">
                Stay motivated with detailed analytics that visualize your learning journey and milestones.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="feature-card-professional group hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                <svg className="w-8 h-8 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Interactive Learning</h3>
              <p className="text-gray-600 leading-relaxed">
                Engage with dynamic content and practical exercises designed to reinforce your knowledge.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="section bg-gradient-to-r from-indigo-600 to-purple-600">
          <div className="container-professional text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Join thousands of students transforming their careers with our platform
            </p>
            <Link to="/register" className="btn btn-lg bg-white text-indigo-600 hover:bg-gray-50 px-10 shadow-xl">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Create Free Account
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
