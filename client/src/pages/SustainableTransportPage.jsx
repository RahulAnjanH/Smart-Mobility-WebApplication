import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import { useAuth } from '../components/auth/AuthContext';
import { toast } from 'react-toastify';

const SustainableTransportPage = () => {
    const authContext = useAuth();
    const { isAuthenticated } = authContext;
    const navigate = useNavigate();

    const transportOptions = [
        {
            name: "Walking",
            icon: "fas fa-walking",
            color: "bg-green-500",
            emissions: "0 g CO₂/km",
            benefits: [
                "Zero emissions",
                "Improves physical health",
                "Free and accessible",
                "No parking needed"
            ],
            bestFor: "Short distances (under 2 km)"
        },
        {
            name: "Cycling",
            icon: "fas fa-bicycle",
            color: "bg-blue-500",
            emissions: "0 g CO₂/km",
            benefits: [
                "Zero emissions",
                "Great cardiovascular exercise",
                "Faster than walking for longer distances",
                "Low maintenance costs"
            ],
            bestFor: "Distances up to 10 km"
        },
        {
            name: "Public Transportation",
            icon: "fas fa-bus",
            color: "bg-purple-500",
            emissions: "~50-100 g CO₂/km per person",
            benefits: [
                "Shared emissions across many passengers",
                "Reduces traffic congestion",
                "Cost-effective",
                "Reduces need for parking spaces"
            ],
            bestFor: "Urban commuting and longer distances"
        },
        {
            name: "Electric Vehicles",
            icon: "fas fa-charging-station",
            color: "bg-yellow-500",
            emissions: "~50-100 g CO₂/km (depending on electricity source)",
            benefits: [
                "Lower emissions than gasoline vehicles",
                "Reduced air pollution",
                "Lower operating costs",
                "Quieter operation"
            ],
            bestFor: "Longer distances where walking/cycling isn't feasible"
        },
        {
            name: "Carpooling",
            icon: "fas fa-users",
            color: "bg-orange-500",
            emissions: "~100-150 g CO₂/km per person",
            benefits: [
                "Reduces individual vehicle usage",
                "Splits fuel costs",
                "Reduces traffic congestion",
                "Social and networking benefits"
            ],
            bestFor: "Commuting with colleagues or neighbors"
        },
        {
            name: "Hybrid Vehicles",
            icon: "fas fa-car",
            color: "bg-cyan-500",
            emissions: "~80-120 g CO₂/km",
            benefits: [
                "Better fuel efficiency than conventional cars",
                "Lower emissions",
                "No need for charging infrastructure",
                "Suitable for all distances"
            ],
            bestFor: "When electric vehicles aren't available"
        }
    ];

    const tips = [
        "Plan your trips efficiently to combine multiple errands",
        "Consider the distance - choose the most appropriate transport method",
        "Use public transportation for daily commutes",
        "Walk or cycle for short distances",
        "Maintain your vehicle properly for optimal fuel efficiency",
        "Consider telecommuting when possible to reduce travel"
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
                        <i className="fas fa-bicycle text-green-500 mr-3"></i>
                        Sustainable Transport
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Choose eco-friendly transport options to reduce your carbon footprint and contribute to a cleaner environment.
                    </p>
                </div>

                {/* Transport Options Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {transportOptions.map((option, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className={`${option.color} text-white p-4`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <i className={`${option.icon} text-3xl mr-3`}></i>
                                        <h2 className="text-2xl font-bold">{option.name}</h2>
                                    </div>
                                </div>
                                <div className="mt-2">
                                    <span className="text-sm bg-white bg-opacity-20 px-2 py-1 rounded">
                                        {option.emissions}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="mb-4">
                                    <h3 className="font-semibold text-gray-800 mb-2">
                                        <i className="fas fa-star text-yellow-500 mr-2"></i>
                                        Benefits:
                                    </h3>
                                    <ul className="space-y-1">
                                        {option.benefits.map((benefit, benefitIndex) => (
                                            <li key={benefitIndex} className="flex items-start text-sm text-gray-600">
                                                <i className="fas fa-check text-green-500 mr-2 mt-1 flex-shrink-0"></i>
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-gray-50 rounded p-3">
                                    <p className="text-sm text-gray-700">
                                        <i className="fas fa-info-circle text-blue-500 mr-2"></i>
                                        <strong>Best for:</strong> {option.bestFor}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tips Section */}
                <div className="bg-green-50 rounded-lg p-6 mb-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
                        Sustainable Transport Tips
                    </h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {tips.map((tip, index) => (
                            <li key={index} className="flex items-start text-gray-700">
                                <i className="fas fa-check-circle text-green-500 mr-2 mt-1 flex-shrink-0"></i>
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => navigate('/emissions-tracking')}
                        className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105"
                    >
                        <i className="fas fa-chart-line mr-2"></i>
                        Track Emissions
                    </button>
                    <button
                        onClick={() => navigate('/carbon-footprint')}
                        className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition duration-300 transform hover:scale-105"
                    >
                        <i className="fas fa-calculator mr-2"></i>
                        Calculate Carbon Footprint
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SustainableTransportPage;

