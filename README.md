# Angular CRUD Sample

A minimal yet comprehensive Angular CRUD application demonstrating products management with modern Angular practices, including services, routing, RxJS observables, and reactive forms validation.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [Components](#components)
- [Services](#services)
- [Routing](#routing)
- [Building for Production](#building-for-production)
- [Testing](#testing)
- [Development](#development)

## 🎯 Overview

This project is an Angular CRUD (Create, Read, Update, Delete) sample application built with Angular 16. It implements a product management system with an in-memory backend simulation using BehaviorSubject from RxJS. The application demonstrates best practices in Angular development including reactive forms, service-based architecture, and component composition.

## ✨ Features

- **Complete CRUD Operations**: Create, read, update, and delete products
- **Reactive Forms**: Form validation using Angular's ReactiveFormsModule with built-in validators
- **RxJS Integration**: Observable-based data management with BehaviorSubject for state management
- **Client-Side Routing**: Navigation between product list, create, and edit views
- **In-Memory Data Storage**: Simulated backend using BehaviorSubject with mock data
- **Type-Safe**: Built with TypeScript for strong typing
- **Component Composition**: Reusable form component for both create and edit operations
- **Error Handling**: Proper error handling in async operations

## 🛠 Tech Stack

- **Angular**: 16.2.0
- **TypeScript**: 5.1.0
- **RxJS**: 7.8.0
- **Angular CLI**: 16.2.0
- **Styling**: SCSS

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v16 or higher ([Download](https://nodejs.org/))
- **npm**: v8 or higher (comes with Node.js)
- **Angular CLI**: v16 or higher (optional but recommended)

## 💻 Installation

1. **Clone the repository** (or extract the project files):

```bash
cd path/to/angular-crud-sample
```

2. **Install Angular CLI globally** (if not already installed):

```bash
npm install -g @angular/cli
```

3. **Install project dependencies**:

```bash
npm install
```

## 🚀 Running the Application

Start the development server with the following command:

```bash
npm start
```

This command will:
- Compile the Angular application
- Start the development server
- Automatically open the application in your default browser at `http://localhost:4200`

The application will automatically reload when you make changes to the source files.

## 📁 Project Structure

```
angular-crud-sample/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── product.ts                    # Product interface definition
│   │   ├── services/
│   │   │   └── product.service.ts            # Product business logic & API calls
│   │   ├── components/
│   │   │   ├── product-list/                 # Display all products
│   │   │   │   ├── product-list.component.ts
│   │   │   │   ├── product-list.component.html
│   │   │   │   └── product-list.component.scss
│   │   │   ├── product-form/                 # Reusable form for create/edit
│   │   │   │   ├── product-form.component.ts
│   │   │   │   ├── product-form.component.html
│   │   │   │   └── product-form.component.scss
│   │   │   ├── product-create/               # Create product page
│   │   │   │   ├── product-create.component.ts
│   │   │   │   ├── product-create.component.html
│   │   │   │   └── product-create.component.scss
│   │   │   └── product-edit/                 # Edit product page
│   │   │       ├── product-edit.component.ts
│   │   │       ├── product-edit.component.html
│   │   │       └── product-edit.component.scss
│   │   ├── app.component.ts                  # Root component
│   │   ├── app.component.html
│   │   ├── app.component.scss
│   │   ├── app.module.ts                     # App module definition
│   │   └── app-routing.module.ts             # Routing configuration
│   ├── index.html                            # Main HTML file
│   ├── main.ts                               # Application entry point
│   ├── polyfills.ts                          # Browser polyfills
│   └── styles.scss                           # Global styles
├── angular.json                              # Angular CLI configuration
├── tsconfig.json                             # TypeScript configuration
├── package.json                              # Project dependencies & scripts
└── README.md                                 # This file
```

## 🧩 Components

### ProductListComponent

**Path**: `src/app/components/product-list/`

Displays a list of all products with options to edit or delete them.

**Features**:
- Lists all products fetched from ProductService
- Edit button navigates to edit page
- Delete button with confirmation dialog
- Uses async pipe for Observable subscription

### ProductFormComponent

**Path**: `src/app/components/product-form/`

Reusable reactive form component for product data entry.

**Inputs**:
- `@Input() product?: Product` - Optional product for editing mode

**Outputs**:
- `@Output() submit: EventEmitter<Omit<Product, 'id'>>` - Emits form data on submission

**Validation Rules**:
- **Name**: Required, minimum 2 characters
- **Price**: Required, minimum value of 0
- **Description**: Optional field

### ProductCreateComponent

**Path**: `src/app/components/product-create/`

Page component for creating new products.

**Features**:
- Uses ProductFormComponent for form UI
- Handles creation logic via ProductService
- Loading state management
- Redirects to product list on success
- Error handling with loading state reset

### ProductEditComponent

**Path**: `src/app/components/product-edit/`

Page component for editing existing products.

**Features**:
- Loads product data from route parameters
- Pre-populates form with product data
- Handles update logic via ProductService
- Loading state during data fetch
- Redirects to product list on successful update

## 🔧 Services

### ProductService

**Path**: `src/app/services/product.service.ts`

Core service managing all product-related operations.

**Methods**:

| Method | Return Type | Description |
|--------|------------|-------------|
| `getProducts()` | `Observable<Product[]>` | Fetches all products |
| `getProduct(id: number)` | `Observable<Product \| undefined>` | Fetches a single product by ID |
| `create(prod: Omit<Product, 'id'>)` | `Observable<Product>` | Creates a new product |
| `update(id: number, changes: Partial<Product>)` | `Observable<Product \| undefined>` | Updates an existing product |
| `delete(id: number)` | `Observable<boolean>` | Deletes a product by ID |

**Implementation Details**:
- Uses BehaviorSubject to maintain product state in memory
- Automatically increments product IDs
- Simulates network delays with `delay()` operator:
  - Create/Update: 200ms delay
  - Delete: 150ms delay
- Includes two mock products at initialization

**Mock Data**:
```typescript
[
  { id: 1, name: 'Notebook', description: 'A ruled notebook', price: 6.5 },
  { id: 2, name: 'Pen', description: 'Blue ink', price: 1.2 }
]
```

## 🗺️ Routing

**Routes Configuration** (`src/app/app-routing.module.ts`):

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | - | Redirects to `/products` |
| `/products` | ProductListComponent | Display all products |
| `/products/new` | ProductCreateComponent | Create new product |
| `/products/:id/edit` | ProductEditComponent | Edit product with given ID |

## 📊 Data Model

### Product Interface

**Path**: `src/app/models/product.ts`

```typescript
export interface Product {
  id: number;
  name: string;
  description?: string;  // Optional
  price: number;
}
```

**Properties**:
- `id`: Unique identifier (auto-generated)
- `name`: Product name (required)
- `description`: Product description (optional)
- `price`: Product price in decimal format (required)

## 🏗️ Building for Production

To create a production-ready build:

```bash
npm run build
```

This command will:
- Compile TypeScript to JavaScript
- Bundle and minify the application
- Generate source maps for debugging
- Optimize the build for performance
- Output to `dist/angular-crud-sample/` directory

The production-ready files are located in the `dist/` folder and can be deployed to any static hosting service.

## 🧪 Testing

### Run Unit Tests

```bash
npm test
```

This runs the test suite using Karma and Jasmine. Tests will run in watch mode.

### Run Linting

```bash
npm run lint
```

This checks the code for style violations and potential errors using Angular's linting rules.

## 🔨 Development

### Available npm Scripts

```bash
npm start       # Start dev server with auto-reload at http://localhost:4200
npm run build   # Build production-optimized bundle
npm test        # Run unit tests in watch mode
npm run lint    # Run code linting checks
```

### Key Development Patterns

1. **Service Injection**: Services are injected via Angular's dependency injection system
2. **Reactive Forms**: All forms use `ReactiveFormsModule` with FormBuilder pattern
3. **Observable Management**: RxJS Observables are used throughout for async operations
4. **Component Communication**: Parent-child communication uses @Input and @Output decorators
5. **Routing**: Client-side routing provides seamless navigation between pages

### Tips for Extending the Application

1. **Add Backend API Integration**: Replace BehaviorSubject with HTTP client calls in ProductService
2. **Add Form Validation**: Extend existing validators or create custom validators
3. **Add Features**: Use the component structure as a template for adding new CRUD entities
4. **Improve Styling**: Enhance SCSS files with CSS frameworks like Bootstrap or Tailwind
5. **Add Error Notifications**: Implement toast notifications for user feedback

## 📝 Notes

- **In-Memory Storage**: This application uses BehaviorSubject to store data in memory. Data will be reset when the application reloads. For persistence, integrate a backend API or use browser storage solutions (localStorage/sessionStorage).
- **Reactive Forms**: All forms use the ReactiveFormsModule for better testability and control.
- **Observable Delays**: The service includes artificial delays to simulate real network requests.
- **TypeScript**: The project is fully typed with TypeScript for better development experience and type safety.

## 🤝 Contributing

Contributions are welcome! To contribute to this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

---

**Version**: 0.1.0  
**Last Updated**: January 2026  
**Angular Version**: 16.2.0
