import { HeroGeometric } from './components/ui/shape-landing-hero';
import { Dashboard } from './components/Dashboard';
import { ThemeLanguageToggle } from './components/ThemeLanguageToggle';
import { AppProvider } from './contexts/AppContext';
import './index.css';

function App() {
    return (
        <AppProvider>
            <div className="relative min-h-screen">
                <ThemeLanguageToggle />

                {/* Hero Section */}
                <HeroGeometric
                    badge="AlphaGuard"
                    title1="Stock Prediction System"
                    title2="Intelligent Risk Control"
                />

                {/* Dashboard Section */}
                <Dashboard />
            </div>
        </AppProvider>
    );
}

export default App;
