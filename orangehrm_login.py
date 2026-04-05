from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service
from webdriver_manager.chrome import ChromeDriverManager

# Initialize the browser
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))
driver.maximize_window()

# Open OrangeHRM demo site
driver.get("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

# Wait for the login page to load
wait = WebDriverWait(driver, 10)

# Enter username
username_field = wait.until(
    EC.presence_of_element_located((By.NAME, "username"))
)
username_field.send_keys("Admin")

# Enter password
password_field = driver.find_element(By.NAME, "password")
password_field.send_keys("admin123")

# Click the Login button
login_button = driver.find_element(By.CSS_SELECTOR, "button[type='submit']")
login_button.click()

# Verify login was successful by waiting for the dashboard
wait.until(EC.url_contains("dashboard"))
print("Login successful!")

# Keep browser open — close manually or uncomment below
# driver.quit()
