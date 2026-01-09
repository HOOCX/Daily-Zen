
import WeatherWidget from "./components/WeatherWidget";
import FocusList from "./components/FocusList";
import NewsFeed from "./components/NewsFeed";
import Logo from "./components/Logo";


export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900 p-8 flex justify-center items-start font-sans">
        
        <div className="w-full max-w-5xl space-y-12"> {/* Container for everything */}
          {/* 2. The Header Section */}
          <header className="w-full py-4 animate-in fade-in slide-in-from-top-4 duration-700">
            <Logo size={60} />
          </header>

      {/* 3. The Main Content Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 w-full">
        <h1 className="text-4xl font-bold mb-8">Welcome to Daily Zen</h1>
        <p className="text-lg mb-4">Your daily dose of inspiration and mindfulness.</p>
        
        {/* Left column: the "At a Glance" info */}
        <div className="flex flex-col gap-16">
          <section>

          <WeatherWidget /> {/* Minimal icon + temperature */}
          </section>
          <section>
          <NewsFeed /> {/* Dynamic news/events based on day */}
          </section>
        </div>

        {/* Right column: The Actionable Items */}
        <div className="flex flex-col justify-center h-full">
          <div className="bg-white p-10 rounded-2xl shadow-sm border border-neutral-200 md:min-h-100 flex items-center">

          <FocusList /> {/* Your 3 tasks */}
          </div>
          
        </div>
      </div>
    </div>
    </main>
  );
}
