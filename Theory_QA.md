# Student Management System - Theory Q&A

1. Q: What difficulty did you face while managing state updates for student records?
   A: The main challenge was ensuring the student list updated correctly after adding or deleting entries. I solved this by using React's `useState` hook and updating the list immutably with a new array each time, which keeps React's rendering predictable.

2. Q: What difficulty did you face while validating the form data?
   A: The challenge was preventing empty values from being submitted and giving feedback to the user. I added a simple validation check in the form's submit handler and displayed an error message when any field was empty.

3. Q: What difficulty did you face while passing data between components?
   A: The difficulty was organizing the application so that the form component could send data up to the main app and the list component could remove items. I used props to pass the `onAddStudent` and `onDeleteStudent` functions from the parent `App` component into child components.
