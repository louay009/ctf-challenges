<?php
// Define the folder where the images are stored
$image_folder = 'images/';

// Check if a 'file' parameter is provided
if (isset($_GET['file'])) {
    // Get the 'file' parameter from the URL
    $file = $_GET['file'];
} else {
    // Get all files from the 'images' directory, excluding '.' and '..'
    $files = array_diff(scandir($image_folder), array('.', '..'));
    
    // Ensure the directory is not empty
    if (!empty($files)) {
        // Get a random file from the filtered list
        $random_file = $files[array_rand($files)];
        
        // Redirect to the same page with the random file parameter
        header("Location: random-meme.php?file=" . urlencode($random_file));
        exit();
    } else {
        echo "No files available in the directory.";
        exit();
    }
}

// Construct the full file path
$file_path = $image_folder . '/' . $file;

// Set the file content to be displayed in the template
if (file_exists($file_path)) {
    if (strpos($file_path, '.jpg') !== false || strpos($file_path, '.png') !== false) {
        $file_content = "<img src='$file_path' alt='Meme Image' width='500'>";
    } else {
        $file_content = "<pre>" . htmlspecialchars(file_get_contents($file_path)) . "</pre>";
    }
} else {
    $file_content = "File not found!";
}

// Include the HTML template
include 'template.php';
?>
