import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import { useAuth } from '../components/auth/AuthContext';
import { toast } from 'react-toastify';

const GreenLivingTipsPage = () => {
    const authContext = useAuth();
    const { isAuthenticated } = authContext;
    const navigate = useNavigate();

    const greenTips = [
        {
            category: "Energy Efficiency",
            icon: "fas fa-bolt",
            color: "bg-yellow-500",
            tips: [
                "Switch to LED bulbs - they last 25 times longer and use 75% less energy",
                "Unplug devices when not in use to eliminate phantom energy consumption",
                "Use smart power strips to automatically cut power to devices",
                "Install a programmable thermostat to optimize heating and cooling",
                "Seal windows and doors to prevent energy leaks",
                "Use natural light during the day to reduce electricity usage"
            ]
        },
        {
            category: "Water Conservation",
            icon: "fas fa-tint",
            color: "bg-blue-500",
            tips: [
                "Fix leaks immediately - a single drip can waste 3,000 gallons per year",
                "Install low-flow showerheads and faucet aerators",
                "Take shorter showers - aim for 5 minutes or less",
                "Collect rainwater for gardening and outdoor cleaning",
                "Use a broom instead of a hose to clean driveways",
                "Water plants in the early morning to reduce evaporation"
            ]
        },
        {
            category: "Waste Reduction",
            icon: "fas fa-recycle",
            color: "bg-green-500",
            tips: [
                "Follow the 3 R's: Reduce, Reuse, Recycle",
                "Compost organic waste to create nutrient-rich soil",
                "Avoid single-use plastics - use reusable bags and containers",
                "Buy products with minimal or recyclable packaging",
                "Donate items instead of throwing them away",
                "Repair items before replacing them"
            ]
        },
        {
            category: "Sustainable Shopping",
            icon: "fas fa-shopping-cart",
            color: "bg-purple-500",
            tips: [
                "Buy local and seasonal produce to reduce transportation emissions",
                "Choose products made from sustainable or recycled materials",
                "Support companies with strong environmental policies",
                "Buy in bulk to reduce packaging waste",
                "Consider second-hand or vintage items",
                "Bring your own bags when shopping"
            ]
        },
        {
            category: "Home & Garden",
            icon: "fas fa-home",
            color: "bg-orange-500",
            tips: [
                "Plant native species that require less water and maintenance",
                "Start a vegetable garden to reduce food miles",
                "Use natural cleaning products instead of harsh chemicals",
                "Improve home insulation to reduce energy consumption",
                "Use energy-efficient appliances with Energy Star ratings",
                "Consider solar panels or renewable energy sources"
            ]
        },
        {
            category: "Transportation",
            icon: "fas fa-bicycle",
            color: "bg-cyan-500",
            tips: [
                "Walk or bike for short distances",
                "Use public transportation when available",
                "Carpool or use ride-sharing services",
                "Plan trips efficiently to reduce unnecessary travel",
                "Consider electric or hybrid vehicles",
                "Maintain your vehicle properly for better fuel efficiency"
            ]
        }
    ];

    const handleIntruderAlert = (message) => {
        toast.error(message, {
            position: 'top-center',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
        });
    };

    if (!isAuthenticated) {
        handleIntruderAlert('User not logged in. Log in first');
        navigate('/login');
        return null;
    }

    return (
        <div className="bg-gray-50 min-h-screen">
            <Header hasBackgroundImage={false} isAuthenticated={isAuthenticated} />
            
            <div className="container mx-auto px-4 py-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        <i className="fas fa-leaf text-green-500 mr-3"></i>
                        Green Living Tips
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Discover practical tips and advice to incorporate sustainable habits into your lifestyle and reduce your environmental impact.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {greenTips.map((category, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className={`${category.color} text-white p-4`}>
                                <div className="flex items-center">
                                    <i className={`${category.icon} text-3xl mr-3`}></i>
                                    <h2 className="text-2xl font-bold">{category.category}</h2>
                                </div>
                            </div>
                            <div className="p-6">
                                <ul className="space-y-3">
                                    {category.tips.map((tip, tipIndex) => (
                                        <li key={tipIndex} className="flex items-start">
                                            <i className="fas fa-check-circle text-green-500 mr-2 mt-1 flex-shrink-0"></i>
                                            <span className="text-gray-700">{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 bg-green-50 rounded-lg p-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                        Start Your Green Living Journey Today!
                    </h3>
                    <p className="text-gray-600 mb-6">
                        Every small action counts. By incorporating these tips into your daily life, you're contributing to a healthier planet for future generations.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={() => navigate('/carbon-footprint')}
                            className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition duration-300 transform hover:scale-105"
                        >
                            <i className="fas fa-calculator mr-2"></i>
                            Calculate Carbon Footprint
                        </button>
                        <button
                            onClick={() => navigate('/')}
                            className="bg-gray-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-700 transition duration-300 transform hover:scale-105"
                        >
                            <i className="fas fa-home mr-2"></i>
                            Back to Home
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GreenLivingTipsPage;

