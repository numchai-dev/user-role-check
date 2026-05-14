import express from 'express'
import logger from '../middlewares/logger.js';
import checkUserRole from '../middlewares/checkUserRole.js';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use(logger);

const users = [
  { name: "Alice", email: "alice@gmail.com", role: "user" },
  { name: "Bob", email: "bob@gmail.com", role: "admin" }
];

app.get('/users', (req, res)=> {
    res.json(users)
})

app.post('/users', (req, res)=> {
    users.push(req.body)

    res.status(201).json({
        message: "User added",
        user: req.body
    })
})

app.delete('/users/:email', checkUserRole, (req, res)=>{
    const email = req.params.email
    const index = users.findIndex(u => u.email === email);
    
    if (index !== -1) {
        users.splice(index, 1);
        res.json({ message: "User deleted"})
    } else {
        res.status(404).json({ message: "User not found"})
    }
})

app.get('/me', (req, res)=> {
    const userRole = req.headers['x-user-role']

    if (userRole === 'admin' || userRole === 'user'){
        res.json({ Role: `${userRole}`})
    } else {
        res.json({ Role: "guest"})
    }
    
})

app.listen(PORT, ()=> {
    console.log(`Server is running at http://localhost:${PORT}`);
})