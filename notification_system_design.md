# Stage 1 – REST API Design

## Core Actions
- Create Notification
- Get Notifications
- Get Unread Notifications
- Mark Notification as Read
- Delete Notification

### POST /notifications

Request:
json
{
  "studentId": 1042,
  "type": "Placement",
  "message": "TCS Hiring",
  "priority": "High"
}


Response:
json
{
  "notificationId": "12345",
  "status": "created"
}


### GET /notifications/{studentId}

Response:
json
{
  "notifications": []
}


### PATCH /notifications/{notificationId}/read

Response:
json
{
  "status": "success"
}


### Real-Time Notifications
Use WebSockets for instant notification delivery.

# Stage 2 – Database Design

## Database Choice
PostgreSQL

## Tables

### Students
sql
CREATE TABLE students(
 id SERIAL PRIMARY KEY,
 name VARCHAR(100),
 email VARCHAR(100)
);

### Notifications
sql
CREATE TABLE notifications(
 id UUID PRIMARY KEY,
 student_id INT,
 type VARCHAR(50),
 message TEXT,
 is_read BOOLEAN DEFAULT FALSE,
 created_at TIMESTAMP
);

## Scaling Problems
- Large notification volume
- Slow reads
- High storage requirements

## Solutions
- Indexing
- Partitioning
- Archiving old records
- Read replicas

# Stage 3 – Query Optimization

Original Query:

sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;


## Why Slow?

- Full table scan
- Large dataset
- Sorting cost

## Better Index

sql
CREATE INDEX idx_student_read_created
ON notifications(studentID,isRead,createdAt DESC);


## Complexity

Before:
O(N log N)

After:
O(log N)

## Should We Index Every Column?

No.

Reasons:
- Increased storage
- Slower inserts/updates
- Maintenance overhead

# Stage 4 – Performance Improvements

## Recommended Strategies

### Pagination

sql
LIMIT 20 OFFSET 0


### Caching

Use Redis for unread notifications.

### Read Replicas

Distribute read traffic.

### WebSockets

Avoid polling.

### Database Partitioning

Partition by creation date.

## Trade-Offs

| Strategy | Advantage | Disadvantage |
|-----------|-----------|-------------|
| Redis | Fast reads | Extra memory |
| Replicas | Scale reads | Replication lag |
| Partitioning | Faster queries | More complexity |

# Stage 5 – Notify All Design

## Problems in Existing Approach

- Sequential execution
- Slow
- Failure stops processing
- Not scalable

## Better Architecture

HR
↓
Notification Service
↓
Message Queue (RabbitMQ/Kafka)
↓
Workers
↓
Email Service / Push Service

## Revised Pseudocode

python
create_notification_job()

publish_to_queue(job)

worker():
    save_notification()
    send_email()
    push_notification()

## Handling Failures

- Retry mechanism
- Dead-letter queue
- Idempotent processing

## Benefits

- Scalable
- Reliable
- Fault tolerant
- Faster processing