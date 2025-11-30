const fs = require('fs');
const path = require('path');

const users = [];

// Keep existing users
users.push(
    { username: "alice", password: "pass123", pkh: "addr_test1vqp...alice" },
    { username: "bob", password: "pass123", pkh: "addr_test1vqp...bob" },
    { username: "charlie", password: "pass123", pkh: "addr_test1vqp...charlie" },
    { username: "dave", password: "pass123", pkh: "addr_test1vqp...dave" }
);

// Generate 500 users
for (let i = 1; i <= 500; i++) {
    const id = i.toString().padStart(3, '0');
    const username = `user${id}`;
    users.push({
        username: username,
        password: username,
        pkh: `addr_test1vqp...${username}`
    });
}

const outputPath = path.join(__dirname, '../data/users.json');
fs.writeFileSync(outputPath, JSON.stringify(users, null, 4));

console.log(`Generated ${users.length} users to ${outputPath}`);
