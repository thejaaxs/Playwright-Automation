Mastering the Playwright Automation Framework

Javascript / Typescript 
Browser Automation 
API Automation
Framework design from scratch
AI Integration
Devops Integration ( CI / CD for QA )
Interview Questions that we can expect !
 
Playwright has Auto - wait functionality - Reliable End to End Testing
Cross Browser Compatibility - Chrome, Micrsoft-Edge etc
Multiplatform and Multilinguial Support & Flexibility - Windows, Linux , Java, Javascript, Typescript etc

Advanced Features : Tracing & Debugging - Videos, Screen Shots, Logs
Mocking Network : To intercept and validate the network calls 
Browser Context Management : To save and transfer browser cookies 
Codegen Tool : Playwright Codegen  

Language Used : Javascript + Typescript 
Playwright test runner is playwright.config.js file !
package.json - default for node project 
node modules - contains all the jars needed for our Playwright Project !

testDir: './tests', - to run the test ( in the playwright config)

Ways to write the locators 
If ID is present then => tagName#ID or #ID
If CLASS Attribute is present , then => tagName.CLASS or .CLASS
By Using Only Attributes -> [attribute='value']

await is needed for the actual action
Unless it is select or options to choose, you can use the getByLabel 
npx playwright test --ui
For global timeout , change in the playwright.config.js file 

Cucumber - Scenario, Given, When, Then ! ( Gherkin )
feature, steps.ts(plugin with actual code)
npm install @cucumber/cucumber
to access the property of the class, then create a object of the class first