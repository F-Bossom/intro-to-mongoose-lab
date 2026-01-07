const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose");
const prompt = require("prompt-sync")();
const Customer = require("./models/Customer");

// ---- Connect to MongoDB ----
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Stop the app if connection fails
  }
}

// ---- Create Customer ----
async function createCustomer() {
  const name = prompt("Enter customer's name: ");
  const age = Number(prompt("Enter customer's age: "));

  const newCustomer = new Customer({ name, age });
  await newCustomer.save();

  console.log(
    `\nCustomer created successfully: id: ${newCustomer._id} -- Name: ${newCustomer.name}, Age: ${newCustomer.age}\n`
  );
}

// ---- View All Customers ----
async function viewCustomers() {
  const customers = await Customer.find();

  if (customers.length === 0) {
    console.log("No customers found.");
    return;
  }

  console.log("\nList of customers:\n");
  customers.forEach((c) => {
    console.log(`id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`);
  });
  console.log("");
}

// ---- Update Customer ----
async function updateCustomer() {
  const customers = await Customer.find();

  if (customers.length === 0) {
    console.log("No customers found to update.");
    return;
  }

  console.log("\nList of customers:\n");
  customers.forEach((c) => {
    console.log(`id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`);
  });

  const id = prompt(
    "\nCopy and paste the id of the customer you would like to update: "
  );
  const newName = prompt("What is the customer's new name? ");
  const newAge = Number(prompt("What is the customer's new age? "));

  const updated = await Customer.findByIdAndUpdate(
    id,
    { name: newName, age: newAge },
    { new: true }
  );

  console.log("\nCustomer updated successfully:");
  console.log(
    `id: ${updated._id} -- Name: ${updated.name}, Age: ${updated.age}\n`
  );
}

// ---- Delete Customer ----
async function deleteCustomer() {
  const customers = await Customer.find();

  if (customers.length === 0) {
    console.log("No customers found to delete.");
    return;
  }

  console.log("\nList of customers:\n");
  customers.forEach((c) => {
    console.log(`id: ${c._id} -- Name: ${c.name}, Age: ${c.age}`);
  });

  const id = prompt(
    "\nCopy and paste the id of the customer you would like to delete: "
  );

  await Customer.findByIdAndDelete(id);
  console.log("\nCustomer deleted successfully.\n");
}

// ---- Main menu loop ----
async function main() {
  await connectDB();

  console.log("Welcome to the CRM!");

  let running = true;

  while (running) {
    console.log(`
What would you like to do?

  1. Create a customer
  2. View all customers
  3. Update a customer
  4. Delete a customer
  5. Quit
`);

    const choice = prompt("Number of action to run: ");

    switch (choice) {
      case "1":
        await createCustomer();
        break;
      case "2":
        await viewCustomers();
        break;
      case "3":
        await updateCustomer();
        break;
      case "4":
        await deleteCustomer();
        break;
      case "5":
        running = false;
        console.log("Exiting... Goodbye!");
        break;
      default:
        console.log("Invalid choice, try again.");
    }
  }

  mongoose.connection.close();
}

// ---- Run the app ----
main();
