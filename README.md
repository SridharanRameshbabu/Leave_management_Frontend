# JS Infotech - Leave Management System Frontend

A premium, professional frontend for the JS Infotech Leave Management System built with HTML, CSS, JavaScript, and Bootstrap 5.

## Features

### Authentication
- ✅ Login with JWT token
- ✅ Signup for initial HR/SuperAdmin
- ✅ Password reset with OTP verification
- ✅ Automatic session management

### Employee Features
- ✅ View leave balance (Casual, Sick, Earned)
- ✅ Apply for leave (Full day / Half day)
- ✅ View leave request history
- ✅ Real-time duration calculation
- ✅ Balance validation before applying
- ✅ Update own profile with image upload

### Team Leader Features
- ✅ All employee features
- ✅ View pending team leave requests
- ✅ Approve/Reject/Forward to HR
- ✅ Upload approval documents

### HR Features
- ✅ All employee features
- ✅ User management (Create, Read, Update, Delete)
- ✅ Leave policy management
- ✅ Leave balance allocation
- ✅ Approve/Reject pending requests

### Super Admin Features
- ✅ All HR features
- ✅ Company settings management
- ✅ Final approval authority

## Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom premium design system
- **JavaScript (ES6+)** - Modern vanilla JS
- **Bootstrap 5.3** - Responsive framework
- **Bootstrap Icons** - Icon library
- **Google Fonts (Inter)** - Professional typography

## Project Structure

```
Leave_management_frontend/
├── index.html                 # Login page
├── signup.html               # HR signup
├── forgot-password.html      # Password reset
├── dashboard.html            # Role-based dashboard
├── apply-leave.html          # Apply for leave
├── my-requests.html          # View leave requests
├── pending-approvals.html    # Approve/reject leaves
├── profile.html              # User profile
├── users.html                # User management (HR/Admin)
├── leave-policies.html       # Policy management (HR/Admin)
├── leave-balance.html        # Balance allocation (HR/Admin)
├── company-settings.html     # Company settings (Super Admin)
│
├── css/
│   └── style.css             # Premium custom styles
│
├── js/
│   ├── config.js             # API configuration
│   ├── auth.js               # Authentication utilities
│   ├── api.js                # API service layer
│   ├── common.js             # Shared utilities
│   └── pages/
│       ├── login.js
│       ├── dashboard.js
│       └── apply-leave.js
│
└── assets/
    └── images/
        └── default-avatar.png
```

## Setup Instructions

### 1. Prerequisites

- Backend API running on `http://localhost:5000` (or update `js/config.js`)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### 2. Configuration

Edit `js/config.js` to match your backend URL:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### 3. Running the Application

#### Option A: Using a local server (recommended)

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

#### Option B: Direct file opening

Simply open `index.html` in your browser. However, some features may not work due to CORS restrictions.

### 4. Default Login

After backend setup with initial HR account, use those credentials to login.

## User Guide

### First Time Setup

1. Start the backend server
2. Open the frontend application
3. Click "Create HR Account" on login page
4. Fill in HR/Super Admin details
5. Login with created credentials

### For Employees

1. **Login** → Use credentials provided by HR
2. **Dashboard** → View leave balance and quick actions
3. **Apply Leave** → Select type, dates, and submit
4. **My Requests** → Track status of all requests
5. **Profile** → Update personal information

### For Team Leaders

1. All employee features +
2. **Pending Approvals** → View team requests
3. **Actions**: Approve, Reject, or Forward to HR

### For HR

1. All employee features +
2. **Manage Users** → Create/edit/delete employees
3. **Leave Policies** → Define rules by role/experience
4. **Leave Balance** → Allocate leaves to employees
5. **Approvals** → Process forwarded requests

### For Super Admin

1. All HR features +
2. **Company Settings** → Configure leave calculation type
3. **Final Approvals** → Approve HR leave requests

## Design Features

### Premium UI Elements

- **Gradient backgrounds** with smooth animations
- **Hover effects** on all interactive elements
- **Status badges** with color coding
- **Responsive tables** that work on mobile
- **Modal dialogs** for confirmations
- **Toast notifications** for user feedback
- **Loading overlays** during API calls

### Color Scheme

- **Primary**: Indigo gradient (#4F46E5 → #4338CA)
- **Success**: Emerald (#10B981)
- **Danger**: Red (#EF4444)
- **Warning**: Amber (#F59E0B)
- **Info**: Blue (#3B82F6)

### Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## API Integration

All API calls are handled through `js/api.js` with automatic:
- JWT token attachment
- Error handling
- Loading states
- Session management
- Auto-logout on 401

## Security Features

- ✅ JWT token storage in `localStorage`
- ✅ Automatic token expiry checking
- ✅ Role-based page access control
- ✅ Redirect to login if unauthorized
- ✅ CSRF protection (backend handled)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Troubleshooting

### Issue: API calls failing

**Solution**: Check if backend is running and `js/config.js` has correct URL

### Issue: Images not loading

**Solution**: Ensure backend `/uploads` folder is accessible

### Issue: Login redirect loop

**Solution**: Clear localStorage and try again
```javascript
localStorage.clear()
```

### Issue: 401 Unauthorized errors

**Solution**: Token expired, logout and login again

## Development Tips

### Adding new pages

1. Create HTML file with Bootstrap structure
2. Include required scripts in order:
   - Bootstrap JS
   - config.js
   - auth.js
   - api.js
   - common.js
   - page-specific JS

3. Call `initializePage()` or `requireRole([roles])`
4. Use API service functions from `api.js`

### Customizing styles

Edit `css/style.css` to modify:
- Colors (CSS variables in `:root`)
- Spacing
- Border radius
- Shadows
- Animations

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Calendar view for leaves
- [ ] Export leave reports to PDF
- [ ] Email notifications toggle
- [ ] Multi-language support
- [ ] Advanced filtering and search

## License

MIT License - Free to use and modify

## Support

For issues or questions, please contact your system administrator.

---

**Built with ❤️ using modern web technologies**
