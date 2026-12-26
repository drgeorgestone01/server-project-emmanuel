//import express library
const express = require('express');

//create an express app
const app = express();

//define the port for server to listen on
const port = 5000;  // channel you want your server to serve through or listen on


//defining routes

// /home route (endpoint)
app.get('/home', (req, res) => {

  //set the response status and text to display
  res.status(200).send('Welcome to the home page');
});

//  /contact-us route (endpoint)
app.get('/contact-us', (req, res) => {

    //set the response status and text to display
  res.status(200).send('Contact us');
});

// /about route  (endpoint)
app.get('/about', (req, res) => {

    //set the response status and text to display
  res.status(200).send('About us');
});


// Optional: Custom JSON 404 handler (replaces Express's default HTML 404)
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// start the server
app.listen(port, () => {
  console.log(`Server is listening on http://localhost:${port}`);
});
