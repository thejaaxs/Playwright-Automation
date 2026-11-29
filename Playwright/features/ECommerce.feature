Feature: E-Commerce Validations

    Scenario: Placing The Order
        Given a login to Ecommerce application with "thejas@gmail.com" and "Thejas@2004"
        When Add "Zara Coat 3" to Cart
        Then Verify "Zara Coat 3" is displayed in the Cart
        When Enter valid details and place the Order
        Then Verify order is present in the OrderHistory