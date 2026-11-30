# Marriage Hall Booking Management System

A fresh Spring Boot REST API project built with Maven, Java 21, Spring Data JPA, Bean Validation and MySQL.

## Requirements
- JDK 21
- Apache Maven 3.9+
- MySQL Server 8+
- Spring Tools for Eclipse / Eclipse IDE

## Configure MySQL
1. Start MySQL.
2. Open MySQL Workbench and run: `CREATE DATABASE marriage_hall_booking;`
3. Open `src/main/resources/application.properties` and replace `YOUR_MYSQL_PASSWORD` with your MySQL root password.

Hibernate creates/updates the `MarriageHallBookings` table on first run (`ddl-auto=update`).

## Import into Spring Tools
1. Extract `MarriageHallBooking.zip`.
2. In Spring Tools choose **File > Import > Maven > Existing Maven Projects**.
3. Browse to the extracted `MarriageHallBooking` folder, select `pom.xml`, and click **Finish**.
4. Right-click project > **Maven > Update Project**.
5. Run `MarriageHallBookingApplication.java` as **Spring Boot App**.

## REST endpoints
Base URL: `http://localhost:8080/api/bookings`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/bookings` | Create booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/{id}` | Get booking by ID |
| PUT | `/api/bookings/{id}` | Update booking |
| DELETE | `/api/bookings/{id}` | Delete booking |
| GET | `/api/bookings/search/customer?name=Rahul` | Search customer |
| GET | `/api/bookings/search/hall?name=Royal Palace` | Search hall |
| GET | `/api/bookings/search/date-range?startDate=2026-12-01&endDate=2026-12-31` | Search date range |

## Sample POST JSON
Use a future date and a hall capacity greater than 50.

```json
{
  "customerName": "Rahul Sharma",
  "hallName": "Royal Palace",
  "eventDate": "2027-02-25",
  "hallCapacity": 500,
  "rentAmount": 75000.00,
  "bookingStatus": "PENDING"
}
```

## Validations and rules
- Customer name and hall name are required.
- Event date must be in the future.
- Hall capacity must be greater than 50.
- Rent amount must be greater than zero.
- The same hall cannot be booked twice on the same event date.
- Duplicate booking returns HTTP 409; invalid input returns HTTP 400; missing booking returns HTTP 404.

## Notes
- This is a new Maven project, not a copy of an uploaded/existing project.
- The project is configured for Java 21 and MySQL. It does not use H2.
- Change the database username/password in `application.properties` to match your local MySQL setup.


## Web page
The website is included under `src/main/resources/static/`.
After starting the Spring Boot application, open http://localhost:8080/.

The web page uses the existing REST API at `/api/bookings`.

## MySQL configuration
Open `src/main/resources/application.properties` and set:
- `spring.datasource.url` to your existing database URL
- `spring.datasource.username` to your MySQL username
- `spring.datasource.password` to your own MySQL password

Do not share your database password.
