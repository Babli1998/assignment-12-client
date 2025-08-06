 
📽️ Requirement Explanation Video 📽️

Tourism Management System 
assignment12_category_003




🚩: 0 [ If we have any update we will mention it here ]. Do check frequently to see if any updates have been made.
Project Overview 
The Tourist Guide site is an online platform that serves as a comprehensive resource for travelers. It provides detailed information on popular destinations in Bangladesh, helping users plan their trips effectively. The site features in-depth descriptions of various tourist attractions, ensuring visitors know what to expect. Additionally, it offers insights into local culture, cuisine, and activities, enriching the travel experience. Whether you're looking for famous landmarks or hidden gems, The Tourist Guide site has everything you need to make the most of your visit to Bangladesh.
Key Rules
Include a minimum of 20 notable GitHub commits on the client side 
Include a minimum of 12 notable GitHub commits on the server side 
Add a meaningful readme.md file with the name of your website, Admin username, password, and live site URL. Include a minimum of 10 bullet points to feature your website.  
Make it responsive for all devices. You need to make it responsive for mobile, tablet, and desktop views. Make the dashboard responsive as well. 
After reloading the page of a private route, the user should not be redirected to the login page.
Use the Environment variable to hide the Firebase config keys and Mongodb credentials.
Don’t use any Lorem ipsum text in your website. 
Show sweet alert/toast/notification for all the crud operations, successful authentication login, and sign-up. Don’t use the default browser alert. 
Implement tanstack query in all the data fetching functionality (For GET method only)

You will have 3 roles here:

Normal user/ Tourist
Tour Guide
Admin

Layouts
There will be 2 types of layouts you have to implement in the whole system .
Basic Layout 
A Navbar ,  Footer ,  and a dynamic section that will render pages  based on Routes
Dashboard 
A Sidebar with Logo , Footer and a dynamic section that will render pages  based on Routes

Navbar 
Navbar will have the logo + website name, Home, Community, About Us, Trips, Login/Register (when not logged in)
The currently logged-in user’s profile picture will appear on the navbar. On clicking the profile picture, show a dropdown with the following routes and a logout button:
Dashboard
Offer Announcements (Optional Task)
The dropdown will also have the user's logged-in user name(not clickable) and email(not clickable).
Footer
A Footer that will contain a logo ,   useful links to developers social accounts.   
Authentication 
Create an Authentication System for users Login &  Registration. Complete key requirements such that 
Users can register using   name , email , image ,  password. 
Users can Login using email , password.
Users can Login using google. 
Add validation for all possible errors and  ensure that the user must have to create an account with a strong password. 
On Login , Generate Token from server and save it to localstorage to access secure routes and save users data with a default role tourist. 
Implement LogOut and on Log-out remove Token from Local storage. 
Implement Forgot Password feature.
On successful Login redirect user to homepage/ you he wanted to go. 

HomePage
Banner/ Slider Section: 
Design this section on your own according to your website theme.
Overview Section:
Create a section that overviews your website  . We recommend giving videos as content to make it more enticing.
Tourism and Travel Guide Section
There will be 2 tabs ” Our Packages” and ”Meet Our Tour Guides”. Try to make it attractive. You can use react-tabs for doing this or can do it by your own
Our Packages Tab
Show random 3  packages from the database . on every visit. The data will be changed. 
🔎 Search about $sample operator of mongodb and how to get random data.


Show Data in a card format with photo , Tour Type , Trip Title , Price and view details button.
Clicking the View Package button will redirect the user to the details page of the package. 
	Meet Our Tour Guides Tab
This tab section will have random 6 data of  tour guides. Show the relevant  information of each tour guide and a Details button.
 On clicking the Details button will redirect the user to the Details page. See the Tour Guide Profile page.
Tourist Story Section:
This section will show 4 random stories added by users. 
Show relevant information and  a share button (use react-share package for sharing it) where a user can share a story on Facebook. 
A user needs to be logged in to share a story.   If not Logged in, take users to the login route. 
keep an All Stories button where clicking on that button will take the user to the All Stories page.


Other section: 
Add 2 relevant sections based on tourism websites with your own idea. 
Package Details Page  


The first section will have the gallery section where you will show all the pictures  (multiple images) of the places the tourists will visit. You can take some ideas from the picture provided above but you are not allowed to copy the exact design.
About The Tour Section - Give relevant information
Tour plan - Give days and relevant information. You can take some ideas from the picture provided below but you are not allowed to copy the exact design.




A section with a list of all tour guides. They will be clickable and clicking a tour guide will redirect the user to the tour guide’s profile page.
Booking form
The booking form will have the following input fields:
Name of the package 
Tourist Name [read-only]
Tourist Email [read-only]
Tourist( logged-in user) Image/image URL  [read-only]
Price
Tour Date (Use react-datepicker package for this)
Tour guide name (use the drop-down to select the guide name)
Book Now button

