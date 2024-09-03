Feature: Ecommerce validations

    Scenario: Placing the Order
        Given a login to Ecommerce application with "username" and "password"
        When Add "ZARA COAT 3" to Cart
        Then Verify "ZARA COAT 3" is displayed in Cart
        When Enter valid details and Place the Order
        Then Verify Order is present in the Order History Page
