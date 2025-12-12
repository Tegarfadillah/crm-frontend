import { useState } from "react";
import { ChevronLeft, ChevronRight, Search, Plus, Calendar as CalendarIcon } from "lucide-react";
import { format, addMonths, subMonths, addWeeks, subWeeks, addDays, subDays } from "date-fns";
import type { CalendarEvent, CalendarView } from "@/types/calendar";
import { EventModal } from "@/components/calendar/EventModal";
import { MonthView, WeekView, DayView } from "@/components/calendar/CalendarViews";

const INITIAL_EVENTS: CalendarEvent[] = [
    {
        id: "1",
        title: "Quarterly Review with Alice",
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 21, 11, 30).toISOString(),
        end: new Date(new Date().getFullYear(), new Date().getMonth(), 21, 12, 30).toISOString(),
        type: "meeting",
        leadId: "1",
        description: "Review Q4 performance and discuss roadmap.",
        conference: { platform: 'google_meet', link: 'https://meet.google.com/abc-defg-hij' }
    },
    {
        id: "2",
        title: "Deep Work",
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 22, 9, 0).toISOString(),
        end: new Date(new Date().getFullYear(), new Date().getMonth(), 22, 11, 0).toISOString(),
        type: "task",
    },
    {
        id: "3",
        title: "Amélie coffee",
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 23, 10, 0).toISOString(),
        end: new Date(new Date().getFullYear(), new Date().getMonth(), 23, 11, 0).toISOString(),
        type: "meeting",
    },
    {
        id: "4",
        title: "Product planning",
        start: new Date(new Date().getFullYear(), new Date().getMonth(), 15, 9, 30).toISOString(),
        end: new Date(new Date().getFullYear(), new Date().getMonth(), 15, 11, 0).toISOString(),
        type: "meeting",
    }
];

