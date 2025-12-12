import { format, startOfWeek, addDays, startOfDay, addHours, isSameDay } from "date-fns";
import type { CalendarEvent } from "@/types/calendar";

interface ViewProps {
    currentDate: Date;
    events: CalendarEvent[];
    onDateClick: (date: Date) => void;
    onEventClick: (event: CalendarEvent) => void;
}

export function MonthView({ currentDate, events, onDateClick, onEventClick }: ViewProps) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    // Calculate days grid
    const firstDay = new Date(year, month, 1).getDay(); // 0 = Sun
    // Adjust for Monday start if needed, but let's stick to Sunday start for standard view or match existing
    const daysFromPrevMonth = firstDay === 0 ? 6 : firstDay - 1; // Mon start

    const days = [];
    const prevMonthLastDate = new Date(year, month, 0).getDate();

    for (let i = daysFromPrevMonth; i > 0; i--) {
        days.push({ date: new Date(year, month - 1, prevMonthLastDate - i + 1), isCurrentMonth: false });
    }

    const lastDate = new Date(year, month + 1, 0).getDate();
    for (let i = 1; i <= lastDate; i++) {
        days.push({ date: new Date(year, month, i), isCurrentMonth: true });
    }

    const remainingSlots = 42 - days.length;
    for (let i = 1; i <= remainingSlots; i++) {
        days.push({ date: new Date(year, month + 1, i), isCurrentMonth: false });
    }

    return (
        <div className="flex-1 flex flex-col bg-background">
            <div className="grid grid-cols-7 border-b border-border bg-surface text-secondary text-sm font-medium sticky top-0 z-10">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <div key={day} className="py-3 text-center border-r border-border last:border-r-0">
                        {day}
                    </div>
                ))}
            </div>
            <div className="grid grid-cols-7 grid-rows-6 flex-1 min-h-0">
                {days.map((day, idx) => {
                    const dayEvents = events.filter(e => isSameDay(new Date(e.start), day.date));
                    const isToday = isSameDay(day.date, new Date());

                    return (
                        <div
                            key={idx}
                            onClick={() => onDateClick(day.date)}
                            className={`border-b border-r border-border p-1 md:p-2 transition-colors hover:bg-surface/30 cursor-pointer flex flex-col gap-1 overflow-hidden ${!day.isCurrentMonth ? 'bg-surface/20 text-muted' : ''}`}
                        >
                            <span className={`text-sm font-medium w-6 h-6 flex items-center justify-center rounded-full ml-auto ${isToday ? 'bg-accent text-white' : ''}`}>
                                {day.date.getDate()}
                            </span>

                            <div className="flex-1 overflow-y-auto space-y-1 no-scrollbar">
                                {dayEvents.map(event => (
                                    <div
                                        key={event.id}
                                        onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                                        className={`text-[10px] md:text-xs px-1.5 py-1 rounded truncate font-medium border-l-2 shadow-sm hover:opacity-80 ${event.type === 'meeting' ? 'bg-blue-500/10 text-blue-600 border-blue-500' :
                                                event.type === 'call' ? 'bg-green-500/10 text-green-600 border-green-500' :
                                                    event.type === 'task' ? 'bg-purple-500/10 text-purple-600 border-purple-500' :
                                                        'bg-gray-500/10 text-gray-600 border-gray-500'
                                            }`}
                                    >
                                        <span className="hidden xl:inline mr-1 opacity-75">
                                            {format(new Date(event.start), 'HH:mm')}
                                        </span>
                                        {event.title}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export function WeekView({ currentDate, events, onDateClick, onEventClick }: ViewProps) {
    const start = startOfWeek(currentDate, { weekStartsOn: 1 }); // Monday start
    const weekDays = Array.from({ length: 7 }, (_, i) => addDays(start, i));
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
        <div className="flex-1 flex flex-col bg-background overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-8 border-b border-border bg-surface sticky top-0 z-10">
                <div className="p-4 border-r border-border"></div> {/* Time axis header */}
                {weekDays.map(day => (
                    <div key={day.toString()} className={`py-3 text-center border-r border-border last:border-r-0 ${isSameDay(day, new Date()) ? 'text-accent' : 'text-secondary'}`}>
                        <div className="text-xs font-medium uppercase">{format(day, 'EEE')}</div>
                        <div className={`text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full mx-auto ${isSameDay(day, new Date()) ? 'bg-accent text-white' : ''}`}>
                            {format(day, 'd')}
                        </div>
                    </div>
                ))}
            </div>

            {/* Grid */}
            <div className="flex-1 overflow-y-auto">
                <div className="grid grid-cols-8 relative">
                    {/* Time Column */}
                    <div className="border-r border-border bg-surface/10">
                        {hours.map(hour => (
                            <div key={hour} className="h-16 border-b border-border text-xs text-secondary text-right pr-2 pt-1 relative">
                                <span className="-top-3 relative">{format(addHours(startOfDay(new Date()), hour), 'h a')}</span>
                            </div>
                        ))}
                    </div>

                    {/* Days Columns */}
                    {weekDays.map(day => {
                        const dayEvents = events.filter(e => isSameDay(new Date(e.start), day));

                        return (
                            <div key={day.toString()} className="border-r border-border relative">
                                {hours.map(hour => (
                                    <div
                                        key={hour}
                                        className="h-16 border-b border-border hover:bg-surface-hover/20 cursor-pointer"
                                        onClick={() => {
                                            const d = new Date(day);
                                            d.setHours(hour);
                                            onDateClick(d);
                                        }}
                                    />
                                ))}

                                {/* Events Overlay */}
                                {dayEvents.map(event => {
                                    const eventStart = new Date(event.start);
                                    const eventEnd = new Date(event.end);
                                    const startHour = eventStart.getHours() + eventStart.getMinutes() / 60;
                                    const duration = (eventEnd.getTime() - eventStart.getTime()) / (1000 * 60 * 60);

                                    return (
                                        <div
                                            key={event.id}
                                            onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                                            className={`absolute left-1 right-1 rounded px-2 py-1 text-xs font-medium border-l-4 shadow-sm hover:z-10 cursor-pointer ${event.type === 'meeting' ? 'bg-blue-100 text-blue-700 border-blue-500' :
                                                    event.type === 'call' ? 'bg-green-100 text-green-700 border-green-500' :
                                                        'bg-purple-100 text-purple-700 border-purple-500'
                                                }`}
                                            style={{
                                                top: `${startHour * 4}rem`, // 4rem = h-16
                                                height: `${duration * 4}rem`,
                                                zIndex: 1
                                            }}
                                        >
                                            <div className="truncate font-bold">{event.title}</div>
                                            <div className="truncate opacity-75">{format(eventStart, 'h:mm a')}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export function DayView({ currentDate, events, onDateClick, onEventClick }: ViewProps) {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const dayEvents = events.filter(e => isSameDay(new Date(e.start), currentDate));

    return (
        <div className="flex-1 flex flex-col bg-background overflow-hidden">
            <div className="p-4 border-b border-border text-center bg-surface sticky top-0 z-10">
                <div className="text-secondary text-sm font-medium uppercase">{format(currentDate, 'EEEE')}</div>
                <div className={`text-3xl font-bold w-12 h-12 flex items-center justify-center rounded-full mx-auto mt-1 ${isSameDay(currentDate, new Date()) ? 'bg-accent text-white' : 'text-primary'}`}>
                    {format(currentDate, 'd')}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto relative">
                <div className="grid grid-cols-[80px_1fr]">
                    <div className="border-r border-border bg-surface/10">
                        {hours.map(hour => (
                            <div key={hour} className="h-20 border-b border-border text-xs text-secondary text-right pr-4 pt-2">
                                {format(addHours(startOfDay(new Date()), hour), 'h a')}
                            </div>
                        ))}
                    </div>

                    <div className="relative">
                        {hours.map(hour => (
                            <div
                                key={hour}
                                className="h-20 border-b border-border hover:bg-surface-hover/20 cursor-pointer"
                                onClick={() => {
                                    const d = new Date(currentDate);
                                    d.setHours(hour);
                                    onDateClick(d);
                                }}
                            />
                        ))}

                        {dayEvents.map(event => {
                            const eventStart = new Date(event.start);
                            const eventEnd = new Date(event.end);
                            const startHour = eventStart.getHours() + eventStart.getMinutes() / 60;
                            const duration = (eventEnd.getTime() - eventStart.getTime()) / (1000 * 60 * 60);

                            return (
                                <div
                                    key={event.id}
                                    onClick={(e) => { e.stopPropagation(); onEventClick(event); }}
                                    className={`absolute left-2 right-2 rounded-lg px-4 py-2 border-l-4 shadow-sm hover:z-10 cursor-pointer ${event.type === 'meeting' ? 'bg-blue-100 text-blue-700 border-blue-500' :
                                            event.type === 'call' ? 'bg-green-100 text-green-700 border-green-500' :
                                                'bg-purple-100 text-purple-700 border-purple-500'
                                        }`}
                                    style={{
                                        top: `${startHour * 5}rem`, // 5rem = h-20
                                        height: `${duration * 5}rem`,
                                        zIndex: 10
                                    }}
                                >
                                    <h4 className="font-bold text-base">{event.title}</h4>
                                    <p className="text-sm opacity-90 mb-1">{format(eventStart, 'h:mm a')} - {format(eventEnd, 'h:mm a')}</p>
                                    {event.description && <p className="text-xs opacity-75 line-clamp-2">{event.description}</p>}
                                    {event.conference && (
                                        <div className="mt-2 inline-flex items-center gap-1 bg-white/50 px-2 py-1 rounded text-xs font-semibold">
                                            Video Call Available
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
