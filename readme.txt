BORDERLANDS 4 VAULT HUNTER HUB

1. PROJECT DESCRIPTION

Borderlands 4 Vault Hunter Hub is a fan-made web application that allows users to browse weapons, view Vault Hunters and create and manage their own character builds.

The website uses a MySQL database to store weapons, user accounts and builds.

2. GITHUB REPOSITORY

https://github.com/karnitM/borderlands4-vault-hunter-hub

3. TECHNOLOGIES USED

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- MySQL
- MySQL2
- Express Session
- Bcrypt
- Dotenv

4. SOFTWARE REQUIREMENTS

- Node.js and npm
- MySQL Server 8.0
- MySQL Workbench
- A web browser

5. DATABASE SETUP

1. Start MySQL Server and open MySQL Workbench.
2. Connect to the local MySQL server.
3. Open the supplied borderlands4_hub.sql file.
4. Execute the SQL script to create and populate the database.

The database contains three tables:

- users: Stores registered user accounts.
- weapons: Stores weapon information.
- builds: Stores character builds and their associated user IDs.

The database includes 15 weapons and sample test data.

Note: Importing the SQL file replaces existing tables with the same names in the borderlands4_hub database.

6. CONFIGURATION

Create a file called .env in the main project folder if one does not already exist.

Add the following variables:

DB_PASSWORD=your_mysql_password

SESSION_SECRET=your_long_random_session_secret

Replace the values with your own configuration details.

The database connection is configured in app/config/mysql.js.

Default connection settings:

- Host: localhost
- User: root
- Port: 3306
- Database: borderlands4_hub

These settings can be changed if required.

7. INSTALLATION

Open a terminal in the main project folder and run:

npm install

This installs the dependencies listed in package.json.

8. RUNNING THE APPLICATION

Start the server by running:

node server.js

Open a web browser and visit:

http://localhost:3000

Make sure MySQL Server is running before starting the application.

9. MAIN FEATURES

- Responsive website with mobile navigation.
- Vault Hunter catalogue and character details.
- Database-driven weapon catalogue.
- Individual weapon details.
- Advanced weapon search, filtering and sorting.
- User registration, login and logout.
- Public character builds.
- Private My Builds page.
- Creating, viewing, editing and deleting builds.
- Session-based authentication.
- Password hashing using bcrypt.
- Parameterised SQL queries.
- Build ownership and protected routes.
- Asynchronous communication with the REST API.

Users can register a new account through the website to access private features and manage their own builds.

10. PROJECT STRUCTURE

- app/config: Database configuration.
- app/controller: REST API routes and application logic.
- app/model: Database queries.
- CSS: Website styling.
- JS: Client-side JavaScript.
- Images: Weapon images, character images and icons.
- HTML files: Website pages.
- server.js: Main Express server.
- package.json: Project dependencies.
- borderlands4_hub.sql: Database structure and data.

11. ACKNOWLEDGEMENTS

Lootlemon:
https://www.lootlemon.com/

Used for weapon information, images, elemental icons and inspiration for the weapon catalogue layout.

Borderlands:
https://borderlands.2k.com/

Borderlands characters, weapons and artwork belong to their respective owners.

This website was created for educational purposes.

12. KNOWN LIMITATIONS

The website currently contains 15 weapons. Some weapon statistics are missing and are displayed as "Not available".

Users may need to log in again after the server is restarted.