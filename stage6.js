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
  }
];

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

function getPriority(notification) {
  const ageHours =
    (Date.now() - new Date(notification.timestamp)) /
    (1000 * 60 * 60);

  return weights[notification.type] * 100 - ageHours;
}

function getTopNotifications(data, n = 10) {
  return data
    .sort((a, b) => getPriority(b) - getPriority(a))
    .slice(0, n);
}

console.log(getTopNotifications(notifications));