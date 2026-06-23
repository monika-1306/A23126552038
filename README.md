# Campus Notification Platform

## Overview

This project contains:

1. Logging Middleware
2. Vehicle Maintenance Scheduler Microservice
3. Notification System Design (Stage 1–5)
4. Priority Notification System (Stage 6)

## Technologies Used

* Node.js
* Express.js
* Axios
* JavaScript

## APIs

### GET /vehicles

Returns vehicle information.

### GET /depots

Returns depot information.

### GET /schedule/:depotId

Returns optimal maintenance schedule for vehicles using Knapsack Algorithm.

## Logging Middleware

A reusable middleware that sends logs to the AffordMed logging service.

## Stage 6

Implements priority-based notification ranking where:

Placement > Result > Event

and recent notifications receive higher priority.

## How to Run

Install dependencies:

npm install

Run server:

node server.js
