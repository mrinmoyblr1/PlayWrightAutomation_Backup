Feature: Ecommerce validations

  @Regression
  Scenario: Placing the Order
    Given Login to Ecommerce application with "mrinmoy.blr@gmail.com" and "Anjali@12"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in Cart
    When Enter valid details and Place the Order
    Then Verify Order is present in the Order History Page

  @Validation
  Scenario Outline: Placing the Order
    Given Login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is Displayed

    Examples:
      | username               | password     |
      | mrinmoy.blr@gmail.com  | Anjali123    |
      | mrinmoy.blr2@gmail.com | Anjali123@12 |
      | mrinmoy.blr3@gmail.com | Anjali123@12 |
      | mrinmoy.blr3@gmail.com | Anjali123@12 |
      | mrinmoy.blr3@gmail.com | Anjali123@12 |
      | mrinmoy.blr3@gmail.com | Anjali123@12 |
