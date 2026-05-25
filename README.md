# Book Club 📚

A modern web application built for book enthusiasts to discover, discuss, and track their reading journey. Built with a robust Laravel backend and a dynamic React front-end powered by Inertia.js.

## 🌟 Features

*   **User Authentication:** Secure login and registration powered by Laravel Breeze and Sanctum.
*   **Book Management:** Browse, add, and manage a collection of books.
*   **Reading Lists:** Users can create and manage their personal reading lists to track what they want to read next.
*   **Reviews & Ratings:** Share your thoughts and rate the books you've read.
*   **Discussions:** Participate in book-related discussions and engage with other readers.
*   **User Profiles:** Manage your account settings and view your reading activity.

## 💻 Tech Stack

*   **Backend:** [Laravel 12](https://laravel.com/) (PHP ^8.2)
*   **Frontend:** [React 18](https://reactjs.org/), [Inertia.js](https://inertiajs.com/)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) & Headless UI
*   **Icons & Animations:** Lucide React, Framer Motion
*   **Bundler:** [Vite](https://vitejs.dev/)
*   **Database:** SQLite (default for development), configurable to MySQL/PostgreSQL.

## 🚀 Prerequisites

Make sure you have the following installed on your local machine:
*   [PHP](https://www.php.net/) >= 8.2
*   [Composer](https://getcomposer.org/)
*   [Node.js](https://nodejs.org/) & NPM

## 🛠️ Installation & Setup

Follow these steps to get your development environment set up:

1.  **Clone the repository (if applicable) or navigate to the project directory:**
    ```bash
    cd book-club
    ```

2.  **Install PHP dependencies:**
    ```bash
    composer install
    ```

3.  **Install Node.js dependencies:**
    ```bash
    npm install
    ```

4.  **Set up environment variables:**
    Copy the example environment file and create your own `.env` file.
    ```bash
    cp .env.example .env
    ```

5.  **Generate application key:**
    ```bash
    php artisan key:generate
    ```

6.  **Run database migrations:**
    This will create the necessary database (default is `database/database.sqlite`) and run the migrations.
    ```bash
    php artisan migrate
    ```

7.  **Start the development servers:**
    You can use the built-in composer script to run both the Laravel server and Vite development server concurrently:
    ```bash
    composer run dev
    ```
    Alternatively, you can run them in separate terminals:
    ```bash
    php artisan serve
    ```
    ```bash
    npm run dev
    ```

8.  **Access the application:**
    Open your browser and navigate to `http://localhost:8000`.

## 📂 Project Structure

A quick look at the core structure of the application:
*   `app/Models/`: Contains the Eloquent models (`Book`, `User`, `Review`, `Discussion`, `ReadingList`, `Meeting`).
*   `app/Http/Controllers/`: Contains the application logic for various features.
*   `resources/js/`: Contains all React components, pages, and Inertia setup.
*   `routes/web.php`: Defines the web routes for the application.
*   `database/migrations/`: Contains the database schema definitions.

## 📝 License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT). This project inherits the open-source nature of its foundation.