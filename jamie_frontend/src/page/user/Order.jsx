import React, { useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';

const Order = ({ car, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    carModel: car?.model || '',
    color: 'white',
    paymentMethod: 'credit',
    testDrive: 'yes',
    tradeIn: 'no',
    financing: 'yes'
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep < 3) {
      nextStep();
      return;
    }
    
    // Final submission
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`🎉 Order submitted successfully for ${formData.carModel}!\n\nWe will contact you within 24 hours at ${formData.email} to confirm your order and schedule delivery.`);
      setIsSubmitting(false);
      onBack();
    }, 2000);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const colors = [
    { value: 'white', name: 'Pearl White', class: 'bg-white border-2 border-gray-300 shadow-inner' },
    { value: 'black', name: 'Midnight Black', class: 'bg-gray-900 border-2 border-gray-700' },
    { value: 'red', name: 'Racing Red', class: 'bg-red-600 border-2 border-red-700' },
    { value: 'blue', name: 'Deep Blue', class: 'bg-blue-600 border-2 border-blue-700' },
    { value: 'silver', name: 'Metallic Silver', class: 'bg-gray-400 border-2 border-gray-500' },
    { value: 'gray', name: 'Graphite Gray', class: 'bg-gray-600 border-2 border-gray-700' }
  ];

  const carModels = [
    "Porsche 911 Turbo S",
    "Mercedes-Benz S-Class", 
    "Tesla Model S Plaid",
    "BMW i7 xDrive60",
    "Audi RS e-tron GT",
    "Range Rover Autobiography",
    "Lamborghini Huracán EVO",
    "Lexus LC 500 Convertible",
    "Porsche Taycan Turbo"
  ];

  const steps = [
    { number: 1, title: 'Personal Info', icon: '👤' },
    { number: 2, title: 'Vehicle Details', icon: '🚗' },
    { number: 3, title: 'Review & Submit', icon: '📝' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50 to-gray-100 py-4 sm:py-8 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-4 h-4 bg-purple-200 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-20 w-6 h-6 bg-purple-300 rounded-lg animate-bounce"></div>
        <div className="absolute bottom-40 left-20 w-8 h-8 bg-purple-200 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 right-32 w-3 h-3 bg-purple-300 animate-bounce delay-500"></div>
        
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(168,85,247,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      {/* Enhanced Header */}
      <nav className="bg-white/90 backdrop-blur-xl shadow-lg py-4 sm:py-6 px-4 sm:px-6 mb-6 sm:mb-8 border-b border-purple-200 relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold transition-all duration-300 group text-sm sm:text-base hover:translate-x-1 bg-purple-50 backdrop-blur-sm px-4 py-2 rounded-xl border border-purple-200 hover:border-purple-300 shadow-md"
          >
            <span className="group-hover:-translate-x-1 transition-transform text-lg">←</span>
            Back to Collection
          </button>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900 bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent animate-gradient-x">
            JAM Vehicle Order
          </h1>
          <div className="w-20 sm:w-24"></div>
        </div>
      </nav>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Enhanced Progress Steps */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-lg p-6 sm:p-8 mb-8 border border-purple-100">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-6 sm:space-y-0">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center group">
                <div className={`flex items-center justify-center w-12 h-12 rounded-2xl border-2 font-bold transition-all duration-500 backdrop-blur-sm shadow-lg ${
                  currentStep >= step.number
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white border-transparent shadow-purple-500/30 transform scale-110'
                    : 'bg-gray-50 text-purple-400 border-purple-200 group-hover:border-purple-300 group-hover:scale-105'
                }`}>
                  {currentStep >= step.number ? step.number : step.icon}
                </div>
                <div className="ml-4">
                  <div className={`text-xs uppercase tracking-wider font-semibold ${
                    currentStep >= step.number ? 'text-purple-600' : 'text-purple-500'
                  }`}>
                    Step {step.number}
                  </div>
                  <div className={`font-semibold text-sm sm:text-base ${
                    currentStep >= step.number ? 'text-gray-900' : 'text-gray-700'
                  }`}>
                    {step.title}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className={`hidden sm:block w-16 h-1 mx-6 transition-all duration-500 rounded-full ${
                    currentStep > step.number 
                      ? 'bg-gradient-to-r from-purple-600 to-purple-700' 
                      : 'bg-purple-100 group-hover:bg-purple-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Selected Vehicle Banner */}
        {car && (
          <div className="bg-gradient-to-r from-purple-100 via-purple-50 to-purple-100 backdrop-blur-xl text-gray-900 rounded-3xl p-6 sm:p-8 mb-8 shadow-lg border border-purple-200 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]"></div>
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left">
              <div className="mb-4 sm:mb-0">
                <h3 className="text-lg sm:text-xl font-semibold mb-2 flex items-center gap-2">
                  <span className="text-2xl">🚗</span>
                  Selected Vehicle
                </h3>
                <p className="text-purple-700 text-base sm:text-lg font-medium">{car.model}</p>
              </div>
              <div className="text-center sm:text-right">
                <div className="text-2xl sm:text-3xl font-bold text-gray-900">{car.price}</div>
                <div className="text-purple-600 text-sm font-light">Starting Price</div>
              </div>
            </div>
          </div>
        )}
        
        {/* Enhanced Form Container */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-lg p-6 sm:p-8 border border-purple-100 hover:border-purple-200 transition-all duration-500">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-8 text-center bg-gradient-to-r from-purple-600 to-purple-700 bg-clip-text text-transparent">
            JAM Order Form
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 flex items-center justify-center gap-3">
                    <span className="text-2xl">👤</span>
                    Personal Information
                  </h3>
                  <p className="text-purple-600 text-sm">Tell us about yourself</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 placeholder-purple-400 hover:border-purple-300 shadow-sm"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 placeholder-purple-400 hover:border-purple-300 shadow-sm"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 placeholder-purple-400 hover:border-purple-300 shadow-sm"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                      Schedule Test Drive *
                    </label>
                    <select
                      name="testDrive"
                      value={formData.testDrive}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 hover:border-purple-300 shadow-sm"
                    >
                      <option value="yes">Yes, I'd like a test drive</option>
                      <option value="no">No, purchase only</option>
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                    Delivery Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    rows="3"
                    className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 placeholder-purple-400 hover:border-purple-300 resize-none shadow-sm"
                    placeholder="Enter your complete address for delivery"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Vehicle Details */}
            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 flex items-center justify-center gap-3">
                    <span className="text-2xl">🚗</span>
                    Vehicle Configuration
                  </h3>
                  <p className="text-purple-600 text-sm">Customize your elite vehicle</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                      Car Model *
                    </label>
                    <select
                      name="carModel"
                      value={formData.carModel}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 hover:border-purple-300 shadow-sm"
                    >
                      <option value="">Select a car model</option>
                      {carModels.map(model => (
                        <option key={model} value={model}>{model}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="group">
                    <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                      Trade-In Vehicle
                    </label>
                    <select
                      name="tradeIn"
                      value={formData.tradeIn}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 hover:border-purple-300 shadow-sm"
                    >
                      <option value="no">No trade-in</option>
                      <option value="yes">Yes, I have a trade-in</option>
                    </select>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-purple-700 mb-4 group-hover:text-purple-800 transition-colors duration-300">
                    Select Color *
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                    {colors.map(color => (
                      <label key={color.value} className="flex flex-col items-center cursor-pointer group/color">
                        <input
                          type="radio"
                          name="color"
                          value={color.value}
                          checked={formData.color === color.value}
                          onChange={handleChange}
                          className="hidden"
                        />
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full transition-all duration-300 shadow-lg ${
                          color.class
                        } ${
                          formData.color === color.value 
                            ? 'border-purple-500 ring-4 ring-purple-500/30 scale-110' 
                            : 'border-purple-200 group-hover/color:border-purple-300 group-hover/color:scale-105'
                        }`}></div>
                        <span className="mt-2 text-xs text-purple-700 text-center group-hover/color:text-purple-800 transition-colors duration-300 font-medium">
                          {color.name.split(' ')[0]}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                    Financing Options *
                  </label>
                  <select
                    name="financing"
                    value={formData.financing}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 hover:border-purple-300 shadow-sm"
                  >
                    <option value="yes">Yes, I need financing</option>
                    <option value="no">No, I'll pay cash</option>
                    <option value="lease">I'm interested in leasing</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 3: Review & Submit */}
            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="text-center mb-6">
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-2 flex items-center justify-center gap-3">
                    <span className="text-2xl">📝</span>
                    Review Your Order
                  </h3>
                  <p className="text-purple-600 text-sm">Confirm your elite vehicle details</p>
                </div>
                
                <div className="bg-purple-50 backdrop-blur-sm rounded-2xl p-6 space-y-6 border border-purple-200 shadow-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
                        <span>👤</span>
                        Personal Info
                      </h4>
                      <div className="space-y-2">
                        <p className="text-purple-600 text-sm">{formData.fullName}</p>
                        <p className="text-purple-600 text-sm">{formData.email}</p>
                        <p className="text-purple-600 text-sm">{formData.phone}</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
                        <span>🚗</span>
                        Vehicle
                      </h4>
                      <div className="space-y-2">
                        <p className="text-purple-600 text-sm">{formData.carModel}</p>
                        <p className="text-purple-600 text-sm capitalize">{formData.color} • {formData.testDrive === 'yes' ? 'Test Drive' : 'No Test Drive'}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-t border-purple-200 pt-4">
                    <h4 className="font-semibold text-purple-700 mb-3 flex items-center gap-2">
                      <span>⚙️</span>
                      Additional Options
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <p className="text-purple-600">Trade-in: <span className="text-purple-700 font-semibold">{formData.tradeIn === 'yes' ? 'Yes' : 'No'}</span></p>
                      <p className="text-purple-600">Financing: <span className="text-purple-700 font-semibold capitalize">{formData.financing}</span></p>
                      <p className="text-purple-600">Payment: <span className="text-purple-700 font-semibold capitalize">{formData.paymentMethod}</span></p>
                    </div>
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-purple-700 mb-3 group-hover:text-purple-800 transition-colors duration-300">
                    Payment Method *
                  </label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-purple-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500/40 focus:border-purple-400 transition-all duration-300 bg-white text-gray-900 hover:border-purple-300 shadow-sm"
                  >
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="cash">Cash on Delivery</option>
                  </select>
                </div>

                <div className="bg-purple-100 backdrop-blur-sm border border-purple-200 rounded-2xl p-4 sm:p-6">
                  <h4 className="font-semibold text-purple-700 mb-3 flex items-center gap-3">
                    <span className="text-xl">📞</span>
                    Next Steps
                  </h4>
                  <p className="text-purple-600 text-sm leading-relaxed">
                    After submitting, our elite concierge team will contact you within 24 hours to confirm your order details, discuss premium financing options, and schedule VIP delivery.
                  </p>
                </div>
              </div>
            )}

            {/* Enhanced Navigation Buttons */}
            <div className="flex flex-col sm:flex-row justify-between pt-6 border-t border-purple-200 gap-4">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-purple-200 text-purple-700 rounded-2xl hover:bg-purple-50 hover:text-purple-800 hover:border-purple-300 transition-all duration-300 font-semibold text-base backdrop-blur-sm hover:scale-105 shadow-sm order-2 sm:order-1"
                >
                  <span>←</span>
                  Previous
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBack}
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-purple-200 text-purple-700 rounded-2xl hover:bg-purple-50 hover:text-purple-800 hover:border-purple-300 transition-all duration-300 font-semibold text-base backdrop-blur-sm hover:scale-105 shadow-sm order-2 sm:order-1"
                >
                  <span>←</span>
                  Cancel
                </button>
              )}
              
              {currentStep < 3 ? (
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-8 py-3 rounded-2xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold text-base shadow-md shadow-purple-500/20 backdrop-blur-sm order-1 sm:order-2 mb-4 sm:mb-0 flex items-center justify-center gap-2"
                >
                  Continue
                  <span>→</span>
                </button>
              ) : (
                <div className="order-1 sm:order-2 mb-4 sm:mb-0">
                  <PrimaryButton 
                    label={isSubmitting ? "Submitting..." : "Submit Elite Order"} 
                    type="primary"
                    disabled={isSubmitting}
                    size="large"
                    className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-md shadow-purple-500/20 transform hover:scale-105 border-0"
                  />
                </div>
              )}
            </div>
          </form>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Order;