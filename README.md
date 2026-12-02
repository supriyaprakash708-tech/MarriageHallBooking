# 💍 Marriage Hall Booking Management System

A web-based **Marriage Hall Booking Management System** developed using Java and Spring Boot to manage marriage hall bookings efficiently.

The application provides a Royal Gold themed dashboard where users can manage bookings, view booking statistics, search records, generate date-wise reports and download booking details in CSV format.

## ✨ Features

### 📊 Dashboard
- View total bookings.# Marriage Hall Booking Management System

A Maven-based Marriage Hall Booking Management System built with Java 21, Spring Boot 3.3.5, Spring Data JPA, Bean Validation, an embedded H2 database, and a browser-based dashboard.

## Main features

- Create, view, update, delete, and search marriage hall bookings.
- Search by customer name or hall name.
- Prevent duplicate bookings for the same hall and event date.
- Validate customer name, hall name, future event date, hall capacity greater than 50, rent greater than zero, and booking status.
- Dashboard counts for total, pending, confirmed, and cancelled bookings.
- Confirmed booking revenue.
- Date-wise reports using From Date and To Date.
- Date-range report totals, confirmed revenue, most frequently booked hall, and monthly booking chart.
- Download date-wise booking details as a CSV file that opens in Excel.
- Embedded, persistent H2 database. No MySQL server or MySQL Workbench is needed.
- H2 database browser console.

## Requirements

- JDK 21
- Apache Maven 3.9+ (or Maven support in Spring Tools / Eclipse)
- Internet connection on the first Maven build so dependencies can be downloaded

MySQL is not required.

## Import into Spring Tools / Eclipse

1. Extract `MarriageHallBooking_COMPLETE_MAVEN_PROJECT.zip`.
2. Open Spring Tools or Eclipse.
3. Choose **File > Import > Maven > Existing Maven Projects**.
4. Browse to the extracted `MarriageHallBooking` folder.
5. Select the `pom.xml` file and click **Finish**.
6. Right-click the project and select **Maven > Update Project**. If prompted, enable **Force Update**.
7. Open `src/main/java/com/example/marriagehallbooking/MarriageHallBookingApplication.java`.
8. Right-click the file and choose **Run As > Spring Boot App**.
9. Wait until the console displays that Tomcat started on port 8080.
10. Open `http://localhost:8080/` in your browser.

## H2 database details

The application uses an embedded file-based H2 database. The database files are created in the project's `data` folder:

- JDBC URL: `jdbc:h2:file:./data/marriagehallbooking`
- Username: `sa`
- Password: leave blank
- Driver: `org.h2.Driver`

The data is retained when the application is stopped and started again. Do not delete the files in `data` if you want to keep your bookings.

### H2 Console

1. Start the Spring Boot application.
2. Open `http://localhost:8080/h2-console`.
3. Use the JDBC URL `jdbc:h2:file:./data/marriagehallbooking`.
4. Username: `sa`.
5. Password: leave it empty.
6. Click **Connect**.
7. The table name is `MARRIAGEHALLBOOKINGS` (H2 may display it in uppercase).

## Dashboard and date-wise report

The home page displays all-time booking totals and confirmed revenue. In **Date-wise booking performance**:

1. Choose a From Date.
2. Choose a To Date.
3. Click **Generate**.
4. The page displays the bookings scheduled in that date range, status counts, confirmed revenue, the most booked hall, and a monthly booking chart.
5. Click **Download CSV** to download the matching booking rows. The CSV can be opened in Microsoft Excel.

Revenue is calculated only from bookings whose status is `CONFIRMED`. Pending and cancelled bookings are not counted as revenue.

## REST API endpoints

Base URL: `http://localhost:8080/api/bookings`

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/bookings` | Create a booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/{id}` | Get a booking by ID |
| PUT | `/api/bookings/{id}` | Update a booking |
| DELETE | `/api/bookings/{id}` | Delete a booking |
| GET | `/api/bookings/search/customer?name=Rahul` | Search by customer |
| GET | `/api/bookings/search/hall?name=Royal%20Palace` | Search by hall |
| GET | `/api/bookings/search/date-range?startDate=2026-12-01&endDate=2026-12-31` | Get bookings in a date range |
| GET | `/api/bookings/reports/summary?startDate=2026-12-01&endDate=2026-12-31` | Get performance totals and monthly counts |
| GET | `/api/bookings/reports/csv?startDate=2026-12-01&endDate=2026-12-31` | Download date-range CSV |

