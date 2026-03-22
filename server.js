const express =require('express');
const sqlite3 = require('sqlite3').verbose();
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const app = express();
app.use(express.json());

const db = new
sqlite3.Database(':memory:');
db.serialize(() => {
db.run("CREATE TABLE posts (id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT,content TEXT)");
const options = {
definition: { openapi: '3.0.0,info: { title: 'Blog API INF222',version: '1.0.0'}},apis: ['./server.js'],};
const specs = swaggerJsdoc(options);
app.use('/api-docs',swaggerUi.serve,swaggerUi.setup(specs));

app.get('/posts',(reg,res) => {
db.all("SELECT * FROM posts",[],(err,rows) =db.all("SELECT * FROM posts",[],(
> res.json(rows));});
app.posts('/posts;,(reg,res) => {
const{title,content}
= reg.body;
db.run("INSERT INTO posts (title,content) VALUES (?,?)", [title,content],functions(err) {
res.status(201).json({ id:this.lastID, title, content });
});
app.listen(3000, () =>
console.log('serveur: http://localhost:3000/api-docs'));
