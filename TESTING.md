# Testing Instructions

Since the environment does not have Node.js installed locally, you can run the tests using Docker or after installing Node.js.

## Option 1: Running Tests via Docker
1.  Ensure Docker Desktop is running.
2.  Build and run the server container in test mode:
    ```bash
    docker-compose run server npm test
    ```

## Option 2: Running Tests Locally (Requires Node.js)
1.  Navigate to the server directory:
    ```bash
    cd reengineered-pos/server
    ```
2.  Install dependencies (including dev dependencies):
    ```bash
    npm install
    ```
3.  Run the test suite:
    ```bash
    npm test
    ```

## Test Coverage
The suite covers the following modules to ensure **configurable and testable modular design**:
*   **Auth Module** (`tests/auth.test.js`):
    *   Registers a new user (mocks DB save).
    *   Logs in a user (validates password hashing mock).
*   **POS Module** (`tests/pos.test.js`):
    *   Fetches product list.
    *   Processes sales with stock deduction logic.
    *   Validates error handling for insufficient stock.
