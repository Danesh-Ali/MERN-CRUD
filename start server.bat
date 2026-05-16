@echo off
title CRUD Project Starter

echo Starting Backend...
start cmd /k "cd /d F:\Typscript\CRUD\server && pnpm start"

timeout /t 2 >nul

echo Starting Frontend...
start cmd /k "cd /d F:\Typscript\CRUD\client && pnpm run dev"

echo Done!
pause