The Book Now button is protected. This means a user has to be logged in to book a package.  After clicking the Book Now button, store booking information with a status pending  and  the logged-in user will see a modal with the message “Confirm your Booking” and a My Bookings page link. 
Community Page 
show all the stories added by all users. Implement react-share also like story section
About us Page
Share the Developer information here.  About him ,  How many projects he created other links of his project. 
All Trips Page 
Show All the packages cards in this page.  With the package details button which will redirect users to the package details page. 
Tour Guide Profile Page
Design this section with relevant information and also show stories that were added by the tour guide.

Tourist Dashboard Page (Protected)
When a tourist clicks on the Dashboard, he/she will be redirected to a page where there will be the following routes:
Manage  profile
My Bookings
Manage Stories
Add  Stories
Join as tour guide

Manage Profile - 
Show a Welcome massage 
show the user’s information, pictures &  role . 
An Edit button that will open a modal  with all the information the user can edit except email and role. 
Apply For Tour Guide which redirect users to Join as tour guide Route
My Bookings - 
A user will be able to see all the bookings in table  format.
 Each row will have the name of the package, tour guide name, tour date, tour price, status(In Review/ Rejected/ Accepted), 
Each row will have a Pay button,  a Cancel button when the status is pending. 
the Pay button will redirect the user to the payment route . implement stripe_payment.
On successful payment save the payment transaction and change the booking status to in review. 
Add  Stories-
Users can Add Stories with a Title ,  a Text area and image uploading option. Users can upload multiple images.  
On submit , save the stories and take users to manage story route
Manage Stories- 
Show all the stories that users add in a card format. With the edit and delete button. 
On Clicking edit takes users to a new route for updating stories.
User can remove specific photo  from stories and add new photos on stories. Use $pull $Push operator for this  
 On Clicking delete stories will be deleted. 
Join as tour guide 
Show a Form with Application Title  , Why wants to be a Tour Guide , CV Link. and a submit button. 
On Clicking submit , show a modal that the application is successfull. 


Tour Guide Dashboard Page (Protected)
When a tour guide clicks on the Dashboard, he/she will be redirected to a page where there will be the following routes:
Manage  profile
My Assigned Tours
Add  Stories
Manage Stories

Manage  profile - 
Show a Welcome message 
show the user’s information, pictures &  role . 
An Edit button that will open a modal  with all the information the user can edit except email and role. 
My Assigned Tours -  
A tour guide will be able to see all the assigned tours (assigned tour means which tour guide has been selected by the tourist)  in table  format.
Each row will have the package's name, tourist name, tour date, tour price, status. an Accept button, and a Reject button if the status is pending 
Accept Button will be disabled if the status is pending.  Accept button will be enabled if the status is in-review. 
If the tour guide clicks on the Reject button, show a confirmation modal and on confirm, the In Review status will be changed to Rejected 
if a tour guide clicks on the Accept button, the status will be changed from In Review to Accepted.
Note: If a tourist clicks on the Cancel button of a package as discussed on the My Bookings page, the assigned tour having that tourist and package name will be removed.

Stories
Tourguide can also add / Manage stories the same as users do. 
Admin Dashboard Page (Protected)
When an admin clicks on the Dashboard, he/she will be redirected to a page where there will be the following routes:
Manage  profile
My Assigned Tours
Add  Stories
Manage Stories

Manage  profile - 
Show a Welcome message 
show the Admins an State with 
Total Payment ( sum of all payment ) , 
Total Tour Guides ( Count all Tour Guide ) , 
Total Packages
Total Clients  ( Count all tourist  ) 
Total Stories
Show Admin information, pictures &  role . 
An Edit button that will open a modal  with all the information the user can edit except email and role
Add Package -
 Add Packages will take relevant information discussed in the Package Details Page. you have to take that information in a form. And on submit save the packages.
Manage Users - 
Here Admin will see all the users. Show relevant information here with Role (by default User/ Tourist) in a tabular form 
Note: Implement Search user by Name/Email, filter by role using the mongoDB operator. For filter use the dropdown menu (recommended to use react-select)
Manage Candidates
Here Admin will see all the Applications with 2 Button. Accept and Reject  . Show relevant information here with Role (by default User/ Tourist) in a tabular form 
On clicking Accept change user role to tour-guide and delete application
On clicking reject delete the  application. 


Challenges Requirements
Implement pagination at the footer of all the tables you have implemented (show 10 users at a time). For example,



Implement JWT on authentication (Recommended to use local storage)


 If a user books more than 3 times, he/she will see a congratulations message. Make it attractive by implementing animations to reveal the message. Use this package react-confetti

Implement Framer Motion Package/React-spring/React-motion, Use the Framer Motion / React-spring / React-motion on the home page  (at least in one section), Using Framer Motion on other pages is optional.





Optional Tasks
You can implement any tasks from here whatever you want :
Use Swiper/react-awesome-slider/light gallery Package for any type of slide
Implement Axios interceptor.
Implement a Notification feature for Offer Announcements. This is entirely up to you.




What to Submit
 
Admin email: 
Admin password: 
Front-end Live Site Link: 
Client Side Github Repository Link: 
Server Side Github Repository Link: 






