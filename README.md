# KLIK Admin Panel

## Overview
KLIK Admin Panel is a React-based administrative interface that provides tools for managing user relationships and follows within the platform. The application features a modern Material-UI interface and offers powerful user management capabilities.

## Features
- User search and selection functionality
- Bulk follow/follower management
- Real-time follower and following status tracking
- User avatar visualization
- Responsive design for various screen sizes
- Interactive slider for selecting user counts
- Snackbar notifications for operation feedback

## Tech Stack
- React.js
- Material-UI (MUI)
- React Router
- RESTful APIs

## Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn package manager

## Installation
1. Clone the repository:
```bash
git clone [repository-url]
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

## Project Structure
- `/src/app/views/admin` - Admin panel views
- `/src/app/components` - Reusable components
- `/src/app/common` - Common utilities and API calls
- `/src/app/utils` - Utility functions

## Key Components
- `GiveFollow.jsx` - Main component for managing user follows
- `SimpleLoadingDialog` - Loading indicator for async operations
- `Breadcrumb` - Navigation breadcrumb component

## API Integration
The application integrates with several API endpoints:
- User retrieval
- Follower status
- Following status
- Manual follow/follower management

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
This project is licensed under the MIT License - see the LICENSE file for details.

## Support
For support, please contact [support email/link]
