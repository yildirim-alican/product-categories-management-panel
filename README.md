# 🛠️ Product & Category Management Panel

A modern, user-friendly and powerful product and category management panel. Developed with React 19, TypeScript and Vite, equipped with a role-based authorization system and professional management interface.

## ✨ Features

### 📦 Product Management
- **Comprehensive Product Editor**: Rich content editor for creating and editing products
- **Multiple Image Upload**: Unlimited image addition for products
- **Dynamic Content Sections**: 
  - Text sections
  - List views
  - Table structures
  - Accordion menus
- **SEO Optimization**: 
  - Custom slug (URL) management
  - Meta descriptions
  - Keyword management
- **Filter System**: Dynamic filtering based on categories

### 📂 Category Management
- **Hierarchical Structure**: Main and sub-category system
- **Visual Management**: Mega menu support enriched with category images
- **Custom Filters**: Customizable filter options for each category
- **Drag & Drop**: Easy category sorting (planned)

### 👥 User Management
- **Role-Based Access Control**:
  - **Admin**: Full permissions
  - **Moderator**: Product and category management
  - **Analyst**: View and reporting only
- **User Creation**: Add and edit new users
- **Session Management**: Secure login/logout system
- **Session Monitoring**: Real-time tracking of active user sessions

### 📊 Dashboard & Reporting
- **Real-Time Statistics**:
  - Total product count
  - Category distribution
  - User activities
  - Traffic sources
- **Time Range Filtering**: Daily, weekly, monthly, yearly views
- **Visual Charts**: Visual presentation of performance metrics
- **Source Analysis**: Detailed breakdown of traffic sources

### 📝 Activity Logs
- **Detailed Log System**: Recording of all user operations
- **Operation Tracking**:
  - Login/Logout records
  - Product create/edit/delete operations
  - Settings changes
- **Filtering and Search**: Quick search in log records
- **Timestamp**: Detailed date/time information for each operation

### ⚙️ Settings & Customization
- **Panel Customization**:
  - Edit panel name
  - Logo upload
  - Site domain settings
- **Theme Management**: Customizable appearance (coming soon)
- **Notification Settings**: Email and push notifications (planned)

## 🚀 Installation

### Requirements

- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Clone the project:**
```bash
git clone https://github.com/username/product-category-management-panel.git
cd product-category-management-panel
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start the development server:**
```bash
npm run dev
```

4. **Open in your browser:**
```
http://localhost:3000
```

### Build

To build for production:
```bash
npm run build
```

To preview the build:
```bash
npm run preview
```

## 📁 Project Structure

```
product-category-management-panel/
├── components/           # Reusable React components
│   ├── Layout.tsx       # Main layout wrapper
│   ├── ProductList.tsx  # Product list component
│   ├── ProductEditor.tsx # Product editing form
│   ├── CategoryManager.tsx # Category management interface
│   ├── Dashboard.tsx    # Dashboard component
│   ├── UserManager.tsx  # User management
│   ├── ActivityLogViewer.tsx # Log viewer
│   ├── SessionMonitor.tsx # Session monitor
│   ├── Settings.tsx     # Settings page
│   ├── Login.tsx        # Login form
│   ├── SpecEditor.tsx   # Product properties editor
│   └── AccordionEditor.tsx # Accordion content editor
├── pages/               # Page components
├── types.ts             # TypeScript type definitions
├── data.ts              # Sample data and initial state
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
├── vite.config.ts       # Vite configuration
└── package.json         # Project dependencies
```

## 🔐 Default Users

You can use the following users for testing:

| Username | Password | Role | Permissions |
|----------|----------|------|-------------|
| admin | 123 | Admin | All permissions |
| mod | 123 | Moderator | Product/category management |
| analyst | 123 | Analyst | View only |

## 🛠️ Technologies

- **React 19.2.3** - UI library
- **TypeScript 5.8.2** - Type-safe JavaScript
- **Vite 6.2.0** - Fast build tool
- **Lucide React 0.561.0** - Modern icon set
- **Tailwind CSS** - Utility-first CSS (included)

## 📖 Usage


### Adding a Product

1. Go to "Products" menu from Dashboard
2. Click "Add New Product" button
3. Fill in product information:
   - Title, description
   - Category and subcategory selection
   - Images
   - SEO settings
   - Dynamic content sections
4. Click "Save" button

### Creating a Category

1. Go to "Categories" menu
2. Click "New Category" button
3. Enter category information:
   - Category name
   - Subcategories
   - Filter options
   - Category image
4. Save

### User Management

1. Log in as Admin
2. Go to "User Management" menu
3. View existing users or add new user
4. Assign roles and manage permissions

## 🔒 Security

- Role-Based Access Control (RBAC)
- Session management and monitoring
- Activity logging
- Future updates: JWT token system, password hashing

## 🚧 Development Roadmap

- [ ] Backend integration (REST API)
- [ ] Database connection (MongoDB/PostgreSQL)
- [ ] Advanced search and filtering
- [ ] Bulk product import/export (CSV, JSON)
- [ ] Real-time notifications
- [ ] Multi-language support (i18n)
- [ ] Dark mode
- [ ] Responsive mobile design improvements
- [ ] Unit and integration tests

## 🤝 Contributing

We welcome your contributions! Please:

1. Fork the project
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📧 Contact

You can open an issue or send a pull request for your questions.

---

⭐ Don't forget to star the project if you like it!

```
