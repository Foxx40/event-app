


// Event type interface
export interface Event {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
}

// Events array of data
export const events: Event[] = [
  {
    title: "Event 1",
    image: "/images/event1.png",
    slug: "event-1",
    location: "location1",
    date: "2025-10-15",
    time: "10:00"
  },
  {
    title: "Event 2",
    image: "/images/event2.png",
    slug: "event-2",
    location: "location2",
    date: "2025-10-16",
    time: "11:00"
  },
  {
    title: "Event 3",
    image: "/images/event3.png",
    slug: "event-3",
    location: "location3",
    date: "2025-10-17",
    time: "12:00"
  },
  {
    title: "Event 4",
    image: "/images/event4.png",
    slug: "event-4",
    location: "location4",
    date: "2025-10-18",
    time: "13:00"
  },
  {
    title: "Event 5",
    image: "/images/event5.png",
    slug: "event-5",
    location: "location5",
    date: "2025-10-19",
    time: "14:00"
  }
];