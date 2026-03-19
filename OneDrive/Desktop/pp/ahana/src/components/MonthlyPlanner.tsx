import { useState } from 'react'
import './MonthlyPlanner.css'

interface Event {
  id: string
  date: number
  title: string
  description: string
  color: string
  photo?: string
}

interface Reminder {
  id: string
  eventId: string
  time: string
  message: string
}

export default function MonthlyPlanner() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [profilePhoto, setProfilePhoto] = useState<string>('')
  const [backgroundImage, setBackgroundImage] = useState<string>('')
  const [events, setEvents] = useState<Event[]>([
    {
      id: '1',
      date: new Date().getDate(),
      title: 'Team Meeting',
      description: '10:00 AM',
      color: '#3498db'
    }
  ])
  const [reminders, setReminders] = useState<Reminder[]>([
    {
      id: '1',
      eventId: '1',
      time: '09:30 AM',
      message: 'Team Meeting in 30 mins'
    }
  ])
  const [showModal, setShowModal] = useState(false)
  const [showReminderModal, setShowReminderModal] = useState(false)
  const [selectedDate, setSelectedDate] = useState<number | null>(null)
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null)
  const [formData, setFormData] = useState({ title: '', description: '', color: '#3498db', photo: '' })
  const [reminderData, setReminderData] = useState({ time: '09:00 AM', message: '' })

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  }

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay()
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const handleDateClick = (day: number) => {
    setSelectedDate(day)
    setShowModal(true)
  }

  const handleAddEvent = () => {
    if (selectedDate && formData.title) {
      const newEvent: Event = {
        id: Date.now().toString(),
        date: selectedDate,
        title: formData.title,
        description: formData.description,
        color: formData.color,
        photo: formData.photo
      }
      setEvents([...events, newEvent])
      setFormData({ title: '', description: '', color: '#3498db', photo: '' })
      setShowModal(false)
      setSelectedDate(null)
    }
  }

  const handleProfilePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setProfilePhoto(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setBackgroundImage(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleEventPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setFormData({ ...formData, photo: event.target?.result as string })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDeleteEvent = (id: string) => {
    setEvents(events.filter(event => event.id !== id))
    setReminders(reminders.filter(reminder => reminder.eventId !== id))
  }

  const handleAddReminder = () => {
    if (selectedEvent && reminderData.message) {
      const newReminder: Reminder = {
        id: Date.now().toString(),
        eventId: selectedEvent.id,
        time: reminderData.time,
        message: reminderData.message
      }
      setReminders([...reminders, newReminder])
      setReminderData({ time: '09:00 AM', message: '' })
      setShowReminderModal(false)
      setSelectedEvent(null)
    }
  }

  const handleDeleteReminder = (id: string) => {
    setReminders(reminders.filter(reminder => reminder.id !== id))
  }

  const getEventReminders = (eventId: string) => {
    return reminders.filter(reminder => reminder.eventId === eventId)
  }

  const getDayEvents = (day: number) => {
    return events.filter(event => event.date === day)
  }

  const daysInMonth = getDaysInMonth(currentDate)
  const firstDay = getFirstDayOfMonth(currentDate)
  const monthName = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })

  const emptyDays = Array(firstDay).fill(null)
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  return (
    <div 
      className="monthly-planner" 
      style={backgroundImage ? { backgroundImage: `linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%), url(${backgroundImage})` } : {}}
    >
      <div className="planner-header">
        <div className="header-left">
          <button onClick={handlePrevMonth} className="nav-btn">←</button>
          <h2>{monthName}</h2>
          <button onClick={handleNextMonth} className="nav-btn">→</button>
        </div>
        <div className="header-right">
          <div className="profile-section">
            {profilePhoto ? (
              <img src={profilePhoto} alt="profile" className="profile-photo" />
            ) : (
              <div className="profile-placeholder">👤</div>
            )}
            <label className="photo-upload-btn">
              📷
              <input type="file" accept="image/*" onChange={handleProfilePhotoUpload} hidden />
            </label>
          </div>
          <label className="bg-upload-btn" title="Upload calendar background">
            🖼️
            <input type="file" accept="image/*" onChange={handleBackgroundUpload} hidden />
          </label>
        </div>
      </div>

      <div className="planner-content">
        <div className="calendar-section">
          <div className="weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="weekday">{day}</div>
            ))}
          </div>

          <div className="calendar-grid">
            {emptyDays.map((_, index) => (
              <div key={`empty-${index}`} className="calendar-day empty"></div>
            ))}

            {calendarDays.map(day => (
              <div
                key={day}
                className="calendar-day"
                onClick={() => handleDateClick(day)}
              >
                <div className="day-header">
                  <div className="day-number">{day}</div>
                  <img src="https://images.unsplash.com/photo-1578482326433-3efc1cfe1263?w=40&h=40&fit=crop" alt="sinchan" className="sinchan-icon" />
                </div>
                <div className="day-events">
                  {getDayEvents(day).map(event => (
                    <div
                      key={event.id}
                      className="event-badge-wrapper"
                      onContextMenu={(e) => {
                        e.preventDefault()
                        setSelectedEvent(event)
                        setShowReminderModal(true)
                      }}
                      title="Right-click to add reminder"
                    >
                      {event.photo && (
                        <img src={event.photo} alt={event.title} className="event-thumbnail" />
                      )}
                      <div
                        className="event-badge"
                        style={{ backgroundColor: event.color }}
                        onClick={(e) => {
                          e.stopPropagation()
                        }}
                      >
                        <div className="event-title">{event.title}</div>
                        {getEventReminders(event.id).length > 0 && (
                          <div className="reminder-indicator">🔔</div>
                        )}
                        <button
                          className="event-delete-btn"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDeleteEvent(event.id)
                          }}
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="reminders-section">
          <h3>📌 Reminders</h3>
          <div className="reminders-list">
            {reminders.length === 0 ? (
              <p className="no-reminders">No reminders set</p>
            ) : (
              reminders.map(reminder => {
                const event = events.find(e => e.id === reminder.eventId)
                return (
                  <div key={reminder.id} className="reminder-item">
                    <div className="reminder-content">
                      <div className="reminder-time">{reminder.time}</div>
                      <div className="reminder-details">
                        <div className="reminder-event">{event?.title}</div>
                        <div className="reminder-message">{reminder.message}</div>
                      </div>
                    </div>
                    <button
                      className="reminder-delete"
                      onClick={() => handleDeleteReminder(reminder.id)}
                    >
                      ✕
                    </button>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add Event - {selectedDate}</h3>
            <input
              type="text"
              placeholder="Event title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="modal-input"
            />
            <textarea
              placeholder="Description (optional)"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="modal-textarea"
            />
            <div className="color-picker">
              <label>Color:</label>
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              />
            </div>
            <div className="photo-upload-section">
              <label>Add Photo:</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleEventPhotoUpload}
                className="file-input"
              />
              {formData.photo && (
                <img src={formData.photo} alt="event" className="event-preview-photo" />
              )}
            </div>
            <div className="modal-buttons">
              <button onClick={handleAddEvent} className="btn-primary">Add Event</button>
              <button onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {showReminderModal && selectedEvent && (
        <div className="modal-overlay" onClick={() => setShowReminderModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Add Reminder for "{selectedEvent.title}"</h3>
            <label className="reminder-label">Time:</label>
            <input
              type="time"
              value={reminderData.time}
              onChange={(e) => setReminderData({ ...reminderData, time: e.target.value })}
              className="modal-input"
            />
            <label className="reminder-label">Message:</label>
            <textarea
              placeholder="Reminder message"
              value={reminderData.message}
              onChange={(e) => setReminderData({ ...reminderData, message: e.target.value })}
              className="modal-textarea"
            />
            <div className="modal-buttons">
              <button onClick={handleAddReminder} className="btn-primary">Set Reminder</button>
              <button onClick={() => setShowReminderModal(false)} className="btn-secondary">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
