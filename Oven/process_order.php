<?php
// Oven Cute Bakery - Order Processing

// Set headers to handle AJAX requests
header('Content-Type: application/json');

// Check if the request is a POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $name = isset($_POST['name']) ? htmlspecialchars($_POST['name']) : '';
    $email = isset($_POST['email']) ? htmlspecialchars($_POST['email']) : '';
    $phone = isset($_POST['phone']) ? htmlspecialchars($_POST['phone']) : '';
    $address = isset($_POST['address']) ? htmlspecialchars($_POST['address']) : '';
    $delivery_date = isset($_POST['delivery_date']) ? htmlspecialchars($_POST['delivery_date']) : '';
    $delivery_time = isset($_POST['delivery_time']) ? htmlspecialchars($_POST['delivery_time']) : '';
    $notes = isset($_POST['notes']) ? htmlspecialchars($_POST['notes']) : '';
    
    // In a real application, you would validate the data and save it to a database
    // For this example, we'll just return a success message
    
    // Check if all required fields are filled
    if (empty($name) || empty($email) || empty($phone) || empty($address) || empty($delivery_date) || empty($delivery_time)) {
        http_response_code(400); // Bad request
        echo json_encode([
            'success' => false,
            'message' => 'Please fill in all required fields.'
        ]);
        exit;
    }
    
    // Process the order (in a real application, you would save to database, send confirmation emails, etc.)
    // For this example, we'll just simulate a successful order
    
    // Generate a random order number
    $order_number = 'OC-' . date('Ymd') . '-' . rand(1000, 9999);
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Order placed successfully!',
        'order_number' => $order_number,
        'order_details' => [
            'name' => $name,
            'email' => $email,
            'phone' => $phone,
            'address' => $address,
            'delivery_date' => $delivery_date,
            'delivery_time' => $delivery_time,
            'notes' => $notes
        ]
    ]);
} else {
    // If not a POST request, return an error
    http_response_code(405); // Method Not Allowed
    echo json_encode([
        'success' => false,
        'message' => 'Invalid request method. Please use POST.'
    ]);
}
?>