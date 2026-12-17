
import React from 'react';
import {
  FinancialIcon,
  HealthcareIcon,
  UrbanPlanningIcon,
  LogisticsIcon,
  SocialMetricsIcon,
  EnvironmentalIcon,
} from './Icons';
import InsightCity from './InsightCity';

interface DistrictSelectionProps {
    onSelect: (districtName: string) => void;
}

const districts = [
    { name: 'Financial District', description: 'Analyze market trends and economic data.', icon: FinancialIcon, color: 'text-blue-400' },
    { name: 'Healthcare Hub', description: 'Interpret patient data and public health statistics.', icon: HealthcareIcon, color: 'text-red-400' },
    { name: 'Urban Planning Dept.', description: 'Use geospatial data to design a better city.', icon: UrbanPlanningIcon, color: 'text-yellow-400' },
    { name: 'Logistics Center', description: 'Optimize supply chains and delivery routes.', icon: LogisticsIcon, color: 'text-orange-400' },
    { name: 'Social Metrics Bureau', description: 'Gauge public opinion and social media sentiment.', icon: SocialMetricsIcon, color: 'text-purple-400' },
    { name: 'Environmental Watch', description: 'Monitor pollution levels and climate data.', icon: EnvironmentalIcon, color: 'text-green-400' },
];

const DistrictCard: React.FC<{ district: typeof districts[0]; onSelect: () => void }> = ({ district, onSelect }) => {
    const Icon = district.icon;
    return (
        <button 
            onClick={onSelect}
            className="bg-dark/80 backdrop-blur-sm p-6 rounded-lg text-light text-center transition-all duration-300 hover:bg-dark/100 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-accent/50 group h-full"
            aria-label={`Select ${district.name}`}
        >
            <Icon className={`w-16 h-16 mx-auto mb-4 ${district.color} transition-colors group-hover:text-accent`} />
            <h3 className="text-xl font-bold mb-2">{district.name}</h3>
            <p className="text-light/70 text-sm">{district.description}</p>
        </button>
    );
};


const DistrictSelection: React.FC<DistrictSelectionProps> = ({ onSelect }) => {
    return (
        <div className="relative w-full min-h-screen flex flex-col items-center justify-center p-4 md:p-8 animate-fade-in">
            <InsightCity />
            <div className="relative z-10 text-center mb-8 md:mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-light mb-2" style={{textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
                    Choose Your Next Challenge
                </h1>
                <p className="text-lg text-light/80" style={{textShadow: '0 1px 3px rgba(0,0,0,0.5)'}}>
                    Each district will test a different aspect of your data literacy.
                </p>
            </div>

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
                {districts.map((district, index) => (
                    <div key={district.name} className="animate-slide-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                        <DistrictCard
                            district={district}
                            onSelect={() => onSelect(district.name)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DistrictSelection;
