Feature: Book Store Application login, search and retrieve book information

  Scenario Outline: Login, search a book and validate book details
    Given navigate to the demoqa home page
    When click on Book Store Application card
    Then search for the book "<bookName>"
    Then verify book details are displayed "<bookName>"
    Then Print Title, Author and Publisher into a file

    Examples:
      | bookName                              |
      | Learning JavaScript Design Patterns   |
