javascript
const notifications = [
  {
    id: 1,
    type: "Placement",
    message: "TCS Hiring",
    timestamp: "2026-06-22T10:00:00"
  },
  {
    id: 2,
    type: "Result",
    message: "Semester Result",
    timestamp: "2026-06-23T08:00:00"
  },
  {
    id: 3,
    type: "Event",
    message: "Hackathon",
    timestamp: "2026-06-20T09:00:00"
  },
  {
    id: 4,
    type: "Placement",
    message: "Infosys Recruitment",
    timestamp: "2026-06-23T09:00:00"
  },
  {
    id: 5,
    type: "Event",
    message: "AI Workshop",
    timestamp: "2026-06-21T11:00:00"
  }
];

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function calculatePriority(notification) {
  const typeWeight = weights[notification.type] || 0;

  const ageInHours =
    (Date.now() - new Date(notification.timestamp).getTime()) /
    (1000 * 60 * 60);

  const recencyScore = Math.max(0, 100 - ageInHours);

  return typeWeight * 100 + recencyScore;
}

function getTopNotifications(notifications, n = 10) {
  return notifications
    .map(notification => ({
      ...notification,
      priority: calculatePriority(notification)
    }))
    .sort((a, b) => b.priority - a.priority)
    .slice(0, n);
}

const topNotifications = getTopNotifications(notifications, 10);

console.log("Top Priority Notifications:");
console.log(topNotifications);
