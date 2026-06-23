# Stage 1 – REST API Design

## Core Actions Supported

1. Create Notification
2. Get All Notifications
3. Get Unread Notifications
4. Mark Notification as Read
5. Delete Notification

---

## Create Notification

### POST /api/v1/notifications

### Request

```json
{
  "studentId": 1042,
  "type": "Placement",
  "message": "TCS is hiring for Software Engineer roles.",
  "priority": "High"
}
```

### Response

```json
{
  "notificationId": "12345",
  "status": "created"
}
```

---

## Get Notifications

### GET /api/v1/notifications/{studentId}

### Response

```json
{
  "notifications": [
    {
      "notificationId": "12345",
      "type": "Placement",
      "message": "TCS is hiring",
      "isRead": false,
      "createdAt": "2026-06-23T10:00:00Z"
    }
  ]
}
```

---

## Get Unread Notifications

### GET /api/v1/notifications/{studentId}/unread

### Response

```json
{
  "count": 5,
  "notifications": []
}
```

---

## Mark Notification as Read

### PATCH /api/v1/notifications/{notificationId}/read

### Response

```json
{
  "status": "success"
}
```

---

## Delete Notification

### DELETE /api/v1/notifications/{notificationId}

### Response

```json
{
  "status": "deleted"
}
```

---

## Real-Time Notification Mechanism

WebSockets are recommended for real-time notification delivery.

Benefits:

* Instant notification delivery
* Reduced server polling
* Lower network overhead
* Better user experience

---

# Stage 2 – Database Design

## Database Choice

PostgreSQL

### Reason for Selection

* Strong ACID compliance
* Excellent indexing support
* Reliable transaction management
* Supports large-scale datasets
* Easy horizontal scaling using replicas

---

## Database Schema

### Students Table

```sql
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE
);
```

### Notifications Table

```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY,
    student_id INT REFERENCES students(id),
    type VARCHAR(50),
    message TEXT,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## Scaling Challenges

* Millions of notifications
* Increased storage usage
* Slow query performance
* Heavy read traffic

---

## Scaling Solutions

1. Composite Indexing
2. Table Partitioning
3. Read Replicas
4. Archiving Old Notifications
5. Redis Caching

---

# Stage 3 – Query Optimization

## Original Query

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;
```

---

## Why Is It Slow?

* Full table scans
* Sorting large result sets
* No suitable index

---

## Optimized Index

```sql
CREATE INDEX idx_student_read_created
ON notifications(studentID, isRead, createdAt DESC);
```

---

## Complexity Analysis

### Before Optimization

```text
O(N log N)
```

### After Optimization

```text
O(log N)
```

---

## Should Every Column Be Indexed?

No.

Reasons:

* Increased storage consumption
* Slower INSERT operations
* Slower UPDATE operations
* Additional maintenance overhead

Indexes should only be created for frequently queried columns.

---

## Query to Find Placement Notifications in Last 7 Days

```sql
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL '7 days';
```

---

# Stage 4 – Performance Improvements

## Recommended Strategies

### Pagination

```sql
SELECT *
FROM notifications
LIMIT 20 OFFSET 0;
```

### Redis Caching

Store frequently accessed unread notifications.

### Read Replicas

Distribute read traffic across multiple database instances.

### WebSockets

Eliminate repeated polling requests.

### Database Partitioning

Partition notifications based on creation date.

---

## Trade-Off Analysis

| Strategy      | Advantages         | Disadvantages          |
| ------------- | ------------------ | ---------------------- |
| Redis         | Very fast reads    | Additional memory cost |
| Read Replicas | Read scalability   | Replication lag        |
| Partitioning  | Faster queries     | Operational complexity |
| WebSockets    | Real-time delivery | Persistent connections |

---

# Stage 5 – Notify All Design

## Problems With Existing Approach

* Sequential execution
* Slow processing
* Single point of failure
* Poor scalability
* Difficult recovery after partial failures

---

## Improved Architecture

```text
HR Portal
    ↓
Notification Service
    ↓
Message Queue (Kafka / RabbitMQ)
    ↓
Worker Services
    ↓
Email Service + Push Notification Service
```

---

## Revised Pseudocode

```python
create_notification_job()

publish_to_queue(job)

worker():
    save_notification()
    send_email()
    push_notification()
```

---

## Failure Handling

* Retry Mechanism
* Dead Letter Queue (DLQ)
* Idempotent Processing
* Monitoring and Alerting

---

## Benefits

* Highly Scalable
* Fault Tolerant
* Reliable Delivery
* Faster Processing
* Easier Recovery

```
```
