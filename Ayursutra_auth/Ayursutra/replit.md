# AyurSutra Patient Management System

## Overview
A comprehensive React-based patient management system for Ayurveda/Panchakarma practitioners and patients. This modern, professional application provides role-based access for both practitioners and patients with a calming, patient-centric approach.

## Project Architecture
- **Frontend Framework**: React 18 with Vite
- **UI Components**: Radix UI with Tailwind CSS
- **Routing**: React Router DOM
- **Charts/Analytics**: Recharts
- **Build Tool**: Vite
- **Port**: 5000 (configured for Replit environment)

## Key Features
- Role-based authentication (Patient/Practitioner)
- Patient dashboard with session tracking
- Practitioner dashboard with patient management
- Schedule management
- Analytics and reporting
- Ayurveda chatbot integration
- Progress visualization
- Communication and messaging
- Document management
- Notifications system

## Development Setup
- Node.js 20 with npm
- All dependencies installed with `--legacy-peer-deps` due to date-fns version conflicts
- Vite configured for Replit proxy environment (allowedHosts: true, host: 0.0.0.0)

## Current State
- ✅ Project successfully imported and configured for Replit
- ✅ Dependencies installed and working (resolved conflicts with --legacy-peer-deps)
- ✅ Development server running on port 5000
- ✅ Workflow configured for frontend development
- ✅ Tailwind CSS v4 properly configured with custom design system
- ✅ Beautiful login interface with AyurSutra branding matches design specifications
- ✅ Deployment configuration set for production (autoscale)

## Recent Changes
- 2025-09-22: Initial import and Replit environment setup
  - Configured Vite for Replit's proxy environment (allowedHosts: true, host: 0.0.0.0:5000)
  - Set up workflow for development server
  - Resolved dependency conflicts with legacy peer deps
  - Fixed CSS import conflicts by removing compiled index.css
  - Configured deployment with build and preview commands
  - Verified beautiful UI design matches provided specifications

## User Preferences
- Clean, professional medical interface
- Role-based access control
- Modern React patterns with functional components