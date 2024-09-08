Feature: Ecommerce validations

  @Validation
  Scenario Outline: Placing the Order
    Given Login to Ecommerce2 application with "<username>" and "<password>"
    Then Verify Error message is Displayed

    Examples:
      | username               | password  |
      | mrinmoy.blr@gmail.com  | Anjali123 |
      | mrinmoy.blr2@gmail.com | Anjali123@12 |
      | mrinmoy.blr3@gmail.com | Anjali123@12 |
