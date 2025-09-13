require("dotenv").config();
const express = require("express");
const path = require("path");
const Razorpay = require('razorpay');
const bodyParser = require('body-parser');
const fs = require('fs');
const { error } = require("console");
const { validateWebhookSignature } = require('razorpay/dist/utils/razorpay-utils');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true}));

app.use(express.static(path.join(__dirname, "build")));

// Razorpay Test API Keys.
const razorpay = new Razorpay({
  key_id: process.env.TEST_KEY_ID,
  key_secret: process.env.TEST_KEY_SECRET
});

// function to read data from JSON File.
const readData = () =>{
  if(fs.existsSync('orders.json')){
    const data = fs.readFileSync('orders.json');
    return JSON.parse(data);
  }
  return [];
}
//funnction to write data to JSON file
const writeData = (data)=>{
  fs.writeFileSync('orders.json', JSON.stringify(data, null, 2));
}
//initialize orders.json, if doesn't exist
if(!fs.existsSync('orders.json')){
  writeData([]);
}

// Route to handle order creation 
app.post('/create-order', async(req, res)=>{
  try{
    const {amount, currency, receipt, notes} = req.body;
    const options = {
      amount: amount*100,//converting to paise
      currency,
      receipt,
      notes
    };

    const order = await razorpay.orders.create(options);
    // Read current orders, add new orders, and write back to file
    const orders = readData();
    orders.push({
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      status: 'created',
    });
    writeData(orders);

    res.json(order);
  }catch{
    console.error(error);
    res.status(500).send('Error creating order');
  }
})
//success page
app.get('/payment-success', (req, res)=>{
  res.sendFile(path.join(__dirname, 'success.html'));
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Route to handle payment verification
app.post('/verify-payment', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const secret = razorpay.key_secret;
  const body = razorpay_order_id + '|' + razorpay_payment_id;

  try {
    const isValidSignature = validateWebhookSignature(body, razorpay_signature, secret);

    if (isValidSignature) {
      // Update the order with payment details
      const orders = readData();
      const order = orders.find(o => o.order_id === razorpay_order_id);

      if (order) {
        order.status = 'paid';
        order.payment_id = razorpay_payment_id;
        writeData(orders);
      }

      res.status(200).json({ status: 'ok' });
      console.log("Payment verification successful");
    } else {
      res.status(400).json({ status: 'verification_failed' });
      console.log("Payment verification failed");
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'Error verifying payment' });
  }
});



const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Server running at http://localhost:${PORT}`)
);