App Name: Culinary Vision
Core Features:
Order Management: Handles point-of-sale (POS) order taking and payment processing.

POS Order Taking: A minimalist, icon-driven, multi-step UI optimized for tablets. Waiters can quickly select dishes, drinks, and appetizers from category-based grids. A modal allows for customization of size, quantity, and optional complements.

Order Finalization: Orders are finalized by selecting a table from a real-time visual layout of the restaurant and adding kitchen notes. This action updates the table's status to 'occupied'.

Payment Processing: A flexible payment screen allows staff to split the bill evenly or by individual items. It supports cash and card payments and can generate a QR code that links to a public web page displaying the order summary for the customer.

Orders Dashboard: A real-time dashboard provides a comprehensive view of all orders, including those from integrated delivery platforms (e.g., Uber Eats). It features robust filtering (by status, table, source, date range) and search capabilities.

Recipe Management: Detailed recipe management, including ingredients and pricing.

Recipe Creator: An intuitive form for managers to define recipes with a name, description, image, and category. It features dynamic lists for adding core ingredients, optional complements, and multiple saleable sizes.

Precise Costing & Inventory Logic: Each recipe size includes a Portions per Recipe field, which is crucial for accurately calculating inventory depletion based on sales.

Recipe Browser: A central table (MUI DataGrid) allows for easy browsing, searching, and editing of all recipes, including a simple toggle to mark recipes as active or inactive on the menu.

Staff and Table Assignments: Manages staff and table assignments for efficient restaurant operation.

Visual Layout Editor: A drag-and-drop interface for managers to create and modify a digital twin of the restaurant's floor plan. Tables can be added, resized, and positioned, with properties for table number and seating capacity.

Employee Management: A full CRUD (Create, Read, Update, Delete) interface for managing all staff information, including roles, contact details, and status.

Assignment Dashboard: A real-time, visual dashboard where managers can assign waiters to tables or entire sections by dragging-and-dropping staff onto the floor plan. Tables automatically change color to reflect their current status (e.g., Available, Occupied, Needs Attention).

Automated Inventory Control: Automated inventory control using a weighted-average cost method, including consumption variance analysis.

Inventory Dashboard: A central view of all products, displaying current stock levels with a visual progress bar, minimum inventory thresholds, and the Weighted Average Unit Cost.

Unified Re-order & Adjustment Process: A single, streamlined view for receiving new stock. This is the sole method for updating inventory counts.

Weighted-Average Cost Calculation: When new stock is received, the system instantly calculates and displays a new weighted-average unit cost, ensuring pricing and profit margins are always based on accurate data.

Consumption Variance Analysis: A powerful feature that is triggered during restocking. The system calculates the difference between the estimated consumption (based on recipes sold) and the actual consumption (based on a physical count), highlighting any variance to help managers identify potential waste or loss.

Style Guidelines:
Primary color: Saturated, vibrant tomato red (#E53935), evoking passion for food and energy.

Background color: Desaturated rose (#FCE4EC) creates a warm, inviting backdrop.

Accent color: Mustard yellow (#FDD835) to add contrast and highlight key actions and information.

Headline font: 'Playfair' (serif) for an elegant, high-end feel; body font: 'PT Sans' (sans-serif) for readability in longer text.

Icons: Simple, consistent icons from Material UI (MUI) for easy recognition and touch-friendly interactions.

Layout: A clean, card-based layout (using Material UI) for displaying menu items, tables, and order details, with a clear visual hierarchy.

Animations: Subtle transitions and animations (using Material UI's styling capabilities) to enhance the user experience without distracting from core functionality.