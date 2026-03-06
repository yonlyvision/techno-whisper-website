import urllib.parse
import sys

def verify_whatsapp_payload(make, model, issue, phone_number="1234567890"):
    """
    Simulates the frontend logic for generating a WhatsApp Click-to-Chat link.
    """
    base_url = f"https://wa.me/{phone_number}"
    
    # Constructing the message as per the Schema in gemini.md
    message = f"Hi! I need a repair quote.\nMake: {make}\nModel: {model}\nIssue: {issue}"
    
    # URL Encoding
    encoded_message = urllib.parse.quote(message)
    
    final_url = f"{base_url}?text={encoded_message}"
    
    print("--- WhatsApp Payload Verification ---")
    print(f"Raw Message:\n{message}\n")
    print(f"Generated URL:\n{final_url}")
    print("-------------------------------------")
    
    return final_url

if __name__ == "__main__":
    test_make = "Apple"
    test_model = "iPhone 13 Pro Max"
    test_issue = "Shattered screen and battery draining fast."
    verify_whatsapp_payload(test_make, test_model, test_issue)
