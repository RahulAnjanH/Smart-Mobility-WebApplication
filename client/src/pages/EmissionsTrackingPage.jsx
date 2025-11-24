import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import { useAuth } from '../components/auth/AuthContext';
import { toast } from 'react-toastify';

const EmissionsTrackingPage = () => {
    const authContext = useAuth();
    const { isAuthenticated } = authContext;
    const navigate = useNavigate();
    const [emissions, setEmissions] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [formData, setFormData] = useState({
        category: '',
        description: '',
        amount: '',
        unit: 'kg',
        date: new Date().toISOString().split('T')[0]
    });

    // Load emissions from localStorage on mount
    useEffect(() => {
        const savedEmissions = localStorage.getItem('emissionsData');
        if (savedEmissions) {
            setEmissions(JSON.parse(savedEmissions));
        }
    }, []);

    // Calculate total emissions
    const totalEmissions = emissions.reduce((sum, entry) => {
        const amount = parseFloat(entry.amount) || 0;
        // Convert to kg CO₂ if needed
        let kgCO2 = amount;
        if (entry.unit === 'g') kgCO2 = amount / 1000;
        if (entry.unit === 'tons') kgCO2 = amount * 1000;
        return sum + kgCO2;
    }, 0);

    // Calculate emissions by category
    const getCategoryEmissions = (categoryName) => {
        return emissions
            .filter(entry => entry.category === categoryName)
            .reduce((sum, entry) => {
                const amount = parseFloat(entry.amount) || 0;
                let kgCO2 = amount;
                if (entry.unit === 'g') kgCO2 = amount / 1000;
                if (entry.unit === 'tons') kgCO2 = amount * 1000;
                return sum + kgCO2;
            }, 0);
    };

    // Sample emission tracking data structure
    const emissionCategories = [
        {
            name: "Transportation",
            icon: "fas fa-car",
            color: "bg-blue-500",
            description: "Track your vehicle emissions and travel"
        },
        {
            name: "Energy Usage",
            icon: "fas fa-bolt",
            color: "bg-yellow-500",
            description: "Monitor your home energy consumption"
        },
        {
            name: "Food & Diet",
            icon: "fas fa-utensils",
            color: "bg-green-500",
            description: "Track emissions from food production"
        },
        {
            name: "Waste",
            icon: "fas fa-trash",
            color: "bg-red-500",
            description: "Monitor waste-related emissions"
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

    const handleOpenModal = (category) => {
        setSelectedCategory(category);
        setFormData({
            category: category,
            description: '',
            amount: '',
            unit: 'kg',
            date: new Date().toISOString().split('T')[0]
        });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setFormData({
            category: '',
            description: '',
            amount: '',
            unit: 'kg',
            date: new Date().toISOString().split('T')[0]
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.category || !formData.amount || !formData.description) {
            toast.error('Please fill in all required fields', {
                position: 'top-center',
                autoClose: 3000,
            });
            return;
        }

        const newEntry = {
            id: Date.now().toString(),
            ...formData,
            amount: parseFloat(formData.amount),
            createdAt: new Date().toISOString()
        };

        const updatedEmissions = [...emissions, newEntry];
        setEmissions(updatedEmissions);
        localStorage.setItem('emissionsData', JSON.stringify(updatedEmissions));

        toast.success('Emission entry added successfully!', {
            position: 'top-center',
            autoClose: 3000,
        });

        handleCloseModal();
    };

    const handleDeleteEntry = (id) => {
        if (window.confirm('Are you sure you want to delete this entry?')) {
            const updatedEmissions = emissions.filter(entry => entry.id !== id);
            setEmissions(updatedEmissions);
            localStorage.setItem('emissionsData', JSON.stringify(updatedEmissions));
            toast.success('Entry deleted successfully!', {
                position: 'top-center',
                autoClose: 3000,
            });
        }
    };

    // Get entries for a specific category
    const getCategoryEntries = (categoryName) => {
        return emissions.filter(entry => entry.category === categoryName);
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
                        <i className="fas fa-chart-line text-blue-500 mr-3"></i>
                        Emissions Tracking
                    </h1>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Monitor and analyze your carbon emissions to make informed decisions and track your progress towards reducing your environmental impact.
                    </p>
                </div>

                {/* Total Emissions Summary */}
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">Total Carbon Emissions</h2>
                            <p className="text-gray-600">Your current monthly emissions</p>
                        </div>
                        <div className="text-right">
                            <div className="text-4xl font-bold text-green-600">{totalEmissions.toFixed(2)}</div>
                            <p className="text-gray-500">kg CO₂ equivalent</p>
                        </div>
                    </div>
                </div>

                {/* Emission Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {emissionCategories.map((category, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className={`${category.color} text-white p-4`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <i className={`${category.icon} text-3xl mr-3`}></i>
                                        <h2 className="text-2xl font-bold">{category.name}</h2>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-gray-700 mb-4">{category.description}</p>
                                <div className="mb-4">
                                    <div className="flex justify-between mb-2">
                                        <span className="text-gray-600">Total Emissions</span>
                                        <span className="font-semibold text-gray-800">{getCategoryEmissions(category.name).toFixed(2)} kg CO₂</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div 
                                            className="bg-green-500 h-2 rounded-full transition-all duration-300" 
                                            style={{ 
                                                width: totalEmissions > 0 ? `${(getCategoryEmissions(category.name) / totalEmissions) * 100}%` : '0%' 
                                            }}
                                        ></div>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => handleOpenModal(category.name)}
                                    className="w-full bg-gray-100 text-gray-700 font-semibold py-2 px-4 rounded hover:bg-gray-200 transition duration-300"
                                >
                                    <i className="fas fa-plus mr-2"></i>
                                    Add Entry
                                </button>
                                
                                {/* Display recent entries for this category */}
                                {getCategoryEntries(category.name).length > 0 && (
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Recent Entries:</h4>
                                        <div className="space-y-2 max-h-32 overflow-y-auto">
                                            {getCategoryEntries(category.name).slice(-3).map(entry => (
                                                <div key={entry.id} className="flex items-center justify-between text-sm bg-gray-50 p-2 rounded">
                                                    <div className="flex-1">
                                                        <p className="text-gray-700 font-medium truncate">{entry.description}</p>
                                                        <p className="text-gray-500 text-xs">{entry.amount} {entry.unit} CO₂ • {new Date(entry.date).toLocaleDateString()}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => handleDeleteEntry(entry.id)}
                                                        className="text-red-500 hover:text-red-700 ml-2"
                                                        title="Delete entry"
                                                    >
                                                        <i className="fas fa-trash text-xs"></i>
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Tracking Tips */}
                <div className="bg-blue-50 rounded-lg p-6 mb-8">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                        <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
                        Tracking Tips
                    </h3>
                    <ul className="space-y-2 text-gray-700">
                        <li className="flex items-start">
                            <i className="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span>Log your daily transportation methods and distances</span>
                        </li>
                        <li className="flex items-start">
                            <i className="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span>Track your monthly energy bills to calculate home emissions</span>
                        </li>
                        <li className="flex items-start">
                            <i className="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span>Monitor your food choices and their carbon footprint</span>
                        </li>
                        <li className="flex items-start">
                            <i className="fas fa-check-circle text-green-500 mr-2 mt-1"></i>
                            <span>Set monthly reduction goals and track your progress</span>
                        </li>
                    </ul>
                </div>

                {/* All Entries List */}
                {emissions.length > 0 && (
                    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                        <h3 className="text-2xl font-bold text-gray-800 mb-4">
                            <i className="fas fa-list text-blue-500 mr-2"></i>
                            All Emission Entries
                        </h3>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Category</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Description</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Amount</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Date</th>
                                        <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {emissions.map(entry => {
                                        const kgCO2 = entry.unit === 'g' ? entry.amount / 1000 : entry.unit === 'tons' ? entry.amount * 1000 : entry.amount;
                                        return (
                                            <tr key={entry.id} className="border-b border-gray-200 hover:bg-gray-50">
                                                <td className="px-4 py-2 text-sm text-gray-700">
                                                    <span className="inline-flex items-center">
                                                        <i className={`${emissionCategories.find(c => c.name === entry.category)?.icon} mr-2`}></i>
                                                        {entry.category}
                                                    </span>
                                                </td>
                                                <td className="px-4 py-2 text-sm text-gray-700">{entry.description}</td>
                                                <td className="px-4 py-2 text-sm text-gray-700 font-semibold">{kgCO2.toFixed(2)} kg CO₂</td>
                                                <td className="px-4 py-2 text-sm text-gray-700">{new Date(entry.date).toLocaleDateString()}</td>
                                                <td className="px-4 py-2">
                                                    <button
                                                        onClick={() => handleDeleteEntry(entry.id)}
                                                        className="text-red-500 hover:text-red-700 transition duration-300"
                                                        title="Delete entry"
                                                    >
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => navigate('/carbon-footprint')}
                        className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105"
                    >
                        <i className="fas fa-calculator mr-2"></i>
                        Calculate Carbon Footprint
                    </button>
                    <button
                        onClick={() => navigate('/green-living-tips')}
                        className="bg-green-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-700 transition duration-300 transform hover:scale-105"
                    >
                        <i className="fas fa-leaf mr-2"></i>
                        Green Living Tips
                    </button>
                </div>
            </div>

            {/* Add Entry Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-800">
                                    Add Emission Entry
                                </h2>
                                <button
                                    onClick={handleCloseModal}
                                    className="text-gray-500 hover:text-gray-700 transition duration-300"
                                >
                                    <i className="fas fa-times text-xl"></i>
                                </button>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="mb-4">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Category <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {emissionCategories.map((cat, idx) => (
                                            <option key={idx} value={cat.name}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Description <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="description"
                                        value={formData.description}
                                        onChange={handleInputChange}
                                        placeholder="e.g., Drove 50 km to work"
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Amount <span className="text-red-500">*</span>
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="number"
                                            name="amount"
                                            value={formData.amount}
                                            onChange={handleInputChange}
                                            placeholder="0.00"
                                            step="0.01"
                                            min="0"
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                            required
                                        />
                                        <select
                                            name="unit"
                                            value={formData.unit}
                                            onChange={handleInputChange}
                                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        >
                                            <option value="g">g CO₂</option>
                                            <option value="kg">kg CO₂</option>
                                            <option value="tons">tons CO₂</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        Date <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={handleCloseModal}
                                        className="flex-1 bg-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-300 transition duration-300"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition duration-300"
                                    >
                                        <i className="fas fa-plus mr-2"></i>
                                        Add Entry
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmissionsTrackingPage;