export function Calendar() {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);
    const [view, setView] = useState<CalendarView>("month");

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [editingEvent, setEditingEvent] = useState<CalendarEvent | undefined>(undefined);

    const handlePrev = () => {
        if (view === 'month') setCurrentDate(subMonths(currentDate, 1));
        if (view === 'week') setCurrentDate(subWeeks(currentDate, 1));
        if (view === 'day') setCurrentDate(subDays(currentDate, 1));
    };

    const handleNext = () => {
        if (view === 'month') setCurrentDate(addMonths(currentDate, 1));
        if (view === 'week') setCurrentDate(addWeeks(currentDate, 1));
        if (view === 'day') setCurrentDate(addDays(currentDate, 1));
    };

    const handleToday = () => setCurrentDate(new Date());

    const handleDateClick = (date: Date) => {
        setSelectedDate(date);
        setEditingEvent(undefined);
        setIsModalOpen(true);
    };

    const handleEventClick = (event: CalendarEvent) => {
        setEditingEvent(event);
        setIsModalOpen(true);
    };

    const handleSaveEvent = (event: CalendarEvent) => {
        if (editingEvent) {
            setEvents(events.map(e => e.id === event.id ? event : e));
        } else {
            setEvents([...events, event]);
        }
    };

    // Mini Calendar Logic (Simplified)
    const renderMiniCalendar = () => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const prefixDays = firstDay === 0 ? 6 : firstDay - 1;

        const days = [];
        for (let i = 0; i < prefixDays; i++) days.push(null);
        for (let i = 1; i <= daysInMonth; i++) days.push(new Date(year, month, i));

        return (
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => <div key={d} className="text-secondary mb-2">{d}</div>)}
                {days.map((d, i) => (
                    <div
                        key={i}
                        onClick={() => d && setCurrentDate(d)}
                        className={`p-1.5 rounded-full cursor-pointer hover:bg-surface-hover ${!d ? 'invisible' :
                                d.toDateString() === currentDate.toDateString() ? 'bg-primary text-background' :
                                    d.toDateString() === new Date().toDateString() ? 'bg-accent text-white' : 'text-primary'
                            }`}
                    >
                        {d ? d.getDate() : ''}
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="flex h-full bg-background text-primary animate-in fade-in duration-300">
            {/* Sidebar */}
            <div className="w-64 border-r border-border p-4 flex flex-col gap-6 hidden xl:flex shrink-0">
                <div>
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                        <CalendarIcon className="text-accent" />
                        Calendar
                    </h2>
                    <button
                        onClick={() => { setSelectedDate(new Date()); setEditingEvent(undefined); setIsModalOpen(true); }}
                        className="w-full bg-primary text-background py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm"
                    >
                        <Plus size={18} />
                        Add Event
                    </button>
                </div>

                {/* Mini Calendar */}
                <div className="bg-surface rounded-lg p-4 border border-border">
                    <div className="flex justify-between items-center mb-4">
                        <span className="font-semibold text-sm">{format(currentDate, 'MMMM yyyy')}</span>
                    </div>
                    {renderMiniCalendar()}
                </div>

                {/* Filters */}
                <div>
                    <h3 className="text-xs font-bold text-secondary mb-3 uppercase tracking-wider">My Calendars</h3>
                    <div className="space-y-2">
                        {['All events', 'Personal', 'Work', 'CRM Leads'].map(filter => (
                            <label key={filter} className="flex items-center gap-2 text-sm cursor-pointer hover:text-primary transition-colors group">
                                <input type="checkbox" defaultChecked className="rounded border-secondary text-accent focus:ring-accent" />
                                <span className="group-hover:translate-x-0.5 transition-transform">{filter}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-0 bg-background/50">
                {/* Header */}
                <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-surface/50 backdrop-blur-sm sticky top-0 z-20">
                    <div className="flex items-center gap-4">
                        <h1 className="text-2xl font-bold hidden md:block w-48">
                            {format(currentDate, view === 'day' ? 'MMMM d, yyyy' : 'MMMM yyyy')}
                        </h1>
                        <div className="flex items-center gap-1 bg-surface border border-border rounded-lg p-1 shadow-sm">
                            <button onClick={handlePrev} className="p-1 hover:bg-surface-hover rounded transition-colors"><ChevronLeft size={20} /></button>
                            <button onClick={handleToday} className="px-3 text-sm font-medium hover:bg-surface-hover rounded transition-colors">Today</button>
                            <button onClick={handleNext} className="p-1 hover:bg-surface-hover rounded transition-colors"><ChevronRight size={20} /></button>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative hidden md:block w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" size={16} />
                            <input
                                type="text"
                                placeholder="Search events..."
                                className="w-full bg-background border border-border rounded-lg pl-9 pr-4 py-2 text-sm outline-none focus:ring-2 focus:ring-accent/50 transition-all shadow-sm"
                            />
                        </div>
                        <div className="flex items-center bg-surface border border-border rounded-lg p-1 shadow-sm">
                            {['Month', 'Week', 'Day'].map((v) => (
                                <button
                                    key={v}
                                    onClick={() => setView(v.toLowerCase() as CalendarView)}
                                    className={`px-3 py-1.5 text-sm font-medium rounded transition-all ${view === v.toLowerCase() ? 'bg-background shadow text-primary' : 'text-secondary hover:text-primary'}`}
                                >
                                    {v}
                                </button>
                            ))}
                        </div>
                        <button
                            onClick={() => { setSelectedDate(new Date()); setEditingEvent(undefined); setIsModalOpen(true); }}
                            className="bg-primary text-background px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center gap-2 md:hidden"
                        >
                            <Plus size={18} />
                        </button>
                    </div>
                </div>

                {/* Grid View */}
                {view === 'month' && (
                    <MonthView
                        currentDate={currentDate}
                        events={events}
                        onDateClick={handleDateClick}
                        onEventClick={handleEventClick}
                    />
                )}
                {view === 'week' && (
                    <WeekView
                        currentDate={currentDate}
                        events={events}
                        onDateClick={handleDateClick}
                        onEventClick={handleEventClick}
                    />
                )}
                {view === 'day' && (
                    <DayView
                        currentDate={currentDate}
                        events={events}
                        onDateClick={handleDateClick}
                        onEventClick={handleEventClick}
                    />
                )}
            </div>

            {/* Event Modal */}
            <EventModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveEvent}
                initialDate={selectedDate || new Date()}
                initialEvent={editingEvent}
            />
        </div>
    );
}
