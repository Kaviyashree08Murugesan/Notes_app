@echo off
echo Installing backend dependencies...
cd server
call npm install

echo Installing frontend dependencies...
cd ../client
call npm install

echo.
echo Setup complete! Follow these steps to run the app:
echo.
echo 1. Start MongoDB (if not running)
echo 2. In one terminal, go to the 'server' folder and run: npm start
echo 3. In another terminal, go to the 'client' folder and run: npm start
echo.
echo The app will open at http://localhost:3000
pause
