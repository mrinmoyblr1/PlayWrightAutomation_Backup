Feature: Ecommerce validations

  Scenario: Placing the Order
    Given Login to Ecommerce application with "mrinmoy.blr@gmail.com" and "Anjali@12"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3111" is displayed in Cart
    When Enter valid details and Place the Order
    Then Verify Order is present in the Order History Page
