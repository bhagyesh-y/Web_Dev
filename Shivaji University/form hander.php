<?php
$name = $_POST[''];
$visitor_email = $_POST[''];
$subject = $_POST[''];
$message = $_POST[''];

$email_from = 'bhagyeshyadav@29gmail.com'

$email_subject = ' New Form Submission';

$email_body = "User name: $name.\n".
              "User Email: $visitor_email.\n".
              "Subject: $subject.\n".
              "User Message : $message.\n";






?>