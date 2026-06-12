# Dojo-Weather

HTML 

In this assignment, I first started by making the navigation bar and making a list of all the cities. Then I used the on-click event to add an alert to display a message when clicking on any city in the navigation bar. 

Then I made a main container that contains the city San Jose, <select> tag to change between celsius and fahrenheit, and a smaller container that presents a four-day weather forecast using repeated weather cards, each containing the day name, an icon, a short weather description, and high/low temperatures. 

At the bottom, I added a cookie consent message with an image, explanatory text, a “Read more” link, and an “I Accept” button that removes the message when clicked. 

CSS 

I styled the weather dashboard using Flexbox to create a clean and organized layout. I started by resetting default margins and padding, then designed the navigation bar with a blue background, bold text, and horizontally spaced city links for easy navigation. I centered the main content and arranged the weather cards in a row, making sure each card had consistent sizing, spacing, and a light background to clearly separate the forecasts. 

Finally, I created a fixed cookie consent banner at the bottom of the page with proper alignment, spacing, and a highlighted accept button using a box shadow. 

JavaScript

I created a changeTemp() function that updates all forecast cards by calling a helper function for each day. Inside convertTemp(), I selected the high and low temperature elements using querySelector() to convert them between Celsius and Fahrenheit using mathematical formulas, while changing their colors.

Additionally, I implemented a removeMessage() function that hides the cookie consent banner when the user clicks the “I Accept” button by changing its display style to none. 
