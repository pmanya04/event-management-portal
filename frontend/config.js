window.APP_CONFIG = {
  website: {
    title: "Event Management Portal",
    brandingIcon: "bi-calendar-event"
  },

  loginPage: {
    landingTitle: "Organize and Manage Your Events",
    landingDescription:
      "A complete solution for managing events, attendees, and tickets in one place.",
    roles: [
      {
        id: "admin",
        label: "Organizer",
        description: "Full control: Events, Attendees, Tickets, and Venues.",
        icon: "bi-megaphone",
        color: "primary",
        dataKey: "admins"
      },
      {
        id: "customer",
        label: "Attendee",
        description: "View my events and tickets.",
        icon: "bi-person-check",
        color: "success",
        dataKey: "attendees"
      }
    ]
  },

  navigation: {
    admin: [
      {
        label: "Overview",
        links: [{ id: "dashboard", label: "Dashboard", icon: "bi-graph-up" }]
      },
      {
        label: "Manage",
        links: [
          { id: "events", label: "Events", icon: "bi-calendar-event" },
          { id: "adminCalendar", label: "Calendar", icon: "bi-calendar-date" },
          { id: "venues", label: "Venues", icon: "bi-pin-map" },
          { id: "attendees", label: "Attendees", icon: "bi-people" },
          { id: "tickets", label: "Tickets", icon: "bi-ticket-perforated" }
        ]
      },
      {
        label: "Reports",
        links: [{ id: "heatmap", label: "Ticket Heatmap", icon: "bi-grid-3x3" }]
      },
      {
        label: "Session",
        links: [{ id: "logout", label: "Logout", icon: "bi-box-arrow-right" }]
      }
    ],

    customer: [
      {
        label: "My Profile",
        links: [{ id: "dashboard", label: "Dashboard", icon: "bi-house" }]
      },
      {
        label: "My Information",
        links: [
          { id: "calendar", label: "Events Calendar", icon: "bi-calendar-date" },
          { id: "myEvents", label: "My Events", icon: "bi-calendar-week" },
          { id: "myTickets", label: "My Tickets", icon: "bi-ticket-perforated" },
          { id: "wishlist", label: "Wishlist", icon: "bi-heart" },
          { id: "myNotifications", label: "Notifications", icon: "bi-bell" },
          { id: "profile", label: "Profile", icon: "bi-person" }
        ]
      },
      {
        label: "Session",
        links: [{ id: "logout", label: "Logout", icon: "bi-box-arrow-right" }]
      }
    ]
  },

  views: {
    admin: {
      dashboard: {
        title: "Organizer Dashboard",
        templateType: "dashboard",
        kpis: [
          { dataKey: "events", label: "Total Events", icon: "bi-calendar-event", color: "primary" },
          { dataKey: "attendees", label: "Total Attendees", icon: "bi-people", color: "success" },
          { dataKey: "tickets", label: "Tickets Sold", icon: "bi-ticket-perforated", color: "info" }
        ],
        widgets: [{ title: "Upcoming Events", dataKey: "events", template: "list" }]
      },

      events: {
        title: "Events",
        templateType: "crud",
        export: true,
        table: {
          headers: ["ID", "Name", "Venue", "Date", "Time", "Status"],
          fields: ["id", "name", "venueName", "date", "time", "status"]
        },
        modal: {
          title: "{action} Event",
          fields: ["id", "name", "venueId", "date", "time", "description", "status"]
        }
      },

      adminCalendar: {
        title: "Organizer Calendar",
        templateType: "custom",
        content:
          "<div class='card p-3'><div class='d-flex justify-content-between align-items-center mb-3'><h3 class='mb-0'>Organizer Calendar</h3><div class='small text-muted' id='adminCalendarSummary'></div></div><div id='fc'></div></div>"
      },

      heatmap: {
        title: "Ticket Activity Heatmap",
        templateType: "custom",
        content: "<div id='heatmapArea' class='card p-3'></div>"
      },

      venues: {
        title: "Venues",
        templateType: "crud",
        table: {
          headers: ["ID", "Name", "City", "Capacity"],
          fields: ["id", "name", "city", "capacity"]
        },
        modal: {
          title: "{action} Venue",
          fields: ["id", "name", "city", "capacity"]
        }
      },

      attendees: {
        title: "Attendees",
        templateType: "crud",
        table: {
          headers: ["ID", "Name", "Email", "Phone"],
          fields: ["id", "name", "email", "phone"]
        },
        modal: {
          title: "{action} Attendee",
          fields: ["id", "name", "email", "phone"]
        }
      },

      tickets: {
        title: "Tickets",
        templateType: "crud",
        export: true,
        table: {
          headers: ["ID", "Event", "Attendee", "Type", "Price", "Status"],
          fields: ["id", "eventName", "attendeeName", "type", "price", "status"]
        },
        modal: {
          title: "{action} Ticket",
          fields: ["id", "eventId", "attendeeId", "type", "price", "status"]
        }
      }
    },

    customer: {
      dashboard: {
        title: "Welcome, {userName}!",
        templateType: "dashboard"
      }
    }
  }
};
