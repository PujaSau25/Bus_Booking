-- ===========================================
-- ONLINE BUS BOOKING SYSTEM DATABASE
-- MySQL 8.x
-- ===========================================

CREATE DATABASE bus_booking;
USE bus_booking;

-- ===========================================
-- USERS
-- ===========================================

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(15) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('USER','ADMIN') DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================================
-- BUSES
-- ===========================================

CREATE TABLE buses (
    bus_no VARCHAR(20) PRIMARY KEY,
    operator_name VARCHAR(100) NOT NULL,
    bus_type ENUM(
        'AC Sleeper',
        'Non AC Sleeper',
        'AC Seater',
        'Non AC Seater',
        'Volvo',
        'Luxury'
    ) NOT NULL,
    total_seats INT NOT NULL CHECK (total_seats > 0)
);

-- ===========================================
-- ROUTES
-- ===========================================

CREATE TABLE routes (
    route_id INT AUTO_INCREMENT PRIMARY KEY,
    origin VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    distance_km DECIMAL(8,2) NOT NULL,
    fare DECIMAL(10,2) NOT NULL
);

-- ===========================================
-- SCHEDULES
-- ===========================================

CREATE TABLE schedules (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,

    bus_no VARCHAR(20),

    route_id INT,

    departure_date DATE NOT NULL,

    departure_time TIME NOT NULL,

    arrival_time TIME NOT NULL,

    available_seats INT NOT NULL,

    FOREIGN KEY (bus_no)
        REFERENCES buses(bus_no)
        ON UPDATE CASCADE
        ON DELETE CASCADE,

    FOREIGN KEY (route_id)
        REFERENCES routes(route_id)
        ON UPDATE CASCADE
        ON DELETE CASCADE
);

-- ===========================================
-- PASSENGERS
-- ===========================================

CREATE TABLE passengers (

    passenger_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT,

    full_name VARCHAR(100) NOT NULL,

    gender ENUM('Male','Female','Other'),

    age INT NOT NULL,

    phone VARCHAR(15),

    email VARCHAR(100),

    FOREIGN KEY(user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- ===========================================
-- BOOKINGS
-- ===========================================

CREATE TABLE bookings (

    booking_id INT AUTO_INCREMENT PRIMARY KEY,

    schedule_id INT,

    passenger_id INT,

    seat_number VARCHAR(10),

    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    booking_status ENUM(
        'Booked',
        'Cancelled'
    ) DEFAULT 'Booked',

    UNIQUE(schedule_id, seat_number),

    FOREIGN KEY(schedule_id)
        REFERENCES schedules(schedule_id)
        ON DELETE CASCADE,

    FOREIGN KEY(passenger_id)
        REFERENCES passengers(passenger_id)
        ON DELETE CASCADE
);

-- ===========================================
-- PAYMENTS
-- ===========================================

CREATE TABLE payments (

    payment_id INT AUTO_INCREMENT PRIMARY KEY,

    booking_id INT,

    amount DECIMAL(10,2),

    payment_mode ENUM(
        'UPI',
        'Card',
        'Net Banking',
        'Cash'
    ),

    payment_status ENUM(
        'Pending',
        'Success',
        'Failed'
    ) DEFAULT 'Pending',

    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(booking_id)
        REFERENCES bookings(booking_id)
        ON DELETE CASCADE
);

-- ===========================================
-- FEEDBACK
-- ===========================================

CREATE TABLE feedback (

    feedback_id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT,

    message TEXT,

    rating INT CHECK(rating BETWEEN 1 AND 5),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY(user_id)
        REFERENCES users(user_id)
        ON DELETE CASCADE
);

-- ===========================================
-- SAMPLE ADMIN
-- Password should be replaced later with bcrypt hash
-- ===========================================

INSERT INTO users
(full_name,email,phone,password,role)
VALUES
(
'Administrator',
'admin@bus.com',
'9999999999',
'admin123',
'ADMIN'
);

-- ===========================================
-- SAMPLE BUSES
-- ===========================================

INSERT INTO buses VALUES
('WB1001','Green Line','AC Sleeper',40),
('WB1002','Royal Travels','Volvo',36),
('WB1003','Express Travels','AC Seater',45),
('WB1004','Night Rider','Luxury',30);

-- ===========================================
-- SAMPLE ROUTES
-- ===========================================

INSERT INTO routes
(origin,destination,distance_km,fare)
VALUES
('Kolkata','Durgapur',170,350),
('Kolkata','Siliguri',560,1200),
('Kolkata','Asansol',210,450),
('Kolkata','Malda',350,700);

-- ===========================================
-- SAMPLE SCHEDULES
-- ===========================================

INSERT INTO schedules
(
bus_no,
route_id,
departure_date,
departure_time,
arrival_time,
available_seats
)
VALUES

('WB1001',1,'2026-07-10','07:00:00','11:00:00',40),

('WB1002',2,'2026-07-10','20:00:00','06:00:00',36),

('WB1003',3,'2026-07-11','08:30:00','13:00:00',45),

('WB1004',4,'2026-07-11','22:00:00','05:00:00',30);

-- ===========================================
-- USEFUL QUERIES
-- ===========================================

-- All buses

SELECT * FROM buses;

-- Search buses by route

SELECT
b.bus_no,
b.operator_name,
r.origin,
r.destination,
r.fare,
s.departure_date,
s.departure_time,
s.available_seats

FROM schedules s

JOIN buses b
ON s.bus_no=b.bus_no

JOIN routes r
ON s.route_id=r.route_id;

-- Buses having at least 5 seats

SELECT *
FROM schedules
WHERE available_seats>=5;

-- Fare Details

SELECT
origin,
destination,
fare
FROM routes;

-- Operator Name

SELECT DISTINCT
operator_name
FROM buses;

-- ===========================================
-- END
-- ===========================================
ALTER TABLE bookings
ADD CONSTRAINT unique_passenger_schedule
UNIQUE (schedule_id, passenger_id);
-- UNIQUE(schedule_id, seat_number); 