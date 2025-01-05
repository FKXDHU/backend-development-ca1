Here’s a **personalized README** for your project based on the functionalities and database structure you've described:

---

# **Pet Adventure System**

This is a gamified system where users can adopt pets, complete challenges, and earn rewards through various actions like battles and skill point accumulation. This README provides detailed instructions on how to set up, run, and interact with the application.

---

## **Database Tables**

Below is a detailed explanation of the database tables and their purposes in the Pet Adventure System.

### **User Table**
**Columns:**
- `user_id`: Unique identifier for each user.
- `username`: User's chosen username.
- `skillpoints`: Total skillpoints earned by the user.

The `User` table stores information about each user participating in the system.

---

### **Pets Table**
**Columns:**
- `pet_id`: Unique identifier for each pet.
- `user_id`: References the `User` table, linking the pet to its owner.
- `breed`: Breed of the pet (e.g., Dog, Cat).
- `rarity`: Rarity level of the pet (e.g., Common, Rare).
- `level`: Current level of the pet.
- `experience`: Experience points earned by the pet.
- `energy`: Current energy level.
- `hunger`: Current hunger level.
- `happiness`: Current happiness level.

The `Pets` table tracks the pets owned by users and their attributes.

---

### **Challenges Table**
**Columns:**
- `challenge_id`: Unique identifier for each challenge.
- `description`: Details of the challenge.
- `skillpoints`: Skillpoints awarded for completing the challenge.

The `Challenges` table defines activities that users can undertake to earn rewards.

---

### **Completions Table**
**Columns:**
- `completion_id`: Unique identifier for each challenge completion.
- `challenge_id`: References the `Challenges` table.
- `user_id`: References the `User` table.
- `completed`: Boolean indicating whether the challenge was completed.
- `creation_date`: Date of completion.
- `notes`: Additional notes about the completion.

The `Completions` table tracks challenges completed by users.

---

### **Gear Table**
**Columns:**
- `gear_id`: Unique identifier for each gear item.
- `type`: Type of the gear (e.g., Armor, Accessory).
- `stat_boost`: Boosts provided by the gear.
- `rarity`: Rarity level of the gear.
- `equipped_to`: References the `Pets` table if the gear is currently equipped to a pet.

The `Gear` table tracks items that can be equipped to pets for bonuses.

---

## **Usage**

### **1. Register a New User**
Registering creates a new user with a unique username.

### **2. Adopt a Pet**
Adopt a pet with a specific breed and rarity. Pets can gain experience, level up, and participate in battles.

### **3. Complete Challenges**
Users can participate in challenges to earn skill points and improve their rankings.

### **4. Equip Gear to Pets**
Users can purchase and equip gear to their pets to improve attributes like strength and agility.

### **5. Participate in Battles**
Pets can battle each other to earn experience points. Winners are awarded XP based on their performance.

---

## **Syntax & API Endpoints**

### **User Endpoints**
- **POST /users**  
  Create a new user.  
  Example Request Body:
  ```json
  {
    "username": "petlover123"
  }
  ```

- **GET /users/:id**  
  Retrieve details of a specific user.

- **PUT /users/:id**  
  Update user information.  
  Example Request Body:
  ```json
  {
    "username": "newName",
    "skillpoints": 100
  }
  ```

---

### **Pet Endpoints**
- **POST /pets/:id**  
  Adopt a new pet.

- **GET /pets/:user_id**  
  Retrieve all pets owned by a user.

- **PUT /pets/:pet_id/levelup**  
  Level up a pet.

- **POST /pets/battle**  
  Example Request Body:
  ```json
  {
    "pet1Id": 1,
    "pet2Id": 2
  }
  ```

---

### **Challenge Endpoints**
- **POST /challenges**  
  Create a new challenge.  
  Example Request Body:
  ```json
  {
    "description": "Walk 5km",
    "skillpoints": 50
  }
  ```

- **GET /challenges/:id**  
  Retrieve challenge details.

- **POST /challenges/:id/completion**  
  Mark a challenge as completed.  
  Example Request Body:
  ```json
  {
    "user_id": 1,
    "creation_date": "2025-01-01",
    "completed": true,
    "notes": "Finished the challenge!"
  }
  ```

---

### **Gear Endpoints**
- **GET /gear**  
  View available gear in the marketplace.

- **POST /gear/purchase**  
  Purchase gear for a pet.  
  Example Request Body:
  ```json
  {
    "user_id": 1,
    "pet_id": 3,
    "gear_id": 5
  }
  ```

---

## **Installation**

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <repository-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up the environment variables:
   ```env
   DB_HOST=<your-database-host>
   DB_USER=<your-database-username>
   DB_PASSWORD=<your-database-password>
   DB_NAME=<your-database-name>
   ```

4. Import the database schema:
   ```bash
   mysql -u <username> -p <database-name> < schema.sql
   ```

5. Run the application:
   ```bash
   npm start
   ```
