@smoke
Feature: Example Feature facebook
@login
  Scenario: Facebook portal login
    Given lets open the facebook portal 'https://www.facebook.com'
    When lets login with 'csilos.amco@gmail.com' and 'Endricksilos040425'
    Then validate the home


    @comentario
  Scenario: Facebook portal login
    Given lets open the facebook portal 'https://www.facebook.com'
    When lets login with 'csilos.amco@gmail.com' and 'Endricksilos040425'
    Then validate the home
    Then I make the comment
    When validate that this is the comment
    
    