## Sample POST JSON

Use a future date. Hall capacity must be greater than 50.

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

Allowed booking statuses: `PENDING`, `CONFIRMED`, `CANCELLED`.

## Important notes

- A new H2 database starts empty. Add your own booking records using the dashboard or REST API.
- The same hall cannot be booked twice for the same event date.
- Event dates must be in the future when creating or updating a booking.
- HTTP 409 means a hall/date booking conflict; HTTP 400 means validation or date-range input is invalid; HTTP 404 means a booking ID was not found.
- The H2 database is local to this computer/project folder. It is not a shared online database.
- The browser dashboard loads Bootstrap from a CDN, so the first page load needs internet access for its styling and modal components.

🌐 Live Demo

📸 Screenshots

Add screenshots of your application below.

Home Page
Dashboard
Booking Management
Marriage Hall Directory
Customer Directory
Reports and Analytics

- View pending, confirmed and cancelled bookings.
- Display confirmed booking revenue.
- View upcoming bookings.
- Royal Gold themed dashboard interface.

### 📅 Booking Management
- Add new marriage hall bookings.
- View all booking details.
- Update existing bookings.
- Delete bookings.
- Search bookings by customer name.
- Search bookings by hall name.
- Filter bookings by event date range.

### 🏛️ Marriage Hall Directory
- View halls based on existing booking records.
- Display booking count for each hall.
- View hall capacity.
- View confirmed revenue generated by each hall.

### 👥 Customer Directory
- View customers from booking records.
- Display customer booking count.
- View halls booked by each customer.
- View the customer's latest event date.

### 📈 Reports and Analytics
- Generate date-wise booking reports.
- Filter bookings using From Date and To Date.
- View total bookings for a selected period.
- View confirmed, pending and cancelled booking counts.
- Calculate confirmed booking revenue.
- Identify the most frequently booked hall.
- Display monthly booking statistics.
- Download booking details as a CSV file that can be opened in Microsoft Excel.

### ✅ Booking Validation
- Customer name is required.
- Hall name is required.
- Event date must be in the future.
- Hall capacity must be greater than 50.
- Rent amount must be greater than zero.
- Booking status is required.
- Prevent duplicate bookings for the same hall and event date.
- Display appropriate error messages for invalid booking details.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot 3.3.5 | Application framework |
| Spring MVC | REST API development |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| H2 Database | Persistent database |
| Bean Validation | Booking validation |
| HTML5 | Web page structure |
| CSS3 | Styling and Royal Gold theme |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive layout and UI components |
| Maven | Project and dependency management |

## 🏗️ Project Architecture

The application follows a layered architecture:

- **Controller Layer:** Handles HTTP requests and REST API endpoints.
- **Service Layer:** Contains booking management logic, validation and report calculations.
- **Repository Layer:** Performs database operations using Spring Data JPA.
- **Entity Layer:** Represents booking information in the database.
- **DTO Layer:** Transfers report summary and monthly booking information.
- **Frontend:** Provides the interactive Royal Gold dashboard using HTML, CSS, JavaScript and Bootstrap.

## 📋 Booking Details

The system manages the following booking information:

| Field | Description |
|---|---|
| Booking ID | Unique booking identifier |
| Customer Name | Name of the customer |
| Hall Name | Name of the marriage hall |
| Event Date | Scheduled event date |
| Hall Capacity | Maximum hall capacity |
| Rent Amount | Booking rent |
| Booking Status | Pending, Confirmed or Cancelled |

### Booking Status

- `PENDING` – Booking request is awaiting confirmation.
- `CONFIRMED` – Booking is confirmed.
- `CANCELLED` – Booking has been cancelled.

