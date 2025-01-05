# Starter Repository for Assignment
You are required to build your folder structures for your project.

## Database Tables 
Below are my explanations and purposes of each database table in the Sword Adventure System.

## User Table
**Columns:**
`user_id`: Unique identifier for each user.
`username`: User's chosen username.
`skillpoints`: Total skillpoints earned by the user.
The `User` table stores information about each user participating in the gamified Sword Adventure System.

## Weapons Table
**Columns:**
`weapon_id`: Unique identifier for each sword.
`user_id`: References the User table, linking the sword to its owner.
`weapon_name`: Name of the sword.
`level`: Sword's current level.
`success_rate`: Current success rate for upgrades.
`upgrade_cost`: Cost required for the next upgrade.
The `Weapons table` tracks swords owned by users and their attributes.

## NPCs Table
**Columns:**
`npc_id`: Unique identifier for each NPC.
`name`: Name of the NPC (e.g., Goblin, Orc).
`level`: NPC's level.
`description`: Description of the NPC.
The `NPCs` table defines non-playable characters encountered in battles.

## Quests Table
**Columns:**
`quest_id`: Unique identifier for each quest.
`name`: Quest's title.
`description`: Description of the quest.
`npc_id`: References the NPC involved in the quest.
`reward_skillpoints`: Skillpoints earned upon quest completion.
`reward_item`: Item rewarded upon quest completion.
The `Quests` table defines quests that users can undertake, each offering skillpoints or items as rewards.

## UserQuests Table
**Columns:**
`userquest_id`: Unique identifier for each user-quest relationship.
`user_id`: References the User table.
`quest_id`: References the Quests table.
`completed`: Boolean indicating if the quest is completed.
The `UserQuests` table tracks quests completed by each user.

## Inventory Table
**Columns:**
`inventory_id`: Unique identifier for each inventory entry.
`user_id`: References the User table.
`item_name`: Name of the item (e.g., Potion).
`item_effect`: Effect of the item (e.g., +10% success rate).
`quantity`: Number of items owned.
The `Inventory` table tracks the items owned by users and their attributes.



## Usage 

1. Register a New User
This is to create a new user with a unique username. Registration ensures a personalized experience and the ability to save progress.

2. Create and Upgrade Swords
Create a Sword: Create a sword with a unique name.
Upgrade a Sword: Use skillpoints earned from quests or battles to upgrade your sword's level and attributes.

3. Go on a Quest
Complete the Quest: Successfully defeat the NPC to complete the quest and earn rewards such as skillpoints or items.

4. Use Inventory Items
Use potions to boost your sword's upgrade success rate or prepare for battles.

5. Check the Leaderboard
Check the leaderboard to view the top-ranked players based on their skillpoints and sword levels.

## Syntax & Body

**POST /users**
http://localhost:3000/users
# Request Body:
```
{
"username": "socuser321"
}
```
**GET /users**
http://localhost:3000/users
# Request Body:
```
None
```
**PUT /users/{user_id}**
http://localhost:3000/users/1

# Request Body:
```
{
"username": "superSOC",
"skillpoints": 100
}
```
**POST /challenges**
http://localhost:3000/challenges

# Request Body:
```
{
"challenge": "Complete 2.4km within 15 minutes",
"user_id": 1
"skillpoints": 50
}
```
**GET /challenges**
http://localhost:3000/challenges

# Request Body:
```
None
```
**PUT /challenges/{challenge_id}**
http://localhost:3000/challenges/1

# Request Body:
```
{
"user_id": 1
"challenge": “Complete 2.4km within 12 minutes”
"skillpoints": 75
}
```
**DELETE /challenges/{challenge_id}**
http://localhost:3000/challenges/1
# Request Body:
```
None
```

**POST /challenges/{challenge_id}/**
http://localhost:3000/challenges/1
# Request Body:
```
{
"user_id": 1,
"completed": true,
"creation_date": "2024-11-30",
"notes": "A fitter me!"
}
```

**GET /challenges/{challenge_id}/**
http://localhost:3000/challenges/1
# Request Body:
```
None
```
**POST /sword**
http://localhost:3000/sword
# Request Body:
```
{
  "user_id": 1,
  "weapon_name": "Excalibur"
}

```

**GET /sword/user/:user_id**
http://localhost:3000/sword/user/1
# Request Body:
```
None
```

**PUT /sword/:weapon_id/upgrade**
http://localhost:3000/sword/1/upgrade
# Request Body:
```
{
  "user_id": 1,
  "boost": 10
}

```

**PUT /sword/:weapon_id/rename**
http://localhost:3000/sword/1/rename
# Request Body:
```
{
  "weapon_name": "Goblin Slayer"
}

```

**GET /sword/storyline/quests**
http://localhost:3000/sword/storyline/quests
# Request Body:
```
None
```

**POST /sword/battle/goblin**
http://localhost:3000/sword/battle/goblin
# Request Body:
```
{
  "user_id": 1,
  "weapon_id": 1
}

```

**POST /sword/battle/orc**
http://localhost:3000/sword/battle/orc
# Request Body:
```
{
  "user_id": 1,
  "weapon_id": 1
}

```

**POST /sword/storyline/battle/dragon**
http://localhost:3000/sword/storyline/battle/dragon
# Request Body:
```
{
  "user_id": 1,
  "weapon_id": 1
}

```
**GET /sword/leaderboard**
http://localhost:3000/sword/leaderboard
# Request Body:
```
None
```
**POST /sword/potion/use**
http://localhost:3000/sword/potion/use
# Request Body:
```
{
  "user_id": 1
}

```