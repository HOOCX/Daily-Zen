import { ExternalLink, Calendar, TrendingUp } from "lucide-react";

type NewArticle = {
    id: string;
    title: string;
    url: string;
    source: { name: string };
    type: 'news';
};

type NewsApiResponse = {
    articles: NewArticle[];
};
type EventItem = {
    id: string;
    name: string;
    url: string;
    _embedded: {
        venues: { name: string }[];
    };
};
type EventApiResponse = {
    _embedded: {
        events: EventItem[];
    };
};

//1. Fetch Tech & Finance News (Weekdays)
async function fetchNews() {
    const apiKey = process.env.NEWS_API_KEY;
    // Fetch top tech and finance news
    const response = await fetch(
        `https://newsapi.org/v2/top-headlines?category=technology&language=en&pageSize=5&apiKey=${apiKey}`,
        { next: { revalidate: 1800 } } // Revalidate every 30 minutes
    );

    if (!response.ok) return [];

    const data: NewsApiResponse = await response.json();
    return data.articles.filter(article => article.url && article.title).map(article => ({
        id: article.url,
        title: article.title,
        url: article.url,
        source: article.source.name,
        type: 'news' as const,
    }));
}

//2. Fetch Upcoming Events (Weekends)
async function fetchEvents() {
    const apiKey = process.env.TICKETMASTER_API_KEY;
    //const city = "New York"; // Change to your preferred city
    //LOG1
    console.log("Using Ticketmaster API Key:", apiKey ? "Present" : "Missing");

    const response = await fetch(
        `https://app.ticketmaster.com/discovery/v2/events.json?dmaId=345&classifactionName=event,music,sports,theatre&sort=date,asc&size=20&apikey=${apiKey}`,
        { next: { revalidate: 3600 } } // Revalidate every hour
    );

    //if (!response.ok) return [];
    //LOG2
    if (!response.ok) {
        console.error("Ticketmaster API response not ok:", response.status, response.statusText);
        return [];
    }

    const data: EventApiResponse = await response.json();

    //LOG3
    console.log("Events data fetched:", data._embedded ? data._embedded.events.length : 0);
    
    // Ticketmaster structure is deep, safe navigation needed
    return data._embedded?.events?.filter((event) => 
        event.url && 
        event.name &&
        !event.name.toLowerCase().includes('parking') &&
        !event.name.toLowerCase().includes('package'))
        .slice(0, 5)
        .map((event) => ({
        id: event.id,
        title: event.name,
        url: event.url || `https://www.ticketmaster.com/search?q=${encodeURIComponent(event.name)}`,
        source: event._embedded?.venues?.[0]?.name || 'Ticketmaster',
        type: 'event',
    })) || [];
}

export default async function NewsFeed() {
    //3 Determine day of the week
    const today = new Date();
    const day = today.getDay(); // 0 (Sun) to 6 (Sat)

    //4 Fetch data based on day
    const isWeekend = day === 0 || day === 6;
    const items = isWeekend ? await fetchEvents() : await fetchNews();
    const heading = isWeekend ? "Weekend Vibes (NYC)" : "Market Watch & Tech News";
    const Icon = isWeekend ? Calendar : TrendingUp;

    return (
        <div className="flex flex-col gap-6 w-full max-w-md">
            <div className="flex justify-between items-baseline border-b border-neutral-200 pb-2">
                
                <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
                    <Icon size={14} />
                    {heading}
                </h2>
            </div>
            <ul className="space-y-6">
                {items.slice(0, 5).map((item) => (
                    <li key={item.id} className="group">
                        <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block space-y-1"
                        >
                            <h3 className="text-sm font-medium text-neutral-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                                {item.title}
                            </h3>
                            <div className="flex items-center gap-2 text-xs text-neutral-500">
                                <span className="uppercase tracking-wide text-[10px]">{item.source}</span>
                                <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </a>
                    </li>
                ))}
            </ul>
            {items.length === 0 && (
                <p className="text-sm text-neutral-500 italic">
                    No {isWeekend ? 'events' : 'news articles'} available at the moment.
                </p>
            )}
        </div>
    );
}