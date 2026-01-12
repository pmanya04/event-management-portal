export const appData = {
  website: {
    title: "Event Management Portal",
    brandingIcon: "bi-calendar-event",
    pitch: "Manage events, attendees and tickets easily"
  },

  loginPage: {
    landingTitle: "Organize and Manage Your Events",
    landingDescription: "A complete solution for managing events, attendees, and tickets in one place.",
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

  data: {
    admins: [{ id: "ADMIN01", name: "Admin User", email: "admin@events.com" }],
    events: [],
    venues: [
      { id: "V001", name: "Convention Center Hall A", city: "San Francisco", capacity: 500 }
    ],
    attendees: [
      { id: "A001", name: "Samira Khan", email: "samira@example.com", phone: "1234567890" }
    ],
    tickets: [],
    wishlist: [],
    notifications: []
  },

  views: {
    admin: {
      dashboard: {
        title: "Organizer Dashboard",
        templateType: "dashboard",
        kpis: [
          { dataKey: "events", label: "Total Events" },
          { dataKey: "attendees", label: "Total Attendees" },
          { dataKey: "tickets", label: "Tickets Sold" }
        ],
        widgets: [{ title: "Upcoming Events", dataKey: "events" }]
      }
    },

    customer: {
      dashboard: {
        title: "Welcome, {userName}!",
        templateType: "dashboard",
        kpis: [
          { dataKey: "myEvents", label: "My Events" },
          { dataKey: "myTickets", label: "My Tickets" }
        ]
      }
    }
  }
};
