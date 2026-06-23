const express=require('express');
const app =express();//server ka ek instance create karna
const cookieParser=require('cookie-parser');
const cors=require('cors');

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin:'http://localhost:5173',
  credentials:true
}));

// require all the routes here
const authRouter=require('./routes/auth.routes');

// using all the routes here
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Server is running' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports=app;
