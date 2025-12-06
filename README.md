Project Overview: CUSTOMER SUPPORT TICKET PREDICTOR

This project is a Customer Support Ticket Predictor built using Java, Spring Boot, MongoDB, React, and Tailwind CSS.
The purpose of the application is to help support teams automatically identify the priority level of incoming support tickets. 
Users can enter a ticket title and description from the frontend, and the backend predicts whether the ticket priority is HIGH, MEDIUM, or LOW. 
The prediction is done using simple Java Data Structures like HashMap and ArrayList, where specific keywords are given importance and a score is calculated based on the user's input.
The backend stores all tickets in a MongoDB database and provides APIs to save and retrieve ticket data.
The frontend displays a clean, light, and colorful professional interface where users can submit tickets and view previous submissions. 
This project demonstrates how to build a full-stack application, connect a frontend and backend, use Java for business logic, and integrate MongoDB for data storage. It is simple to run, easy to understand, and ideal for learning full-stack Java development.
--------------------------------------------------------------------------------------------------
Frontend Implementation
--------------------------------------------------------------------------------------------------
The frontend is built using React, Vite, and Tailwind CSS. It provides a clean and simple UI where users can enter a ticket title and description. When the user submits the form, the frontend sends the data to the backend API and displays the predicted priority. It also shows a list of previously submitted tickets. Tailwind is used for styling, and the UI updates automatically using React state.

✅ Steps to run the Frontend Commands :
 i. Go to the frontend folder
    cd frontend

 ii.Install dependencies:
    npm install

 iii.Run the project:
    npm run dev

 iv.Open the app in browser at:
    http://localhost:5173

![alt text](frontend image.png)


--------------------------------------------------------------------------------------------------
Backend Implementation
--------------------------------------------------------------------------------------------------
The backend is built using Java and Spring Boot. It provides REST APIs to create and fetch support tickets. The priority prediction is done using Java Data Structures like HashMap and ArrayList, where keywords are scored to determine whether a ticket is HIGH, MEDIUM, or LOW priority. Spring Data MongoDB is used to store the tickets in a MongoDB database. The backend exposes endpoints for predicting priority and retrieving all saved tickets.

✅ steps to run the Backend Commands:

i.Go to backend folder:
  cd backend

ii.Run the backend using Maven Wrapper (PowerShell / VS Code):
  .\mvnw.cmd spring-boot:run

iii.Backend starts on:
    http://localhost:9090

    ![alt text](<backend image.JPG>)
