"use client"
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const RentalLandingPage = () => {
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const [currentUserType, setCurrentUserType] = useState('');
  const [isAnimated, setIsAnimated] = useState(false);
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    remember: false
  });

  useEffect(() => {
    setIsAnimated(true);
    const handleScroll = () => {
      const cards = document.querySelectorAll('.animate-on-scroll');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          card.classList.add('opacity-100', 'translate-y-0');
          card.classList.remove('opacity-0', 'translate-y-4');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showLoginModal = (userType) => {
    setCurrentUserType(userType);
    setShowModal(true);
  };

  const hideLoginModal = () => {
    setShowModal(false);
    setCurrentUserType('');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const userConfig = {
    tenant: {
      icon: '🏠',
      title: 'Tenant Login',
      subtitle: 'Access your tenant dashboard',
      gradient: 'from-[#CFFFE2] to-[#A2D5C6]',
      hoverGradient: 'hover:from-[#CFFFE2] hover:to-[#A2D5C6]',
      shadowColor: 'hover:shadow-[#CFFFE2]/25',
      route: '/tenant'
    },
    agent: {
      icon: '🤝',
      title: 'Agent Login',
      subtitle: 'Manage your client portfolio',
      gradient: 'from-[#A2D5C6] to-[#CFFFE2]',
      hoverGradient: 'hover:from-[#A2D5C6] hover:to-[#CFFFE2]',
      shadowColor: 'hover:shadow-[#A2D5C6]/25',
      route: '/agent'
    },
    landlord: {
      icon: '👑',
      title: 'Landlord Login',
      subtitle: 'Control your property empire',
      gradient: 'from-[#F6F6F6] to-[#A2D5C6]',
      hoverGradient: 'hover:from-[#F6F6F6] hover:to-[#A2D5C6]',
      shadowColor: 'hover:shadow-[#F6F6F6]/25',
      route: '/landlord'
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      router.push(userConfig[currentUserType].route);
    }, 1000);
  };

  return (
    <div className="bg-[#F6F6F6] text-[#1a1a1a] overflow-x-hidden min-h-screen">
      <div className="fixed inset-0 bg-gradient-to-br from-[#CFFFE2] via-[#A2D5C6] to-[#CFFFE2] opacity-10"></div>
      <div className="fixed inset-0 bg-white bg-opacity-60"></div>

      <nav className="relative z-50 px-6 py-4 bg-white bg-opacity-80 backdrop-blur-lg border-b border-[#A2D5C6]">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-[#CFFFE2] to-[#A2D5C6] rounded-lg flex items-center justify-center animate-bounce">
              <span className="text-xl font-bold text-black">R</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#CFFFE2] to-[#A2D5C6] bg-clip-text text-transparent">
              RentKeja
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="hover:text-[#A2D5C6] transition-colors duration-300">Features</a>
            <a href="#pricing" className="hover:text-[#A2D5C6] transition-colors duration-300">Pricing</a>
            <a href="#contact" className="hover:text-[#A2D5C6] transition-colors duration-300">Contact</a>
          </div>
        </div>
      </nav>

      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 transition-all duration-1000 ${
            isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <span className="bg-gradient-to-r from-[#CFFFE2] via-[#A2D5C6] to-[#F6F6F6] bg-clip-text text-transparent">
              Smart Rental
            </span>
            <br />
            <span className="text-[#1a1a1a]">Management</span>
          </h1>
          <p className={`text-xl md:text-2xl text-[#4a4a4a] mb-12 max-w-3xl mx-auto transition-all duration-1000 delay-300 ${
            isAnimated ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            Streamline your rental business with our comprehensive platform designed for landlords, agents, and tenants
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {Object.keys(userConfig).map((key, index) => {
              const config = userConfig[key];
              return (
                <div
                  key={key}
                  className={`group bg-gradient-to-br ${config.gradient} p-8 rounded-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer shadow-2xl ${config.shadowColor} animate-on-scroll opacity-0 translate-y-4 ${
                    isAnimated ? `transition-all duration-700 delay-${500 + index * 200}` : ''
                  }`}
                  onClick={() => showLoginModal(key)}
                >
                  <div className="text-6xl mb-4 group-hover:animate-bounce transition-transform duration-300">{config.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 text-black">{config.title.split(' ')[0]} Portal</h3>
                  <p className="text-gray-700 mb-4">{config.subtitle}</p>
                  <div className="bg-black text-white bg-opacity-20 rounded-lg p-3 text-sm hover:bg-opacity-30 transition-all duration-300">
                    Click to Login
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      {showModal && currentUserType && (
        <div className="fixed inset-0 bg-opacity-30 backdrop-blur-sm z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full border border-[#CFFFE2] transform transition-all duration-300 scale-100 shadow-xl relative">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{userConfig[currentUserType].icon}</div>
              <h2 className="text-3xl font-bold mb-2 text-black">{userConfig[currentUserType].title}</h2>
              <p className="text-[#4a4a4a]">{userConfig[currentUserType].subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#333] mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={loginData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-[#A2D5C6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CFFFE2] text-[#1a1a1a] placeholder-[#A2D5C6]" 
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#333] mb-2">Password</label>
                <input 
                  type="password" 
                  name="password"
                  value={loginData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-[#A2D5C6] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#CFFFE2] text-[#1a1a1a] placeholder-[#A2D5C6]" 
                  placeholder="Enter your password"
                  required
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    name="remember"
                    checked={loginData.remember}
                    onChange={handleInputChange}
                    className="rounded border-[#A2D5C6] text-[#CFFFE2] focus:ring-[#CFFFE2]" 
                  />
                  <span className="ml-2 text-sm text-[#4a4a4a]">Remember me</span>
                </div>
                <button className="text-sm text-[#A2D5C6] hover:text-[#333]">Forgot password?</button>
              </div>
              <button 
                type="submit"
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 bg-gradient-to-r ${userConfig[currentUserType].gradient} ${userConfig[currentUserType].hoverGradient} text-black`}
              >
                Sign In
              </button>
              <div className="text-center">
                <span className="text-[#4a4a4a]">Need an account? </span>
                <button className="text-[#A2D5C6] hover:text-[#333]">Sign up</button>
              </div>
            </form>

            <button 
              onClick={hideLoginModal} 
              className="absolute top-4 right-4 text-[#A2D5C6] hover:text-[#333] text-2xl transition-colors duration-200"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <footer className="relative z-10 bg-white bg-opacity-70 backdrop-blur-lg border-t border-[#A2D5C6] py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-r from-[#CFFFE2] to-[#A2D5C6] rounded-lg flex items-center justify-center">
              <span className="text-lg font-bold text-black">R</span>
            </div>
            <span className="text-xl font-bold text-black">RentKeja</span>
          </div>
          <p className="text-[#4a4a4a] mb-6">Revolutionizing rental management, one property at a time.</p>
          <div className="flex justify-center space-x-6 text-sm text-[#4a4a4a]">
            <a href="#" className="hover:text-[#A2D5C6] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#A2D5C6] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#A2D5C6] transition-colors">Support</a>
          </div>
          <p className="text-[#4a4a4a] text-sm mt-6">&copy; 2025 RentKeja. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default RentalLandingPage;
