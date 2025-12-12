import { useState, useEffect } from "react";
import {
  X,
  Clock,
  MapPin,
  AlignLeft,
  Video,
  Bell,
  User,
  Check,
} from "lucide-react";
import { format } from "date-fns";
import { MOCK_LEADS } from "@/data/leads";
import type { CalendarEvent } from "@/types/calendar";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  initialDate?: Date;
  initialEvent?: CalendarEvent;
}

export function EventModal({
  isOpen,
  onClose,
  onSave,
  initialDate,
  initialEvent,
}: EventModalProps) {
  const [title, setTitle] = useState(initialEvent?.title || "");
  const [type, setType] = useState<CalendarEvent["type"]>(
    initialEvent?.type || "meeting"
  );

  // Date/Time
  const [allDay, setAllDay] = useState(initialEvent?.allDay || false);
  const [startDate, setStartDate] = useState(
    initialEvent
      ? new Date(initialEvent.start).toISOString().split("T")[0]
      : initialDate
      ? format(initialDate, "yyyy-MM-dd")
      : format(new Date(), "yyyy-MM-dd")
  );
  const [startTime, setStartTime] = useState(
    initialEvent
      ? new Date(initialEvent.start).toTimeString().slice(0, 5)
      : "09:00"
  );
  const [endDate, setEndDate] = useState(
    initialEvent
      ? new Date(initialEvent.end).toISOString().split("T")[0]
      : initialDate
      ? format(initialDate, "yyyy-MM-dd")
      : format(new Date(), "yyyy-MM-dd")
  );
  const [endTime, setEndTime] = useState(
    initialEvent
      ? new Date(initialEvent.end).toTimeString().slice(0, 5)
      : "10:00"
  );

  // Details
  const [location, setLocation] = useState(initialEvent?.location || "");
  const [description, setDescription] = useState(
    initialEvent?.description || ""
  );
  const [notification, setNotification] = useState(
    initialEvent?.notification || 30
  );
  const [leadId, setLeadId] = useState(initialEvent?.leadId || "");

  // Conference
  const [conference, setConference] = useState<CalendarEvent["conference"]>(
    initialEvent?.conference
  );

  useEffect(() => {
    if (isOpen) {
      if (initialEvent) {
        // Populate from event
        setTitle(initialEvent.title);
        // ... other fields set in initial state
      } else {
        // Reset for new event
        setTitle("");
        setConference(undefined);
        setLocation("");
        setDescription("");
        setLeadId("");
        if (initialDate) {
          setStartDate(format(initialDate, "yyyy-MM-dd"));
          setEndDate(format(initialDate, "yyyy-MM-dd"));
        }
      }
    }
  }, [isOpen, initialEvent, initialDate]);

  const handleGenerateMeeting = (platform: "google_meet" | "zoom") => {
    const id = Math.random().toString(36).substring(7);
    const link =
      platform === "google_meet"
        ? `https://meet.google.com/${id}-${id}-${id}`
        : `https://zoom.us/j/${Math.floor(Math.random() * 10000000000)}`;

    setConference({ platform, link });
  };

  const handleSave = () => {
    if (!title) return;

    const startDateTime = new Date(`${startDate}T${startTime}`);
    const endDateTime = new Date(`${endDate}T${endTime}`);

    const newEvent: CalendarEvent = {
      id: initialEvent?.id || Date.now().toString(),
      title,
      start: allDay ? startDate : startDateTime.toISOString(),
      end: allDay ? endDate : endDateTime.toISOString(),
      type,
      allDay,
      location,
      description,
      leadId: leadId || undefined,
      notification,
      conference,
    };

    onSave(newEvent);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-surface rounded-2xl shadow-xl w-full max-w-lg border border-border flex flex-col max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header / Actions */}
        <div className="flex justify-between items-center px-4 py-2 border-b border-border bg-surface-hover/50">
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="p-2 hover:bg-surface-hover rounded-full text-secondary hover:text-primary transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 bg-primary text-background text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
          >
            Save
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add title"
            className="w-full text-2xl font-normal bg-transparent border-b border-border pb-2 focus:border-accent outline-none placeholder:text-muted"
            autoFocus
          />

          {/* Type Selector (Tabs) */}
          <div className="flex gap-2">
            {(["meeting", "task", "call", "other"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize border transition-colors ${
                  type === t
                    ? "bg-primary/10 text-primary border-primary/20"
                    : "bg-transparent text-secondary border-border hover:border-secondary"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* DateTime Section */}
          <div className="flex items-start gap-4">
            <Clock className="w-5 h-5 text-secondary mt-1" />
            <div className="flex-1 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="bg-surface-hover border border-border rounded px-2 py-1 text-sm outline-none focus:border-accent"
                />
                {!allDay && (
                  <>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="bg-surface-hover border border-border rounded px-2 py-1 text-sm outline-none w-24 focus:border-accent"
                    />
                    <span className="text-secondary">-</span>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="bg-surface-hover border border-border rounded px-2 py-1 text-sm outline-none w-24 focus:border-accent"
                    />
                  </>
                )}
                {allDay && (
                  <>
                    <span className="text-secondary">-</span>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="bg-surface-hover border border-border rounded px-2 py-1 text-sm outline-none focus:border-accent"
                    />
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="allDay"
                  checked={allDay}
                  onChange={(e) => setAllDay(e.target.checked)}
                  className="rounded border-secondary text-primary focus:ring-accent"
                />
                <label
                  htmlFor="allDay"
                  className="text-sm text-secondary cursor-pointer"
                >
                  All day
                </label>
              </div>
            </div>
          </div>

          {/* Video Conference */}
          <div className="flex items-start gap-4">
            <Video className="w-5 h-5 text-secondary mt-1" />
            <div className="flex-1">
              {conference ? (
                <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-600 px-3 py-2 rounded-lg">
                  <Video size={16} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">
                      Join{" "}
                      {conference.platform === "google_meet"
                        ? "Google Meet"
                        : "Zoom Meeting"}
                    </p>
                    <p className="text-xs opacity-70 truncate">
                      {conference.link}
                    </p>
                  </div>
                  <button
                    onClick={() => setConference(undefined)}
                    className="text-blue-600/70 hover:text-blue-600"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleGenerateMeeting("google_meet")}
                    className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Add Google Meet
                  </button>
                  <button
                    onClick={() => handleGenerateMeeting("zoom")}
                    className="px-3 py-1.5 bg-blue-500 text-white rounded-md text-sm font-medium hover:bg-blue-600 transition-colors"
                  >
                    Add Zoom
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Location */}
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-secondary mt-1" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Add location"
              className="flex-1 bg-transparent border-b border-border pb-1 text-sm focus:border-accent outline-none placeholder:text-muted hover:bg-surface-hover/30 rounded px-1 transition-colors"
            />
          </div>

          {/* CRM Integration (Leads) */}
          <div className="flex items-start gap-4">
            <User className="w-5 h-5 text-secondary mt-1" />
            <div className="flex-1">
              <select
                value={leadId}
                onChange={(e) => setLeadId(e.target.value)}
                className="w-full bg-transparent border-b border-border pb-1 text-sm focus:border-accent outline-none cursor-pointer hover:bg-surface-hover/30 rounded px-1 transition-colors"
              >
                <option value="">Select a Lead or Contact</option>
                {MOCK_LEADS.map((lead) => (
                  <option key={lead.id} value={lead.id}>
                    {lead.name} — {lead.company}
                  </option>
                ))}
              </select>
              {leadId && (
                <p className="text-xs text-accent mt-1 flex items-center gap-1">
                  <Check size={12} /> Linked to CRM
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="flex items-start gap-4">
            <AlignLeft className="w-5 h-5 text-secondary mt-1" />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add description"
              rows={3}
              className="flex-1 bg-surface-hover/30 border border-transparent hover:border-border rounded-lg p-2 text-sm outline-none focus:border-accent resize-none placeholder:text-muted transition-colors"
            />
          </div>

          {/* Notifications */}
          <div className="flex items-start gap-4">
            <Bell className="w-5 h-5 text-secondary mt-1" />
            <div className="flex items-center gap-2">
              <span className="text-sm text-secondary">Notification</span>
              <select
                value={notification}
                onChange={(e) => setNotification(Number(e.target.value))}
                className="bg-surface-hover border border-border rounded px-2 py-1 text-sm outline-none focus:border-accent"
              >
                <option value={10}>10 minutes before</option>
                <option value={15}>15 minutes before</option>
                <option value={30}>30 minutes before</option>
                <option value={60}>1 hour before</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