## 🗄️ Database

The application uses a **file-based H2 Database** for storing booking records.

Database table:

`MarriageHallBookings`

The database is stored in the project's `data` directory and persists when the application is stopped and restarted.

No separate MySQL installation or MySQL Workbench is required.

## 🚀 Getting Started

### Prerequisites

Install the following software:

- Java Development Kit (JDK) 21
- Apache Maven 3.9 or above
- Spring Tools Suite (STS), Eclipse or IntelliJ IDEA
- Web browser

An internet connection is required for the first Maven build to download dependencies.

### Run the Project Using Spring Tools Suite

1. Right-click the project and select **Maven → Update Project**.
2. Open the main application class:

   `MarriageHallBookingApplication.java`

3. Right-click the file and select **Run As → Spring Boot App**.
4. Wait until the application starts successfully on port `8080`.

Open the application in your browser:

`http://localhost:8080/`

## ⚙️ Database Configuration

The application uses the following H2 database configuration:

| Property | Value |
|---|---|
| Database | H2 |
| JDBC URL | `jdbc:h2:file:./data/marriagehallbooking` |
| Username | `sa` |
| Password | Leave blank |
| Driver | `org.h2.Driver` |

### H2 Database Console

The H2 console is available at:

`http://localhost:8080/h2-console`

Use the following connection details:

- JDBC URL: `jdbc:h2:file:./data/marriagehallbooking`
- Username: `sa`
- Password: Leave blank

Click **Connect** to access the database.

## 🔗 REST API Endpoints

Base URL:

`http://localhost:8080/api/bookings`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create a new booking |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/{id}` | Get booking by ID |
| PUT | `/api/bookings/{id}` | Update an existing booking |
| DELETE | `/api/bookings/{id}` | Delete a booking |
| GET | `/api/bookings/search/customer?name=Rahul` | Search bookings by customer name |
| GET | `/api/bookings/search/hall?name=Royal%20Palace` | Search bookings by hall name |
| GET | `/api/bookings/search/date-range?startDate=2026-12-01&endDate=2026-12-31` | Filter bookings by date range |
| GET | `/api/bookings/reports/summary?startDate=2026-12-01&endDate=2026-12-31` | Get booking report summary |
| GET | `/api/bookings/reports/csv?startDate=2026-12-01&endDate=2026-12-31` | Download booking report as CSV |

## 📝 Sample Booking Request

### POST `/api/bookings`

Example JSON request:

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

**Note:** Use a future event date. Hall capacity must be greater than 50, and rent must be greater than zero.

## 📊 Report Calculation

The report provides booking statistics for the selected date range.

- Total bookings
- Confirmed bookings
- Pending bookings
- Cancelled bookings
- Confirmed revenue
- Most booked hall
- Monthly booking count

**Revenue is calculated only from confirmed bookings.** Pending and cancelled bookings are excluded from confirmed revenue.

## 📁 Project Structure

```text
MarriageHallBooking/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/marriagehallbooking/
│       │       ├── controller/
│       │       ├── service/
│       │       ├── repository/
│       │       ├── entity/
│       │       ├── dto/
│       │       ├── exception/
│       │       └── MarriageHallBookingApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── css/
│           │   └── js/
│           └── application.properties
│
├── data/
├── pom.xml
└── README.md
```

## 🌐 Live Demo

Add your deployed application link here after deployment.

**Live Website:** [Add your deployed link here]

## 📸 Screenshots

Add screenshots of your application below.

### Home Page
<!-- Add your Home Page screenshot here -->

### Dashboard
<!-- Add your Dashboard screenshot here -->

### Booking Management
<!-- Add your Booking Management screenshot here -->

### Marriage Hall Directory
<!-- Add your Marriage Hall Directory screenshot here -->

### Customer Directory
<!-- Add your Customer Directory screenshot here -->

### Reports and Analytics
<!-- Add your Reports screenshot here -->

## 🔮 Future Enhancements

- User authentication and role-based access.
- Online payment integration.
- Email and SMS booking notifications.
- Advanced hall availability calendar.
- Cloud database integration.

