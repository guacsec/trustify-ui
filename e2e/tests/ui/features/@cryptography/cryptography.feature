Feature: Cryptography Page

  # TC-7644 F-06: "Cryptography" appears in the left-navigation sidebar

  Background: Authentication
    Given User is authenticated

  Scenario: Display the general Cryptography Page information
    When User navigates to "Cryptography" page
    Then the application navigates to the "/cryptography" URL
    And The page title is "Cryptography"
    And the KPI card "Compliant algorithms" is visible
    And the KPI card "Algorithms with warnings" is visible
    And the KPI card "Non-compliant algorithms" is visible
    And Tab "Algorithms" is visible
    And Tab "Keys" is visible

  # Algorithms Tab
  Scenario: Display the Algorithms tab
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    Then the Algorithms table has column "Algorithm name"
    And the Algorithms table has column "Primitive"
    And the Algorithms table has column "Occurrences"
    And the Algorithms table has column "Policy"
    And the Algorithms table has column "Recommendation"
    And the Algorithms table has column "Usage"
    And the Algorithms table has column "Packages"
    And the Algorithms table has column "SBOMs"
    And the Algorithms tab count matches the KPI total
    And the first row of the Algorithms table has each column populated correctly

  ## Related Packages
  Scenario: Display packages related to an algorithm
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    Then clicking the packages count for an algorithm with related packages opens the Packages page with the correct number of packages

  # Related SBOMs
  Scenario: Display SBOMs related to an algorithm
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    Then clicking the SBOMs count for an algorithm with related SBOMs opens the SBOMs page with the correct number of SBOMs

  ## Duplicates
  Scenario: Check that there are no duplicate algorithms
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    Then there are no duplicate rows in the Algorithms table

  ## Sorting
  Scenario: Sort Algorithms table by Algorithm name
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    And the user sorts the Algorithms table by "Algorithm name"
    Then the Algorithms table is sorted "ascending" by "Algorithm name"
    When the user sorts the Algorithms table by "Algorithm name"
    Then the Algorithms table is sorted "descending" by "Algorithm name"

  ## Pagination
  Scenario: Algorithms table pagination shows a consistent number of rows per page
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    And the user sets the Algorithms table page size to 10
    Then the Algorithms table shows exactly 10 rows
    When the user navigates to the next page of the Algorithms table
    Then the Algorithms table shows exactly 10 rows

  ## Filtering
  Scenario Outline: Filter Algorithms table by <field>
    When User navigates to "Cryptography" page
    And User clicks on "Algorithms" tab
    And the user filters the Algorithms table using the "<filter>" filter with value "<value>"
    Then the Algorithms table shows at least one result
    And the Algorithms table has a result with "<value>" in the "<column>" column

    # NOTE: the name filter dropdown option is currently labelled "Filter" instead of
    # "Name" — this is a known UI bug (TC-7847). Update the Examples row when it is fixed.
    Examples:
      | field     | filter    | value        | column         |
      | name      | Name      | SHA          | Algorithm name |
      | primitive | Primitive | block-cipher | Primitive      |
      | usage     | Usage     | decrypt      | Usage          |

