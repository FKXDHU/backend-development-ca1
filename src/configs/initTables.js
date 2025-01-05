const pool = require('../services/db')

const SQLSTATEMENT = `
    DROP TABLE IF EXISTS User, FitnessChallenge, UserCompletion, UserChallenges, Pets, PetStats, Gear, Battle, TransactionLog;

    CREATE TABLE User (
        user_id INT AUTO_INCREMENT PRIMARY KEY,
        username TEXT,
        skillpoints INT
    );

    CREATE TABLE FitnessChallenge (
        challenge_id INT AUTO_INCREMENT PRIMARY KEY,
        creator_id INT NOT NULL,
        challenge TEXT NOT NULL,
        skillpoints INT NOT NULL
    );
    
    CREATE TABLE UserCompletion (
        complete_id INT AUTO_INCREMENT PRIMARY KEY,
        challenge_id INT NOT NULL,
        user_id INT NOT NULL,
        completed BOOL NOT NULL,
        creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        notes TEXT
    );
    
    CREATE TABLE Pets (
        pet_id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        breed VARCHAR(255) NOT NULL,
        rarity ENUM('Common', 'Rare', 'Epic', 'Legendary') NOT NULL,
        level INT NOT NULL DEFAULT 1,
        experience INT NOT NULL DEFAULT 0,
        energy INT NOT NULL DEFAULT 100,
        hunger INT NOT NULL DEFAULT 0,
        happiness INT NOT NULL DEFAULT 100,
        strength INT NOT NULL DEFAULT 10,
        friendliness INT NOT NULL DEFAULT 10,
        agility INT NOT NULL DEFAULT 10,
        intelligence INT NOT NULL DEFAULT 10,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES User(user_id) ON DELETE CASCADE
    );   

    CREATE TABLE Gear (
        gear_id INT AUTO_INCREMENT PRIMARY KEY,
        type VARCHAR(255),
        stat_boost INT,
        rarity VARCHAR(255),
        equipped_to INT DEFAULT NULL,
        FOREIGN KEY (equipped_to) REFERENCES Pets(pet_id) ON DELETE SET NULL
    );    

    CREATE TABLE Battle (
        battle_id INT AUTO_INCREMENT PRIMARY KEY,
        pet1_id INT NOT NULL,
        pet2_id INT NOT NULL,
        winner_id INT DEFAULT NULL,
        FOREIGN KEY (pet1_id) REFERENCES Pets(pet_id) ON DELETE CASCADE,
        FOREIGN KEY (pet2_id) REFERENCES Pets(pet_id) ON DELETE CASCADE,
        FOREIGN KEY (winner_id) REFERENCES Pets(pet_id) ON DELETE CASCADE
    );

    CREATE TABLE TransactionLog (
        id INT AUTO_INCREMENT PRIMARY KEY,
        userId INT NOT NULL,
        petId INT DEFAULT NULL,
        gearId INT NOT NULL,
        skillPointsSpent INT NOT NULL DEFAULT 0,
        skillPointsEarned INT NOT NULL DEFAULT 0,
        purchaseDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (userId) REFERENCES User(user_id),
        FOREIGN KEY (petId) REFERENCES Pets(pet_id),
        FOREIGN KEY (gearId) REFERENCES Gear(gear_id)
    );    

    INSERT INTO User (username, skillpoints) VALUES
    ('john_doe', 100),
    ('jane_smith', 150),
    ('alex_lee', 200);
    
    INSERT INTO Pets (user_id, breed, rarity, level, experience, energy, hunger, happiness, strength, agility, intelligence, friendliness) VALUES
    (1, 'Dog', 'Common', 1, 0, 100, 0, 100, 10, 10, 10, 10),
    (2, 'Cat', 'Rare', 1, 0, 100, 0, 100, 10, 10, 10, 10),
    (3, 'Bird', 'Epic', 1, 0, 100, 0, 100, 10, 10, 10, 10),
    (1, 'Rabbit', 'Common', 1, 0, 100, 0, 100, 10, 10, 10, 10),
    (2, 'Hamster', 'Rare', 1, 0, 100, 0, 100, 10, 10, 10, 10);
    
    
    INSERT INTO Gear (type, stat_boost, rarity, equipped_to) VALUES
    ('Collar', 5, 'Common', NULL),
    ('Armor', 10, 'Rare', NULL),
    ('Toy', 3, 'Epic', NULL),
    ('Leash', 2, 'Common', NULL),
    ('Hat', 6, 'Rare', NULL),
    ('Saddle', 8, 'Epic', NULL);
    
    INSERT INTO FitnessChallenge (challenge, creator_id, skillpoints) VALUES
    ('Complete 2.4km within 15 minutes', 1, 50),
    ('Cycle around the island for at least 50km', 1, 100),
    ('Complete a full marathon (42.2km)', 2, 200),
    ('Hold a plank for 5 minutes', 2, 50),
    ('Perform 100 push-ups in one session', 2, 75);
`;

pool.query(SQLSTATEMENT, (error, results, fields) => {
    if (error) {
        console.error("Error creating tables:", error);
    } else {
        console.log("Tables created successfully:", results);
    }
    process.exit();
});