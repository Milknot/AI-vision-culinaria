High-Level Objective
Develop a complete, real-time, single-file Restaurant Management Web Application. The application must handle point-of-sale (POS) order taking, payment processing, detailed recipe management, staff and table assignments, and automated inventory control using a weighted-average cost method, including consumption variance analysis.
The primary goal is to create a seamless, intuitive application that connects front-of-house sales directly to back-of-house inventory depletion, providing accurate, real-time data for restaurant owners and staff.
Technical Stack & Architecture
Framework: Next.js (Version "15.x" or later) using App Router and TypeScript.
UI Component Library: Material UI (MUI) for a consistent and professional design system.
Libraries:
State Management: Zustand for handling global state and persistence.
Data Fetching: SWR for efficient, cached data requests.
Form Validation: Yup for schema-based form validation.
Charts: Chart.js with react-chartjs-2 for data visualization.
Date/Time: Day.js with chartjs-adapter-dayjs-4 for date manipulation and chart integration.
Backend & Database:
Database: Firebase Firestore for the real-time database.
Authentication: For initial development and testing, do not implement mandatory user authentication. The system should be openly accessible to facilitate rapid prototyping.
API: The backend must be architected as a REST API using Next.js API Routes. This is critical for enabling future external customer connections and integrations (e.g., third-party analytics, delivery platforms).
Deployment: Standard Next.js project structure.
Application Modules & UI Requirements
You will develop three interconnected application modules with highly specific functionality.
Module 1: Order Management (Point of Sale)
This module is designed for waiters using tablets. The UI must be minimalist, fast, and icon-driven for rapid order entry.
1.1. Order Taking Flow (Multi-Step UI)
A single-page interface where sections are revealed sequentially. A persistent order summary sidebar must be visible at all times, updating in real-time as items are added.
Step 1: Select Dishes:
Display a grid of large, touch-friendly MUI Cards representing Recipe Categories (e.g., "Burgers," "Salads").
On category selection, animate a transition to a grid of specific Recipes within it. Each recipe card should show Name, Price, and Image.
Tapping a recipe opens a modal to select Size (if applicable) and quantity. For recipes with Additional Complements (e.g., burgers), display icon-based toggles (e.g., , ) to add/remove optional ingredients. Each selection updates the item's price in the modal.
Step 2: Select Drinks: A similar grid interface for drink categories and specific drinks.
Step 3: Select Appetizers: An optional step with a grid for appetizers.
Step 4: Finalize Order:
An interface to select the Table Number. This should display the visual layout created in Module 3, allowing the waiter to tap on an available table.
A multi-line text field for adding Notes to the kitchen.
A "Submit Order" button that creates the order document in Firestore with status: 'active' and updates the selected table's status to 'occupied'.
1.2. Payment Processing Screen
Accessed from the Orders Summary Dashboard for a specific, completed order.
Functionality:
Split the Bill:
By Item: Allow the user to tap individual items in the order summary to assign them to different sub-bills.
Evenly: An input to specify the number of ways to split the bill, which then calculates the amount per person.
Payment Options: MUI Buttons for "Cash" and "Card".
QR Code Summary: A button that generates a QR code. This QR code will link to a dedicated, public-facing Next.js page (e.g., /order-summary/[orderId]) that fetches and displays a read-only view of the specific order.
1.3. Orders Summary Dashboard
A real-time dashboard using Firestore's onSnapshot listener to update the display without requiring a page refresh.
Data Aggregation: The main query to Firestore's orders collection must fetch all orders. The UI will then color-code or apply icons to each order card based on the source field (e.g., "In-House," "Uber Eats," "Rappi").
Features:
Filtering: Use MUI components (Selects, Date Pickers) to filter orders by status ('Active', 'Completed'), tableNumber, source, and a date range. These controls should re-run the Firestore query.
Search: An input field to search for orders by Order ID.
Module 2: Inventory & Recipe Management
This is the core of the back-of-house system.
2.1. Recipe Creation & Editing UI
A form-based interface for managers to define recipes with precision.
Fields: Recipe Name, Description, Image Upload, Category & Classification.
Dynamic Lists (with "Add More" buttons):
List 1: Consumable Products (Core Ingredients): A list where each item has an Autocomplete dropdown (searching the inventory collection) to select a product, and a text field for its quantity and unit.
List 2: Additional Complements (Optional Modifiers): Similar to the list above, for optional items.
List 3: Sizes & Pricing: A list where each item defines a saleable size.
Size Name (e.g., "Small," "Large").
Unitary Price (selling price).
Portions per Recipe: Crucial Field. This number dictates inventory depletion. For example, if the core ingredients list makes a batch for 4 burgers, this field would be "4". When one "Large" burger is sold, the system will deplete 1/4 of each ingredient's specified quantity.
Recipe Table: A main screen with an MUI DataGrid to browse, search, and edit all existing recipes, with a switch component in each row to toggle the recipe's isActive status.
2.2. Main Inventory View (Dashboard)
The central dashboard for viewing all product statuses.
Data Fields: Product Name, Current Stock, Unit, Min. Inventory, Capacity, Providers, Category, Weighted Average Unit Cost.
Calculated Metrics: Days of Inventory, etc., should be calculated client-side based on a consumptionHistory array stored in each product's document.
Visuals: The stock level column should feature a linear progress bar (MUI LinearProgress) colored based on stock status relative to the minimum inventory.
2.3. Re-Order & Adjustment View
A unified view for receiving new stock and performing physical counts and consumption analysis. This is the sole method for updating inventory levels post-initial setup.
Process Flow:
User creates a new "Purchase Order" document, filling in Provider, Date, etc.
User adds a product to the order using a searchable dropdown.
The system automatically fetches the product's state, including its stock level at the last restock event.
The user is required to enter Actual Stock Before Restock (the current physical count).
Automated Variance Calculation: Once the physical count is entered, the system triggers an analysis and displays the results in a new UI section.
The user then enters the Quantity Received and Unitary Price of New Stock for the new shipment.
The UI instantly calculates and displays the new Weighted Average Unit Cost for confirmation.
Upon saving, the system performs a transactional write to update the product's document in the inventory collection with its new currentStock, weightedAverageCost, and logs the variance analysis.
Module 3: Restaurant & Staff Management
This module is for managers to configure the restaurant's physical and operational setup.
3.1. Table Layout Editor
A visual, drag-and-drop interface for managers to replicate the restaurant's floor plan.
Functionality:
A canvas-like area representing the restaurant floor.
A toolbar with buttons to add different table shapes (e.g., square, rectangle, circle).
Users can drag, drop, resize, and rotate tables on the canvas.
Each table object must have configurable properties: Table Number (unique identifier) and Capacity (number of seats).
A "Save Layout" button that writes the position, shape, and metadata for all tables to a specific document in the layout collection in Firestore.
3.2. Employee Management
A standard CRUD interface for managing staff information.
UI: An MUI DataGrid to display all employees, with "Add Employee" and "Edit" buttons.
Fields for each employee:
Full Name
Role (Dropdown: 'Manager', 'Waiter', 'Chef', 'Host')
Contact Info (Phone, Email)
PIN (A 4-digit number for a potential future POS login system).
Status (Active/Inactive).
3.3. Waiter & Table Assignment Dashboard
A real-time, visual dashboard for a manager to manage a shift.
UI:
The main view displays the restaurant's table layout, fetched from the layout collection. Each table should be a clickable/interactive element.
A sidebar lists all 'Active' employees with the 'Waiter' role.
Assignment Logic:
The manager can drag a waiter from the sidebar and drop them onto a table to assign that waiter to the table.
The manager can also select multiple tables (creating a "section") and assign a waiter to that section.
Real-time Table Status:
Each table on the layout must visually represent its current status in real-time by changing its color, sourced from the tables collection.
Green: Available
Yellow: Occupied (an order is active)
Blue: Reserved
Red: Needs Attention (e.g., payment due)
The assigned waiter's name should be displayed on or near the table.
Backend, Data Structure, & Core Logic
API Endpoints (Next.js API Routes):
POST /api/webhooks/delivery: A generic endpoint to receive order data.
Standard REST endpoints for future use: GET /api/orders, GET /api/employees, POST /api/layout.
Firestore Collections:
inventory: Stores product data. Schema includes name, currentStock, weightedAverageCost, lastRestockDate, stockAtLastRestock.
recipes: Stores recipe data. Schema includes name, isActive, ingredients: [{productId, ...}], sizes: [{name, ...}].
orders: Stores order data. Schema now includes employeeId, tableId.
employees: Stores staff data. Schema includes name, role, pin, status.
layout: A single document (id: 'main') that stores an array of table objects, each with id, number, shape, position: {x, y}, capacity.
tables: A collection where each document represents a physical table's real-time state. Schema: tableId, status ('available', 'occupied'), currentOrderId, assignedWaiterId.
System Trigger (Inventory Depletion Logic):
A Firestore Cloud Function triggered onCreate of any document in the orders collection.
The function reads the items, fetches the recipe, calculates depletion based on portionsPerRecipe, and performs a transaction to decrement currentStock in the inventory collection.
