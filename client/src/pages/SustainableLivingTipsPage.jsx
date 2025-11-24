import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import { useAuth } from '../components/auth/AuthContext';
import { toast } from 'react-toastify';

const SustainableLivingTipsPage = () => {
    const authContext = useAuth();
    const { isAuthenticated } = authContext;
    const navigate = useNavigate();

    const tips = [
        {
            category: "Transportation",
            icon: "fas fa-bicycle",
            color: "bg-green-500",
            tips: [
                "Use public transportation or carpool whenever possible",
                "Walk or bike for short distances instead of driving",
                "Consider electric or hybrid vehicles for your next car purchase",
                "Plan your trips efficiently to reduce unnecessary travel",
                "Use ride-sharing services to reduce individual car usage"
            ]
        },
        {
            category: "Energy Conservation",
            icon: "fas fa-lightbulb",
            color: "bg-yellow-500",
            tips: [
                "Switch to LED light bulbs - they use 75% less energy",
                "Unplug electronics when not in use to prevent phantom energy drain",
                "Use energy-efficient appliances with Energy Star ratings",
                "Install a programmable thermostat to optimize heating and cooling",
                "Take advantage of natural light during the day"
            ]
        },
        {
            category: "Waste Reduction",
            icon: "fas fa-recycle",
            color: "bg-blue-500",
            tips: [
                "Reduce single-use plastics by using reusable bags, bottles, and containers",
                "Compost organic waste to reduce landfill contributions",
                "Buy products with minimal packaging",
                "Repair items instead of replacing them when possible",
                "Donate or sell items you no longer need instead of throwing them away"
            ]
        },
        {
            category: "Water Conservation",
            icon: "fas fa-tint",
            color: "bg-cyan-500",
            tips: [
                "Fix leaks promptly - a dripping faucet wastes gallons of water",
                "Take shorter showers and install low-flow showerheads",
                "Collect rainwater for gardening and outdoor use",
                "Use a dishwasher instead of hand-washing when possible",
                "Water your garden in the early morning or evening to reduce evaporation"
            ]
        },
        {
            category: "Sustainable Shopping",
            icon: "fas fa-shopping-bag",
            color: "bg-purple-500",
            tips: [
                "Buy local and seasonal produce to reduce transportation emissions",
                "Choose products made from sustainable materials",
                "Support companies with strong environmental policies",
                "Buy in bulk to reduce packaging waste",
                "Consider second-hand or vintage items before buying new"
            ]
        },
        {
            category: "Home & Garden",
            icon: "fas fa-home",
            color: "bg-orange-500",
            tips: [
                "Plant native species in your garden - they require less water and maintenance",
                "Start a vegetable garden to reduce food miles",
                "Use natural cleaning products instead of harsh chemicals",
                "Improve home insulation to reduce energy consumption",
                "Install solar panels or use renewable energy sources"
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
                        Sustainable Living Tips
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Discover practical eco-friendly lifestyle tips to reduce your carbon footprint and make a positive impact on the environment.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tips.map((category, index) => (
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
                        Start Your Sustainable Journey Today!
                    </h3>
                    <p className="text-gray-600 mb-6">
                        Every small action counts. By incorporating these tips into your daily life, you're contributing to a healthier planet.
                    </p>
                    <button
                        onClick={() => navigate('/challenges-tips')}
                        className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition duration-300 transform hover:scale-105"
                    >
                        <i className="fas fa-arrow-left mr-2"></i>
                        Back to Challenges
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SustainableLivingTipsPage;

