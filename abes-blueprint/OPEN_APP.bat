@echo off
title ABES Blueprint
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or not added to PATH.
  echo Please install Node.js, then run this file again.
  pause
  exit /b 1
)
node server.mjs
pause
